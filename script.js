import { WebGLRenderer, Scene, PerspectiveCamera, Points, BufferGeometry, Float32BufferAttribute, MathUtils, Clock, Color, PointsMaterial } from 'three';

// --- THREE.JS BACKGROUND ---
const canvas = document.getElementById('bg-canvas');
const scene = new Scene();
scene.background = new Color(0x0a0a1a);

const camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Particles
const particleCount = 2000;
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);

const color1 = new Color(0x00f2ea); // --primary-color
const color2 = new Color(0x7b2cbf); // --secondary-color

for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 10;
    positions[i3 + 1] = (Math.random() - 0.5) * 10;
    positions[i3 + 2] = (Math.random() - 0.5) * 10;

    const mixedColor = color1.clone().lerp(color2, Math.random());
    colors[i3] = mixedColor.r;
    colors[i3 + 1] = mixedColor.g;
    colors[i3 + 2] = mixedColor.b;
}

const geometry = new BufferGeometry();
geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));

const material = new PointsMaterial({
    size: 0.02,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
});

const particles = new Points(geometry, material);
scene.add(particles);

// Mouse interaction
const mouse = { x: 0, y: 0 };
window.addEventListener('mousemove', (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

const clock = new Clock();

function animate() {
    const elapsedTime = clock.getElapsedTime();
    particles.rotation.y = elapsedTime * 0.05;
    particles.rotation.x = elapsedTime * 0.02;

    // Animate camera to follow mouse
    camera.position.x += (mouse.x * 2 - camera.position.x) * 0.02;
    camera.position.y += (-mouse.y * 2 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();


// --- INTERACTIVITY ---
document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const sections = document.querySelectorAll('.content-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate progress bars
                if (entry.target.id === 'skills') {
                    const progressBars = entry.target.querySelectorAll('.progress-bar');
                    progressBars.forEach(bar => {
                        const level = bar.getAttribute('data-skill-level');
                        bar.style.width = `${level}%`;
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });

    
    // Contact form submission
const form = document.querySelector('.contact-form');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // stop form from submitting normally

    const name = encodeURIComponent(form.name.value);
    const email = encodeURIComponent(form.email.value);
    const message = encodeURIComponent(form.message.value);

    const whatsappNumber = '27630960220'; // your number
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=Name:%20${name}%0AEmail:%20${email}%0A%0AMessage:%20${message}`;

    // Open WhatsApp in a new tab
    window.open(whatsappURL, '_blank');

    // Optional: show a thank-you message without breaking the UI
    alert('Redirecting to WhatsApp with your message!');
    
    form.reset(); // clear the form
});
});
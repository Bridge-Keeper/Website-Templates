// Three.js Setup for Hero 3D Product (Cinematic Floating Bottle)
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(400, 400);
document.getElementById('threejs-container').appendChild(renderer.domElement);

// Lighting for Reflections and Glow
const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(1, 1, 1);
scene.add(directionalLight);
const pointLight = new THREE.PointLight(0xd4af37, 1, 100);
pointLight.position.set(0, 0, 5);
scene.add(pointLight);

// 3D Bottle with Glass, Metallic, and Liquid Effects
const geometry = new THREE.CylinderGeometry(0.5, 0.5, 2, 32);
const material = new THREE.MeshPhysicalMaterial({
    color: 0xd4af37,
    metalness: 0.3,
    roughness: 0.1,
    transmission: 0.8,
    opacity: 0.9,
    transparent: true,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1
});
const bottle = new THREE.Mesh(geometry, material);
scene.add(bottle);

// Floating Animation
let time = 0;
camera.position.z = 5;

// Animation Loop with Scroll-Based Rotation
function animate() {
    requestAnimationFrame(animate);
    time += 0.01;
    bottle.rotation.y += 0.01; // Continuous rotation
    bottle.position.y = Math.sin(time) * 0.5; // Floating up/down
    bottle.rotation.x = Math.sin(time * 0.5) * 0.1; // Subtle tilt
    renderer.render(scene, camera);
}
animate();

// Scroll-based Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in, .slide-in').forEach(el => {
    observer.observe(el);
});

// Parallax Effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    document.querySelectorAll('.parallax').forEach(el => {
        el.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
    // Adjust 3D rotation based on scroll
    bottle.rotation.y += scrolled * 0.0001;
});

// Hover Effects for Products
document.querySelectorAll('.product').forEach(product => {
    product.addEventListener('mouseenter', () => {
        product.style.transform = 'translateY(-10px) scale(1.05)';
    });
    product.addEventListener('mouseleave', () => {
        product.style.transform = 'translateY(0) scale(1)';
    });
});
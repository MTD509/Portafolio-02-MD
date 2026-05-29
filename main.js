import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.152/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.152/examples/jsm/loaders/GLTFLoader.js';

// GSAP
import gsap from 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/index.js';
import { ScrollTrigger } from 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger.js';
gsap.registerPlugin(ScrollTrigger);

// ESCENA
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a0a);

// CÁMARA
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

// RENDER
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);

// LUCES
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5,5,5);
scene.add(directionalLight);

// MODELO 3D
const loader = new GLTFLoader();
let model;

loader.load("C:\Users\MateoEduardoDazaArbe\Downloads\sitio_web_final\models\crash stage textura 01.gltf", (gltf) => {
    model = gltf.scene;
    model.scale.set(100,100,100);
    scene.add(model);
});

// =====================
// INTERACCIÓN (RAYCASTER)
// =====================
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener('mousemove', (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

window.addEventListener('click', () => {
    if (model) model.rotation.y += Math.PI / 2;
});

// =====================
// GSAP ANIMACIONES
// =====================

// Texto inicial
gsap.from('.hero .content', {
    opacity: 0,
    y: 100,
    duration: 1.5
});

// Secciones
gsap.utils.toArray('.section').forEach((section) => {
    const content = section.querySelector('.content');

    if (content) {
        gsap.from(content, {
            opacity: 0,
            y: 80,
            scrollTrigger: {
                trigger: section,
                start: 'top 70%',
                end: 'bottom 30%',
                toggleActions: 'play none none reverse'
            }
        });
    }
});

// Cámara
gsap.to(camera.position, {
    y: 1.5,
    scrollTrigger: {
        trigger: '.about',
        scrub: true
    }
});

// Animación modelo
gsap.to({}, {
    scrollTrigger: {
        trigger: '.services',
        scrub: true,
        onUpdate: () => {
            if (model) model.rotation.y += 0.02;
        }
    }
});

// Luz
gsap.to(directionalLight.position, {
    x: -3,
    scrollTrigger: {
        trigger: '.experience',
        scrub: true
    }
});

// =====================
// ANIMACIÓN LOOP
// =====================
camera.position.z = 5;

function animate() {
    requestAnimationFrame(animate);

    if (model) {
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObject(model, true);

        if (intersects.length > 0) {
            model.scale.set(1.2,1.2,1.2);
        } else {
            model.scale.set(1,1,1);
        }
    }

    renderer.render(scene, camera);
}

animate();

// RESPONSIVE
window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
});
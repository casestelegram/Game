import * as THREE from 'three';
import { createWorld } from './world.js';
import { setupPlayer } from './player.js';

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x000000, 0.15); // Густой туман

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Добавляем мир и игрока
createWorld(scene);
const { updatePlayer, controls } = setupPlayer(camera, renderer.domElement);

// Фонарик игрока
const flashlight = new THREE.SpotLight(0xffffff, 50, 15, Math.PI / 6, 0.5);
scene.add(flashlight);
flashlight.target = camera; // Свет всегда за камерой

function animate() {
    requestAnimationFrame(animate);
    
    updatePlayer();
    
    // Привязываем фонарик к камере
    flashlight.position.copy(camera.position);
    flashlight.target.position.set(
        camera.position.x + camera.getWorldDirection(new THREE.Vector3()).x,
        camera.position.y + camera.getWorldDirection(new THREE.Vector3()).y,
        camera.position.z + camera.getWorldDirection(new THREE.Vector3()).z
    );

    renderer.render(scene, camera);
}

animate();

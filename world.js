import * as THREE from 'three';

export function createWorld(scene) {
    const loader = new THREE.TextureLoader();
    
    // Пол
    const floorGeo = new THREE.PlaneGeometry(100, 100);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    // Стены (пример лабиринта)
    const wallGeo = new THREE.BoxGeometry(4, 5, 4);
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x220000 });

    for(let i = 0; i < 20; i++) {
        const wall = new THREE.Mesh(wallGeo, wallMat);
        wall.position.set(
            Math.random() * 40 - 20, 
            2.5, 
            Math.random() * 40 - 20
        );
        scene.add(wall);
    }
}

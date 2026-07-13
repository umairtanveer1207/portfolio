// --- 1. Three.js Engine: Wave Mesh Configuration ---
const canvas = document.querySelector('#canvas-3d');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 30;

const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Generate custom dimensional plane topology
const geometry = new THREE.PlaneGeometry(100, 100, 40, 40);

const material = new THREE.MeshBasicMaterial({
    color: 0x00f2fe,
    wireframe: true,
    transparent: true,
    opacity: 0.15
});

const terrainMesh = new THREE.Mesh(geometry, material);
terrainMesh.rotation.x = -Math.PI * 0.35;
scene.add(terrainMesh);

let currentScrollY = 0;
window.addEventListener('scroll', () => {
    currentScrollY = window.scrollY;
});

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

const clock = new THREE.Clock();

const renderLoop = () => {
    const elapsed = clock.getElapsedTime();

    // Dynamically morph structural matrix vertices
    const positionAttribute = geometry.attributes.position;
    for (let i = 0; i < positionAttribute.count; i++) {
        const x = positionAttribute.getX(i);
        const y = positionAttribute.getY(i);
        const zWave = Math.sin(x * 0.2 + elapsed) * 2.2 + Math.cos(y * 0.2 + elapsed) * 2.2;
        positionAttribute.setZ(i, zWave);
    }
    geometry.attributes.position.needsUpdate = true;

    // React background grid position vectors to active scrolling operations
    terrainMesh.position.y = currentScrollY * 0.015;
    terrainMesh.rotation.z = elapsed * 0.02 + (currentScrollY * 0.0004);

    // Color shifting rules tracking viewport page progression
    if (currentScrollY < window.innerHeight * 0.8) {
        material.color.setHex(0x00f2fe); // Cyan (Home)
    } else if (currentScrollY < window.innerHeight * 1.8) {
        material.color.setHex(0xff2a5f); // Magenta (Projects)
    } else if (currentScrollY < window.innerHeight * 2.8) {
        material.color.setHex(0x00f5a0); // Emerald (Skills)
    } else if (currentScrollY < window.innerHeight * 3.8) {
        material.color.setHex(0x9d4edd); // Purple (Resume)
    }

    renderer.render(scene, camera);
    window.requestAnimationFrame(renderLoop);
};
renderLoop();


// --- 2. Scroll Intersection Nav Highlighting Controller ---
const sections = document.querySelectorAll('.panel-section');
const navButtons = document.querySelectorAll('.nav-btn');

window.addEventListener('scroll', () => {
    let currentActiveSectionId = 'home';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= (sectionTop - sectionHeight / 3)) {
            currentActiveSectionId = section.getAttribute('id');
        }
    });

    navButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-target') === currentActiveSectionId) {
            btn.classList.add('active');
        }
    });
});
// Simple Gundam 3D Viewer with Animation
let scene, camera, renderer, controls, model;
let mixer; // simpan mixer global
let animations = []; // simpan semua animasi
let currentAction = null; // animasi yang sedang diputar
let loopAnimations = []; // animasi yang akan di-loop
let currentLoopIndex = 0; // index animasi loop saat ini
let loopTimer = 0; // timer untuk jeda antar animasi
let isLooping = true; // status looping
let lights = {}; // simpan referensi lights untuk kontrol brightness
const clock = new THREE.Clock();

function init() {
    // Create scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    
    // Create camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(5, 5, 5);
    
    // Create renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.getElementById('viewer').appendChild(renderer.domElement);
    
    // Create controls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;
    
    // Add lighting - lebih terang
    lights.ambient = new THREE.AmbientLight(0xffffff, 1.2); // Lebih terang
    scene.add(lights.ambient);
    
    lights.directional = new THREE.DirectionalLight(0xffffff, 1.5); // Lebih terang
    lights.directional.position.set(10, 10, 5);
    lights.directional.castShadow = true;
    scene.add(lights.directional);
    
    lights.point1 = new THREE.PointLight(0xffffff, 1.0, 100); // Lebih terang
    lights.point1.position.set(-10, 10, -10);
    scene.add(lights.point1);
    
    // Tambahkan light tambahan untuk pencahayaan yang lebih merata
    lights.point2 = new THREE.PointLight(0xffffff, 0.8, 100);
    lights.point2.position.set(10, -10, 10);
    scene.add(lights.point2);
    
    lights.hemisphere = new THREE.HemisphereLight(0x87CEEB, 0x8B4513, 0.8); // Langit dan tanah
    scene.add(lights.hemisphere);
    
    // Load model
    loadModel();
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize);
    
    // Start animation
    animate();
}

function loadModel() {
    const loader = new THREE.GLTFLoader();
    
    loader.load(
        'gundam233.glb',
        (gltf) => {
            model = gltf.scene;
            
            // Center and scale the model
            const box = new THREE.Box3().setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());
            
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 3 / maxDim;
            model.scale.setScalar(scale);
            model.position.sub(center.multiplyScalar(scale));
            
            // Enable shadows
            model.traverse((child) => {
                if (child.isMesh) {
                    child.castShadow = true;
                    child.receiveShadow = true;
                }
            });
            
            scene.add(model);
            
            // Cek animasi tersedia
            if (gltf.animations && gltf.animations.length > 0) {
                mixer = new THREE.AnimationMixer(model);
                animations = gltf.animations;
                
                // Filter animasi untuk loop (kecuali appear)
                loopAnimations = animations.filter(anim => 
                    !anim.name.toLowerCase().includes('appear')
                );
                
                // Tampilkan semua animasi yang tersedia
                console.log('=== ANIMASI YANG TERSEDIA ===');
                animations.forEach((anim, index) => {
                    console.log(`${index}: ${anim.name}`);
                });
                
                console.log('=== ANIMASI LOOP ===');
                loopAnimations.forEach((anim, index) => {
                    console.log(`${index}: ${anim.name}`);
                });
                
                // Mulai loop animasi
                startAnimationLoop();
                
                // Tambahkan kontrol keyboard untuk mengganti animasi
                setupAnimationControls();
                
            } else {
                console.log('Tidak ada animasi ditemukan dalam model');
            }
        },
        undefined,
        (error) => {
            console.error('Error loading model:', error);
        }
    );
}

function playAnimation(index) {
    if (!mixer || !animations[index]) return;
    
    // Stop animasi saat ini
    if (currentAction) {
        currentAction.stop();
    }
    
    // Mulai animasi baru
    currentAction = mixer.clipAction(animations[index]);
    currentAction.reset();
    currentAction.play();
    
    console.log(`Memutar animasi: ${animations[index].name} (${index})`);
}

function startAnimationLoop() {
    if (loopAnimations.length === 0) return;
    
    currentLoopIndex = 0;
    playLoopAnimation(0);
}

function playLoopAnimation(index) {
    if (!mixer || !loopAnimations[index]) return;
    
    // Stop animasi saat ini
    if (currentAction) {
        currentAction.stop();
    }
    
    // Mulai animasi loop
    currentAction = mixer.clipAction(loopAnimations[index]);
    currentAction.reset();
    currentAction.play();
    
    console.log(`Loop animasi: ${loopAnimations[index].name} (${index}/${loopAnimations.length - 1})`);
    
    // Set timer untuk jeda sebelum animasi berikutnya
    const animationDuration = loopAnimations[index].duration;
    const pauseDuration = getPauseDuration(loopAnimations[index].name);
    loopTimer = animationDuration + pauseDuration;
}

function getPauseDuration(animationName) {
    // Tentukan jeda berdasarkan jenis animasi
    const name = animationName.toLowerCase();
    
    if (name.includes('idle') || name.includes('static')) {
        return 2.0; // Jeda 2 detik untuk idle/static
    } else if (name.includes('rifle') || name.includes('kick')) {
        return 1.5; // Jeda 1.5 detik untuk aksi
    } else if (name.includes('pose')) {
        return 2.5; // Jeda 2.5 detik untuk pose
    } else {
        return 1.0; // Jeda default 1 detik
    }
}

function setupAnimationControls() {
    document.addEventListener('keydown', (event) => {
        if (animations.length === 0) return;
        
        const key = event.key;
        let animationIndex = -1;
        
        // Kontrol dengan angka 0-9
        if (key >= '0' && key <= '9') {
            animationIndex = parseInt(key);
        }
        
        // Kontrol dengan tombol panah
        if (key === 'ArrowUp' || key === 'ArrowDown') {
            const currentIndex = animations.findIndex(anim => anim === currentAction?.getClip());
            if (currentIndex !== -1) {
                animationIndex = key === 'ArrowUp' 
                    ? (currentIndex + 1) % animations.length
                    : (currentIndex - 1 + animations.length) % animations.length;
            }
        }
        
        // Kontrol dengan huruf untuk animasi spesifik
        if (key.toLowerCase() === 'i') {
            // Cari animasi idle
            animationIndex = animations.findIndex(anim => anim.name.toLowerCase().includes('idle'));
        } else if (key.toLowerCase() === 'r') {
            // Cari animasi rifle
            animationIndex = animations.findIndex(anim => anim.name.toLowerCase().includes('rifle'));
        } else if (key.toLowerCase() === 'k') {
            // Cari animasi kick
            animationIndex = animations.findIndex(anim => anim.name.toLowerCase().includes('kick'));
        } else if (key.toLowerCase() === 'a') {
            // Cari animasi appear
            animationIndex = animations.findIndex(anim => anim.name.toLowerCase().includes('appear'));
        } else if (key.toLowerCase() === 'l') {
            // Toggle loop
            isLooping = !isLooping;
            console.log(`Loop ${isLooping ? 'diaktifkan' : 'dinonaktifkan'}`);
            updateLoopStatus();
            if (isLooping) {
                startAnimationLoop();
            }
            return;
        } else if (key.toLowerCase() === 'space') {
            // Pause/Resume loop
            isLooping = !isLooping;
            console.log(`Loop ${isLooping ? 'dilanjutkan' : 'dijeda'}`);
            updateLoopStatus();
            return;
        } else if (key === '+' || key === '=') {
            // Brightness up
            adjustBrightness(0.2);
            return;
        } else if (key === '-') {
            // Brightness down
            adjustBrightness(-0.2);
            return;
        }
        
        if (animationIndex !== -1 && animationIndex < animations.length) {
            playAnimation(animationIndex);
        }
    });
    
    // Tampilkan instruksi kontrol
    console.log('=== KONTROL ANIMASI ===');
    console.log('Angka 0-9: Pilih animasi berdasarkan index');
    console.log('↑/↓: Animasi berikutnya/sebelumnya');
    console.log('I: Animasi Idle');
    console.log('R: Animasi Rifle');
    console.log('K: Animasi Kick');
    console.log('A: Animasi Appear');
    console.log('L: Toggle Loop On/Off');
    console.log('SPACE: Pause/Resume Loop');
    console.log('+/=: Brightness Up');
    console.log('-: Brightness Down');
}

function updateLoopStatus() {
    const statusElement = document.getElementById('loop-status');
    if (statusElement) {
        if (isLooping) {
            statusElement.textContent = '🔄 Loop Aktif';
            statusElement.style.color = '#4ecdc4';
        } else {
            statusElement.textContent = '⏸️ Loop Dijeda';
            statusElement.style.color = '#ff6b6b';
        }
    }
}

function adjustBrightness(delta) {
    // Adjust ambient light
    if (lights.ambient) {
        lights.ambient.intensity = Math.max(0.1, Math.min(3.0, lights.ambient.intensity + delta));
    }
    
    // Adjust directional light
    if (lights.directional) {
        lights.directional.intensity = Math.max(0.1, Math.min(3.0, lights.directional.intensity + delta));
    }
    
    // Adjust point lights
    if (lights.point1) {
        lights.point1.intensity = Math.max(0.1, Math.min(3.0, lights.point1.intensity + delta));
    }
    if (lights.point2) {
        lights.point2.intensity = Math.max(0.1, Math.min(3.0, lights.point2.intensity + delta));
    }
    
    // Adjust hemisphere light
    if (lights.hemisphere) {
        lights.hemisphere.intensity = Math.max(0.1, Math.min(3.0, lights.hemisphere.intensity + delta));
    }
    
    console.log(`Brightness adjusted: ${delta > 0 ? '+' : ''}${delta}`);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    
    const delta = clock.getDelta();
    if (mixer) mixer.update(delta); // update animasi
    
    // Handle animation loop
    if (isLooping && loopAnimations.length > 0) {
        loopTimer -= delta;
        if (loopTimer <= 0) {
            // Pindah ke animasi berikutnya
            currentLoopIndex = (currentLoopIndex + 1) % loopAnimations.length;
            playLoopAnimation(currentLoopIndex);
        }
    }
    
    controls.update();
    renderer.render(scene, camera);
}

// Initialize when page loads
window.addEventListener('load', init);


// Simple Gundam 3D Viewer with Animation, Touch, and Pinch Zoom
let scene, camera, renderer, controls, model;
let mixer; // simpan mixer global
let animations = [];
let currentAction = null;
let loopAnimations = [];
let currentLoopIndex = 0;
let loopTimer = 0;
let isLooping = true;
let lights = {};
const clock = new THREE.Clock();
let container = document.getElementById('gundam-container');
if (!container) {
	container = document.body;
}

function init() {
	// Create scene
	scene = new THREE.Scene();
	scene.background = null;

	// Create camera
	// Set camera for left-side view and fixed distance
	camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
	camera.position.set(-4, 2, 7); // view from left

	// Create renderer
	renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
	renderer.setSize(window.innerWidth, window.innerHeight);
	renderer.setPixelRatio(window.devicePixelRatio);
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = THREE.PCFSoftShadowMap;
	container.appendChild(renderer.domElement);

	// Create controls
	controls = new THREE.OrbitControls(camera, renderer.domElement);
	controls.enableDamping = true;
	controls.dampingFactor = 0.05;
	controls.autoRotate = false;
	controls.autoRotateSpeed = 0.5;
	controls.enablePan = false;
	controls.enableZoom = false; // Disable all zoom

	// Add lighting
	lights.ambient = new THREE.AmbientLight(0xffffff, 1.2);
	scene.add(lights.ambient);
	lights.directional = new THREE.DirectionalLight(0xffffff, 1.5);
	lights.directional.position.set(10, 10, 5);
	lights.directional.castShadow = true;
	scene.add(lights.directional);
	lights.point1 = new THREE.PointLight(0xffffff, 1.0, 100);
	lights.point1.position.set(-10, 10, -10);
	scene.add(lights.point1);
	lights.point2 = new THREE.PointLight(0xffffff, 0.8, 100);
	lights.point2.position.set(10, -10, 10);
	scene.add(lights.point2);
	lights.hemisphere = new THREE.HemisphereLight(0x87CEEB, 0x8B4513, 0.8);
	scene.add(lights.hemisphere);

	// Load model
	loadModel();

	// Handle window resize
	window.addEventListener('resize', onWindowResize);

	// Touch and pinch zoom events
	// Remove touch zoom/scale events, only allow rotate

	// Start animation
	animate();
}

function loadModel() {
	const loader = new THREE.GLTFLoader();
	loader.load(
		'gundam233.glb',
		(gltf) => {
			model = gltf.scene;
			// Center and scale the model to fixed size
			const box = new THREE.Box3().setFromObject(model);
			const center = box.getCenter(new THREE.Vector3());
			const size = box.getSize(new THREE.Vector3());
			const maxDim = Math.max(size.x, size.y, size.z);
			// const scale = 4.5 / maxDim; // fixed medium size
			// model.scale.setScalar(scale);
			const scale = 4.5 / maxDim;
if (window.innerWidth <= 600) {
    model.scale.setScalar(scale * 1.7); // lebih besar di mobile
} else {
    model.scale.setScalar(scale);
}
			model.position.sub(center.multiplyScalar(scale));
			// Default posisi desktop (offset)
			if (window.innerWidth > 600) {
				model.position.x -= 6;
				model.position.y -= 1.2;
			} else {
				// Mobile: model di tengah
				model.position.set(0, 0, 0);
			}
			// Enable shadows
			model.traverse((child) => {
				if (child.isMesh) {
					child.castShadow = true;
					child.receiveShadow = true;
				}
			});
			scene.add(model);
			// Animations
			if (gltf.animations && gltf.animations.length > 0) {
				mixer = new THREE.AnimationMixer(model);
				animations = gltf.animations;
				loopAnimations = animations.filter(anim => !anim.name.toLowerCase().includes('appear'));
				startAnimationLoop();
				setupAnimationControls();
			}
			// Pastikan kamera dan controls update setelah model dimuat
			updateCameraForMobile();
		},
		undefined,
		(error) => {
			console.error('Error loading model:', error);
		}
	);
}

function playAnimation(index) {
	if (!mixer || !animations[index]) return;
	if (currentAction) currentAction.stop();
	currentAction = mixer.clipAction(animations[index]);
	currentAction.reset();
	currentAction.play();
}

function startAnimationLoop() {
	if (loopAnimations.length === 0) return;
	currentLoopIndex = 0;
	playLoopAnimation(0);
}

function playLoopAnimation(index) {
	if (!mixer || !loopAnimations[index]) return;
	if (currentAction) currentAction.stop();
	currentAction = mixer.clipAction(loopAnimations[index]);
	currentAction.reset();
	currentAction.play();
	const animationDuration = loopAnimations[index].duration;
	const pauseDuration = getPauseDuration(loopAnimations[index].name);
	loopTimer = animationDuration + pauseDuration;
}

function getPauseDuration(animationName) {
	const name = animationName.toLowerCase();
	if (name.includes('idle') || name.includes('static')) return 2.0;
	if (name.includes('rifle') || name.includes('kick')) return 1.5;
	if (name.includes('pose')) return 2.5;
	return 1.0;
}

function setupAnimationControls() {
	document.addEventListener('keydown', (event) => {
		if (animations.length === 0) return;
		const key = event.key;
		let animationIndex = -1;
		if (key >= '0' && key <= '9') animationIndex = parseInt(key);
		if (key === 'ArrowUp' || key === 'ArrowDown') {
			const currentIndex = animations.findIndex(anim => anim === currentAction?.getClip());
			if (currentIndex !== -1) {
				animationIndex = key === 'ArrowUp' ? (currentIndex + 1) % animations.length : (currentIndex - 1 + animations.length) % animations.length;
			}
		}
		if (key.toLowerCase() === 'i') animationIndex = animations.findIndex(anim => anim.name.toLowerCase().includes('idle'));
		else if (key.toLowerCase() === 'r') animationIndex = animations.findIndex(anim => anim.name.toLowerCase().includes('rifle'));
		else if (key.toLowerCase() === 'k') animationIndex = animations.findIndex(anim => anim.name.toLowerCase().includes('kick'));
		else if (key.toLowerCase() === 'a') animationIndex = animations.findIndex(anim => anim.name.toLowerCase().includes('appear'));
		else if (key.toLowerCase() === 'l') {
			isLooping = !isLooping;
			updateLoopStatus();
			if (isLooping) startAnimationLoop();
			return;
		} else if (key.toLowerCase() === ' ') {
			isLooping = !isLooping;
			updateLoopStatus();
			return;
		} else if (key === '+' || key === '=') {
			adjustBrightness(0.2);
			return;
		} else if (key === '-') {
			adjustBrightness(-0.2);
			return;
		}
		if (animationIndex !== -1 && animationIndex < animations.length) playAnimation(animationIndex);
	});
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
	if (lights.ambient) lights.ambient.intensity = Math.max(0.1, Math.min(3.0, lights.ambient.intensity + delta));
	if (lights.directional) lights.directional.intensity = Math.max(0.1, Math.min(3.0, lights.directional.intensity + delta));
	if (lights.point1) lights.point1.intensity = Math.max(0.1, Math.min(3.0, lights.point1.intensity + delta));
	if (lights.point2) lights.point2.intensity = Math.max(0.1, Math.min(3.0, lights.point2.intensity + delta));
	if (lights.hemisphere) lights.hemisphere.intensity = Math.max(0.1, Math.min(3.0, lights.hemisphere.intensity + delta));
}

function updateCameraForMobile() {
	if (window.innerWidth <= 600) {
		camera.position.set(0, 2, 8);
		if (model) {
			model.position.set(0, 0, 0); // model di tengah
			model.rotation.set(0, 0, 0);
			controls.target.set(0, 0, 0); // orbit di tengah model
		} else {
			controls.target.set(0, 0, 0);
		}
	} else {
		camera.position.set(-4, 2, 7);
		if (model) {
			model.position.x = -6;
			model.position.y = -1.2;
			model.position.z = 0;
			model.rotation.set(0, 0, 0);
			controls.target.set(0, 0, 0);
		} else {
			controls.target.set(0, 0, 0);
		}
	}
	camera.lookAt(controls.target);
	camera.aspect = window.innerWidth / window.innerHeight;
	camera.updateProjectionMatrix();
	renderer.setSize(window.innerWidth, window.innerHeight);
}

function onWindowResize() {
	updateCameraForMobile();
}

// Zoom/scale events removed: object is fixed size and only rotatable
function getTouchDist(touches) {
	const dx = touches[0].clientX - touches[1].clientX;
	const dy = touches[0].clientY - touches[1].clientY;
	return Math.sqrt(dx * dx + dy * dy);
}

function animate() {
	requestAnimationFrame(animate);
	const delta = clock.getDelta();
	if (mixer) mixer.update(delta);
	if (isLooping && loopAnimations.length > 0) {
		loopTimer -= delta;
		if (loopTimer <= 0) {
			currentLoopIndex = (currentLoopIndex + 1) % loopAnimations.length;
			playLoopAnimation(currentLoopIndex);
		}
	}
	// Jangan ubah posisi Y model di sini, agar tidak floating
	controls.update();
	renderer.render(scene, camera);
}

window.addEventListener('load', function() {
	init();
	updateCameraForMobile();
});

// Partículas 3D de fundo (Three.js)
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  3000
);
camera.position.z = 1000;

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

const particleGeo = new THREE.BufferGeometry();
const particleCount = 2500;

const posArray = new Float32Array(particleCount * 3);
const colorsArray = new Float32Array(particleCount * 3);

const color1 = new THREE.Color(0x6f00ff);
const color2 = new THREE.Color(0x00f3ff);
const color3 = new THREE.Color(0xffffff);

for (let i = 0; i < particleCount * 3; i += 3) {
  posArray[i] = (Math.random() - 0.5) * 5000;
  posArray[i + 1] = (Math.random() - 0.5) * 3000;
  posArray[i + 2] = (Math.random() - 0.5) * 5000;

  let finalColor;
  const randomColor = Math.random();
  if (randomColor < 0.4) finalColor = color1;
  else if (randomColor < 0.8) finalColor = color2;
  else finalColor = color3;

  colorsArray[i] = finalColor.r;
  colorsArray[i + 1] = finalColor.g;
  colorsArray[i + 2] = finalColor.b;
}

particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
particleGeo.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));

const sprite = new THREE.TextureLoader().load(
  'https://threejs.org/examples/textures/sprites/disc.png'
);

const material = new THREE.PointsMaterial({
  size: 3.5,
  map: sprite,
  transparent: true,
  opacity: 0.9,
  vertexColors: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});

const starField = new THREE.Points(particleGeo, material);
scene.add(starField);

let mouseX = 0,
  mouseY = 0,
  targetX = 0,
  targetY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX - window.innerWidth / 2) * 0.5;
  mouseY = (e.clientY - window.innerHeight / 2) * 0.5;
});

function animateUniverse() {
  requestAnimationFrame(animateUniverse);

  targetX = mouseX * 0.0005;
  targetY = mouseY * 0.0005;

  starField.rotation.y += 0.001 + targetX * 0.05;
  starField.rotation.x += 0.0005 + targetY * 0.05;

  const positions = starField.geometry.attributes.position.array;
  for (let i = 2; i < particleCount * 3; i += 3) {
    positions[i] += 4;
    if (positions[i] > 1000) {
      positions[i] = -4000;
    }
  }
  starField.geometry.attributes.position.needsUpdate = true;

  renderer.render(scene, camera);
}

animateUniverse();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});


// Hero 3D scene — procedurally built F1-style car using Three.js primitives.
// Animation: car races in from the left, brakes hard at center with smoke + camera shake,
// then slowly idle-rotates while following the cursor.

import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export function initHero3D() {
  const mount = document.getElementById('hero-3d');
  if (!mount) return null;

  // Capability check — fall back if no WebGL or low-end CPU
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
  if (!gl) { mount.classList.add('is-fallback'); return null; }
  if ((navigator.hardwareConcurrency || 4) < 2) { mount.classList.add('is-fallback'); return null; }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a0a0a, 6, 20);

  const camera = new THREE.PerspectiveCamera(40, mount.clientWidth / mount.clientHeight, 0.1, 100);
  camera.position.set(0, 1.6, 6);
  camera.lookAt(0, 0.4, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(mount.clientWidth, mount.clientHeight);
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  mount.appendChild(renderer.domElement);

  // Lights
  const ambient = new THREE.AmbientLight(0x404060, 0.4);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(4, 8, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);

  const rim = new THREE.SpotLight(0xff2a18, 4, 16, Math.PI / 6, 0.4);
  rim.position.set(-4, 3, -2);
  rim.target.position.set(0, 0, 0);
  scene.add(rim, rim.target);

  const fillLeft = new THREE.PointLight(0xff2a18, 1.2, 8);
  fillLeft.position.set(-2, 1, 2);
  scene.add(fillLeft);

  // Ground plane
  const groundGeo = new THREE.PlaneGeometry(60, 60);
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0x101010,
    metalness: 0.4,
    roughness: 0.6,
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Track lines on ground
  for (let i = -5; i <= 5; i++) {
    const lineGeo = new THREE.PlaneGeometry(0.05, 60);
    const lineMat = new THREE.MeshBasicMaterial({ color: 0x222222 });
    const line = new THREE.Mesh(lineGeo, lineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(i * 0.6, 0.001, 0);
    scene.add(line);
  }

  // === Build F1-style car ===
  const car = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xE10600,
    metalness: 0.7,
    roughness: 0.25,
  });
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x111111,
    metalness: 0.6,
    roughness: 0.35,
  });
  const tyreMat = new THREE.MeshStandardMaterial({
    color: 0x0a0a0a,
    roughness: 0.9,
    metalness: 0.1,
  });

  // Main monocoque
  const monoGeo = new THREE.BoxGeometry(0.7, 0.32, 2.6);
  const mono = new THREE.Mesh(monoGeo, bodyMat);
  mono.position.y = 0.34;
  mono.castShadow = true;
  car.add(mono);

  // Nose cone
  const noseGeo = new THREE.ConeGeometry(0.18, 1.4, 4);
  const nose = new THREE.Mesh(noseGeo, bodyMat);
  nose.rotation.x = Math.PI / 2;
  nose.rotation.z = Math.PI / 4;
  nose.position.set(0, 0.28, 1.95);
  nose.castShadow = true;
  car.add(nose);

  // Cockpit halo
  const haloGeo = new THREE.TorusGeometry(0.22, 0.025, 8, 24, Math.PI);
  const halo = new THREE.Mesh(haloGeo, carbonMat);
  halo.position.set(0, 0.6, -0.1);
  halo.rotation.y = Math.PI / 2;
  halo.castShadow = true;
  car.add(halo);

  // Driver helmet (small)
  const helmGeo = new THREE.SphereGeometry(0.13, 16, 12, 0, Math.PI * 2, 0, Math.PI / 1.6);
  const helmMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.4, roughness: 0.4 });
  const helm = new THREE.Mesh(helmGeo, helmMat);
  helm.position.set(0, 0.55, -0.2);
  helm.castShadow = true;
  car.add(helm);

  // Front wing
  const fwGeo = new THREE.BoxGeometry(1.6, 0.05, 0.35);
  const fw = new THREE.Mesh(fwGeo, carbonMat);
  fw.position.set(0, 0.18, 2.3);
  fw.castShadow = true;
  car.add(fw);
  // Front wing endplates
  for (const x of [-0.78, 0.78]) {
    const epGeo = new THREE.BoxGeometry(0.04, 0.22, 0.3);
    const ep = new THREE.Mesh(epGeo, carbonMat);
    ep.position.set(x, 0.25, 2.3);
    car.add(ep);
  }

  // Rear wing
  const rwGeo = new THREE.BoxGeometry(1.0, 0.4, 0.06);
  const rw = new THREE.Mesh(rwGeo, bodyMat);
  rw.position.set(0, 0.7, -1.45);
  rw.castShadow = true;
  car.add(rw);
  // Rear wing supports
  for (const x of [-0.4, 0.4]) {
    const supGeo = new THREE.BoxGeometry(0.05, 0.45, 0.12);
    const sup = new THREE.Mesh(supGeo, carbonMat);
    sup.position.set(x, 0.5, -1.4);
    car.add(sup);
  }
  // Rear wing endplates
  for (const x of [-0.5, 0.5]) {
    const epGeo = new THREE.BoxGeometry(0.04, 0.4, 0.5);
    const ep = new THREE.Mesh(epGeo, carbonMat);
    ep.position.set(x, 0.7, -1.4);
    car.add(ep);
  }

  // Sidepods
  for (const x of [-0.45, 0.45]) {
    const sidGeo = new THREE.BoxGeometry(0.3, 0.32, 1.4);
    const sid = new THREE.Mesh(sidGeo, bodyMat);
    sid.position.set(x, 0.34, -0.2);
    sid.castShadow = true;
    car.add(sid);
  }

  // Air intake / engine cover
  const engGeo = new THREE.BoxGeometry(0.45, 0.28, 1.4);
  const eng = new THREE.Mesh(engGeo, bodyMat);
  eng.position.set(0, 0.62, -0.5);
  eng.castShadow = true;
  car.add(eng);

  // Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.32, 24);
  const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.34, 6);
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.9, roughness: 0.2 });

  const wheelPositions = [
    { x: -0.7, z: 1.4 },
    { x:  0.7, z: 1.4 },
    { x: -0.78, z: -1.0 },
    { x:  0.78, z: -1.0 },
  ];
  const wheelMeshes = [];
  wheelPositions.forEach(p => {
    const wheel = new THREE.Mesh(wheelGeo, tyreMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(p.x, 0.32, p.z);
    wheel.castShadow = true;

    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.rotation.z = Math.PI / 2;
    rimMesh.position.copy(wheel.position);

    car.add(wheel, rimMesh);
    wheelMeshes.push(wheel, rimMesh);
  });

  // Number plate
  const numCanvas = document.createElement('canvas');
  numCanvas.width = 256; numCanvas.height = 256;
  const nctx = numCanvas.getContext('2d');
  nctx.fillStyle = '#fff';
  nctx.fillRect(0, 0, 256, 256);
  nctx.fillStyle = '#000';
  nctx.font = 'bold 180px Arial';
  nctx.textAlign = 'center';
  nctx.fillText('1', 128, 200);
  const numTex = new THREE.CanvasTexture(numCanvas);
  const numMat = new THREE.MeshBasicMaterial({ map: numTex });
  const numGeo = new THREE.PlaneGeometry(0.32, 0.32);
  const numPlate = new THREE.Mesh(numGeo, numMat);
  numPlate.position.set(0, 0.5, -0.05);
  numPlate.rotation.y = Math.PI;
  car.add(numPlate);

  // Initial position — far left, off-screen
  car.position.set(-12, 0, 0);
  scene.add(car);

  // === Smoke particles ===
  const smokeGroup = new THREE.Group();
  scene.add(smokeGroup);
  const smokeMat = new THREE.MeshBasicMaterial({
    color: 0xeeeeee,
    transparent: true,
    opacity: 0,
  });
  const smokes = [];
  for (let i = 0; i < 40; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.4, 8, 8), smokeMat.clone());
    s.position.set(0, 0.3, 0);
    s.userData = { vx: 0, vy: 0, vz: 0, life: 0 };
    s.scale.setScalar(0.01);
    smokeGroup.add(s);
    smokes.push(s);
  }

  function emitSmoke() {
    smokes.forEach(s => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.04 + Math.random() * 0.06;
      s.userData.vx = Math.cos(angle) * speed;
      s.userData.vz = Math.sin(angle) * speed;
      s.userData.vy = Math.random() * 0.04 + 0.01;
      s.userData.life = 1;
      s.position.set(
        car.position.x + (Math.random() - 0.5) * 1.4,
        0.2 + Math.random() * 0.2,
        car.position.z + (Math.random() - 0.5) * 1.6,
      );
      s.material.opacity = 0.6 + Math.random() * 0.3;
      s.scale.setScalar(0.5 + Math.random() * 0.6);
    });
  }

  // === Animation state machine ===
  let phase = 'enter'; // enter -> brake -> idle
  let phaseStart = performance.now();
  let cameraShake = 0;
  let mouseX = 0, mouseY = 0;
  let targetMouseX = 0, targetMouseY = 0;

  document.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
    targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
  });

  function easeOutExpo(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  // For fallback / reduced motion: just place car at center
  if (reduceMotion) {
    car.position.set(0, 0, 0);
    car.rotation.y = -Math.PI / 8;
    phase = 'idle';
  }

  let smokeEmitted = false;

  function loop(now) {
    const elapsed = (now - phaseStart) / 1000;

    if (phase === 'enter') {
      // Race in from -12 to 0 over 1.6s with deceleration
      const dur = 1.6;
      const t = Math.min(elapsed / dur, 1);
      const eased = easeOutExpo(t);
      car.position.x = -12 + eased * 12;

      // Spin wheels fast
      wheelMeshes.forEach(w => { w.rotation.x += 0.6; });

      // Slight body lean
      car.rotation.z = -0.04 * (1 - t);

      if (t >= 1) {
        phase = 'brake';
        phaseStart = now;
        cameraShake = 1;
        if (!smokeEmitted) { emitSmoke(); smokeEmitted = true; }
        document.dispatchEvent(new CustomEvent('hero:braked'));
      }
    } else if (phase === 'brake') {
      const dur = 1.4;
      const t = Math.min(elapsed / dur, 1);
      // Slight bounce/settle
      car.position.y = Math.sin(t * Math.PI) * 0.06 * (1 - t);
      // Wheels slow to stop
      wheelMeshes.forEach(w => { w.rotation.x += 0.2 * (1 - t); });
      cameraShake *= 0.92;

      if (t >= 1) {
        phase = 'idle';
        phaseStart = now;
        document.dispatchEvent(new CustomEvent('hero:idle'));
      }
    } else if (phase === 'idle') {
      const t = elapsed;
      // Gentle rotation 8-12 degrees
      const targetRot = Math.sin(t * 0.5) * (Math.PI / 180 * 10);
      car.rotation.y += (targetRot - car.rotation.y) * 0.04;

      // Cursor parallax
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;
      camera.position.x = mouseX * 0.6;
      camera.position.y = 1.6 + mouseY * 0.3;
      camera.lookAt(0, 0.4, 0);

      // Floating
      car.position.y = Math.sin(t * 1.2) * 0.02;
    }

    // Update smoke particles
    smokes.forEach(s => {
      if (s.userData.life > 0) {
        s.position.x += s.userData.vx;
        s.position.y += s.userData.vy;
        s.position.z += s.userData.vz;
        s.userData.vy *= 0.96;
        s.userData.life -= 0.012;
        s.material.opacity = Math.max(0, s.userData.life * 0.7);
        s.scale.multiplyScalar(1.018);
      }
    });

    // Camera shake
    if (cameraShake > 0.01) {
      camera.position.x += (Math.random() - 0.5) * cameraShake * 0.1;
      camera.position.y += (Math.random() - 0.5) * cameraShake * 0.05;
    }

    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Resize
  window.addEventListener('resize', () => {
    const w = mount.clientWidth, h = mount.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  return { scene, camera, renderer };
}

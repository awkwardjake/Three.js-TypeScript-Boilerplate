// DEPS //
import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import Stats from 'three/addons/libs/stats.module.js';
import { GUI } from 'dat.gui';

// VARS //
const aspectRatio: number = window.innerWidth / window.innerHeight;

// SCENE //
// scenes do not share objects
const Skybox = {
  XPositive: 'px.png',
  XNegative: 'nx.png',
  YPositive: 'py.png',
  YNegative: 'ny.png',
  ZPositive: 'pz.png',
  ZNegative: 'nz.png',
} as const;

const scene = new THREE.Scene();
scene.background = new THREE.CubeTextureLoader()
  .setPath('https://sbcode.net/img/')
  .load(Object.values(Skybox));
scene.backgroundBlurriness = 0.1;

// CAMERA //
const fieldOfView: number = 75;
const near: number = 0.1;
const far: number = 1000;
const cameraZPosition: number = 1.5;
const camera = new THREE.PerspectiveCamera(fieldOfView, aspectRatio, near, far);
camera.position.z = cameraZPosition;

// RENDERER //
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const renderResizer = () => {
  camera.aspect = aspectRatio;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
};

window.addEventListener('resize', renderResizer);

new OrbitControls(camera, renderer.domElement);

// material
const material = new THREE.MeshNormalMaterial({ wireframe: true });
// objects //
// cube
const cubeGeometry = new THREE.BoxGeometry();
const cube = new THREE.Mesh(cubeGeometry, material);
// sphere
const sphereGeometry = new THREE.SphereGeometry();
const sphere = new THREE.Mesh(sphereGeometry, material);

// add objects to scene
scene.add(cube);
scene.add(sphere);

// STATS //
const stats = new Stats();
// status panel enum
// 0:fps, 1: ms, 2: mb, 3+: custom
// The `as const` suffix goes further by signaling to the TypeScript compiler that the entire value—and its nested properties—should be treated as strictly immutable literal values
const StatsPanelOptions = {
  FPS: 0,
  MS: 1,
  MB: 2,
  CUSTOM: 3,
} as const;

stats.showPanel(StatsPanelOptions.MS);
document.body.appendChild(stats.dom);

// GUI //
const gui = new GUI();

const eulerMin: number = 0;
const eulerMax: number = Math.PI * 2;

// cube folder
const cubeFolder = gui.addFolder('Cube');
cubeFolder.add(cube.rotation, 'x', eulerMin, eulerMax);
cubeFolder.add(cube.rotation, 'y', eulerMin, eulerMax);
cubeFolder.add(cube.rotation, 'z', eulerMin, eulerMax);
cubeFolder.open();

// sphere folder
const sphereFolder = gui.addFolder('Sphere');
sphereFolder.add(sphere.rotation, 'x', eulerMin, eulerMax);
sphereFolder.add(sphere.rotation, 'y', eulerMin, eulerMax);
sphereFolder.add(sphere.rotation, 'z', eulerMin, eulerMax);
sphereFolder.open();

// camera
const cameraVectorMin: number = 0;
const cameraVectorMax: number = 20;
const cameraFolder = gui.addFolder('Camera');
cameraFolder.add(camera.position, 'z', cameraVectorMin, cameraVectorMax);
cameraFolder.open();

// ANIMATE //
const animate = (): void => {
  requestAnimationFrame(animate);
  // stats.begin()
  //cube.rotation.x += 0.01
  //cube.rotation.y += 0.01
  // stats.end()
  renderer.render(scene, camera);

  stats.update();
};
// call animate()
animate();

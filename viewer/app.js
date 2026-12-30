import * as THREE from "./vendor/three.module.min.js";

const REPO_BASE = "https://github.com/Colorado-Startups/geothermal-reactor/blob/main/02_challenges/";

const PALETTE = {
  navy: 0x001970,
  navyMid: 0x223a8c,
  rockUpper: 0xd9e1f0,
  rockDeep: 0x9aa9cc,
  ground: 0xf6f7fb,
  meadowGlow: 0x75e07c,
  meadowInk: 0x03791f,
  meadowMist: 0xe8f9e7,
  alpenglowGlow: 0xff9b5a,
  alpenglowInk: 0x9a4901,
  aspenGoldGlow: 0xffd100,
  aspenGoldInk: 0x786101,
  gridLine: 0xd0d9ec,
};

const FORM_META = {
  pod: {
    label: "Pod · 10 kW to 5 MW + 60-140 C heat",
    clock: "Clock 1/2 Closed-Loop -> Clock 3 Microbore",
    camRadius: 6.4,
    camElev: 0.34,
    camAzim: 0.72,
  },
  stack: {
    label: "Stack · 5 to 50 MW dispatchable + Earth-Battery",
    clock: "Clock 2/3 Interlocking Cluster",
    camRadius: 8.8,
    camElev: 0.36,
    camAzim: 0.78,
  },
  plant: {
    label: "Plant · 50 MW to 1+ GW firm baseload",
    clock: "Clock 3 Superhot-Rock Array",
    camRadius: 11.4,
    camElev: 0.38,
    camAzim: 0.66,
  },
};

const SUBSYSTEMS = [
  {
    id: "tap",
    name: "Subsurface Heat Tap",
    tag: "CH-01 / CH-08",
    colorHex: "#FF9B5A",
    clock: "Clock 1/2 (closed-loop) -> Clock 3 (8-15 km)",
    body: "Sealed closed-loop boreholes today (Eavor) and directed-energy superhot dry rock ahead (Quaise, TerraWave). Note: pure water critical point is 373.946 C / 22.064 MPa; saline brines shift it higher. Therma Mesa taps deep crustal heat and Florida Mesa aquifers, not a shallow volcano.",
    goal: "Deep crustal / >374 C rock",
    file: "CH-01_directed_energy_drilling.md",
  },
  {
    id: "pche",
    name: "PCHE & Corrosion Shield",
    tag: "CH-02",
    colorHex: "#9A4901",
    clock: "Clock 1 (Ni/Ti) -> Clock 3 (HEAs & 500 C tools)",
    body: "Printed-circuit heat exchangers isolate working cycles from subsurface brines while future AI/quantum-discovered refractory alloys, cements, and SiC/diamond electronics resist acid-gas corrosion up to 500 C.",
    goal: "Brine-isolated 500 C goal",
    file: "CH-02_supercritical_alloys_and_electronics.md",
  },
  {
    id: "turbine",
    name: "Compact sCO2 / ORC Skid",
    tag: "CH-03",
    colorHex: "#FFD100",
    clock: "Clock 1 (ORC) -> Clock 3 (sCO2 Brayton)",
    body: "Factory-modular recuperated sCO2 Brayton skids (~10x higher turbine power density than steam per Sandia/SwRI) paired with hybrid ORC units for moderate-temperature heat like Pagosa Springs (~140 F).",
    goal: "2.5 x 8 m modular skid",
    file: "CH-03_dry_cooled_sco2_and_orc.md",
  },
  {
    id: "cooling",
    name: "Dry Cooling & Thermal Bus",
    tag: "CH-05 / CH-09",
    colorHex: "#75E07C",
    clock: "Clock 1/2 Zero-Water Core",
    body: "Closed-loop dry air-fin banks reject waste heat with 0 gallons of municipal drinking water consumed, while returning 60 to 140 C heat to schools, greenhouses, and town networks.",
    goal: "0 potable gal · 60-140 C bus",
    file: "CH-05_zero_water_cooling_and_aquifer_isolation.md",
  },
  {
    id: "safety",
    name: "Earth-Battery & DFOS Shield",
    tag: "CH-04 / CH-06 / CH-10",
    colorHex: "#001970",
    clock: "Clock 1/2 Safety -> Clock 3 Dispatch",
    body: "Geopressured storage vessels (6 to 24 h, >=70% RTE goal) paired with autonomous DFOS seismicity monitoring (LBNL/Bedretto protocols). Respects sovereign Southern Ute Indian Tribe and Ute Mountain Ute Tribe governance with zero claimed rights.",
    goal: "6-24 h RTE >=70% · DFOS guard",
    file: "CH-06_earth_battery_dispatchable_storage.md",
  },
];

const canvas = document.getElementById("scene-canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(PALETTE.ground);

const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 120);

// Sunlit Colorado lighting (zero pure black shadows).
scene.add(new THREE.HemisphereLight(0xffffff, 0xcad6f0, 1.35));
const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
keyLight.position.set(10, 14, 10);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight(0xc2d5ff, 0.8);
rimLight.position.set(-8, 7, -9);
scene.add(rimLight);

const grid = new THREE.GridHelper(20, 20, 0xb8c6e2, PALETTE.gridLine);
grid.position.y = -2.35;
scene.add(grid);

const rootGroup = new THREE.Group();
scene.add(rootGroup);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

let currentForm = "pod";
let selectedSubsystem = "tap";
let explodeFactor = 0.18;
let pulsesOn = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let animatedPulses = [];
let explodableParts = [];
let interactiveMeshes = [];

const orbit = {
  radius: FORM_META.pod.camRadius,
  azim: FORM_META.pod.camAzim,
  elev: FORM_META.pod.camElev,
  dragging: false,
  lastX: 0,
  lastY: 0,
  moved: false,
};

function updateCamera() {
  const x = orbit.radius * Math.cos(orbit.elev) * Math.sin(orbit.azim);
  const y = orbit.radius * Math.sin(orbit.elev);
  const z = orbit.radius * Math.cos(orbit.elev) * Math.cos(orbit.azim);
  camera.position.set(x, y, z);
  camera.lookAt(0, -0.1, 0);
}

function resizeRenderer() {
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = Math.max(300, Math.floor(rect.width));
  const h = Math.max(380, Math.floor(rect.height));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function disposeObject(obj) {
  if (obj.geometry) obj.geometry.dispose();
  if (obj.material) {
    if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
    else obj.material.dispose();
  }
}

function clearGroup(group) {
  while (group.children.length > 0) {
    const child = group.children[group.children.length - 1];
    group.remove(child);
    child.traverse((node) => disposeObject(node));
  }
  animatedPulses = [];
  explodableParts = [];
  interactiveMeshes = [];
}

function tagPart(mesh, subsystemId, explodeVec, highlightEmissive = null) {
  mesh.userData.subsystemId = subsystemId;
  mesh.userData.basePos = mesh.position.clone();
  mesh.userData.explodeVec = explodeVec.clone();
  if (mesh.material && "emissive" in mesh.material) {
    mesh.userData.baseEmissiveHex = mesh.material.emissive.getHex();
    mesh.userData.baseEmissiveIntensity = mesh.material.emissiveIntensity;
    mesh.userData.highlightEmissiveHex =
      highlightEmissive !== null ? highlightEmissive : mesh.material.emissive.getHex() || PALETTE.navyMid;
  }
  explodableParts.push(mesh);
  interactiveMeshes.push(mesh);
  return mesh;
}

function stdMat(colorHex, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: opts.metalness ?? 0.35,
    roughness: opts.roughness ?? 0.36,
    emissive: opts.emissive ?? PALETTE.navy,
    emissiveIntensity: opts.emissiveIntensity ?? 0.0,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1.0,
  });
}

function addPulse(start, end, colorHex, speed, phase) {
  const geo = new THREE.SphereGeometry(0.068, 12, 12);
  const mat = new THREE.MeshBasicMaterial({ color: colorHex });
  const sphere = new THREE.Mesh(geo, mat);
  rootGroup.add(sphere);
  animatedPulses.push({ mesh: sphere, start, end, speed, phase });
}

function addRockCutaway(width, depth, upperH, deepH, yTop) {
  // Sedimentary / aquifer isolation band
  const upper = new THREE.Mesh(
    new THREE.BoxGeometry(width, upperH, depth),
    stdMat(PALETTE.rockUpper, { metalness: 0.05, roughness: 0.85, transparent: true, opacity: 0.84 })
  );
  upper.position.set(0, yTop - upperH / 2, 0);
  rootGroup.add(tagPart(upper, "safety", new THREE.Vector3(0, -0.35, -0.45), PALETTE.meadowGlow));

  // Deep crystalline crustal heat slab
  const deep = new THREE.Mesh(
    new THREE.BoxGeometry(width, deepH, depth),
    stdMat(PALETTE.rockDeep, {
      metalness: 0.12,
      roughness: 0.72,
      emissive: PALETTE.alpenglowGlow,
      emissiveIntensity: 0.12,
    })
  );
  deep.position.set(0, yTop - upperH - deepH / 2, 0);
  rootGroup.add(tagPart(deep, "tap", new THREE.Vector3(0, -0.8, 0), PALETTE.alpenglowGlow));

  // Surface concrete apron in soft meadow mist tint
  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.25, 0.12, depth + 0.25),
    stdMat(PALETTE.meadowMist, { metalness: 0.05, roughness: 0.65 })
  );
  pad.position.set(0, yTop + 0.06, 0);
  rootGroup.add(tagPart(pad, "safety", new THREE.Vector3(0, -0.08, 0), PALETTE.meadowGlow));
}

function addBoreholeLoop(x, z, depth, spanX, shift) {
  const down = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.085, depth, 16),
    stdMat(PALETTE.navy, { metalness: 0.55, roughness: 0.28 })
  );
  down.position.set(x - spanX / 2, -depth / 2 + 0.08, z);
  rootGroup.add(tagPart(down, "tap", shift.clone().add(new THREE.Vector3(-0.18, -0.3, 0.25)), PALETTE.alpenglowGlow));

  const up = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.095, depth, 16),
    stdMat(PALETTE.alpenglowGlow, {
      metalness: 0.25,
      roughness: 0.25,
      emissive: PALETTE.alpenglowGlow,
      emissiveIntensity: 0.45,
    })
  );
  up.position.set(x + spanX / 2, -depth / 2 + 0.08, z);
  rootGroup.add(tagPart(up, "tap", shift.clone().add(new THREE.Vector3(0.18, -0.3, 0.25)), PALETTE.alpenglowGlow));

  const lateral = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.095, spanX + 0.1, 16),
    stdMat(PALETTE.alpenglowGlow, {
      metalness: 0.2,
      roughness: 0.24,
      emissive: PALETTE.alpenglowInk,
      emissiveIntensity: 0.55,
    })
  );
  lateral.rotation.z = Math.PI / 2;
  lateral.position.set(x, -depth + 0.12, z);
  rootGroup.add(tagPart(lateral, "tap", shift.clone().add(new THREE.Vector3(0, -0.65, 0.3)), PALETTE.alpenglowGlow));

  addPulse(
    new THREE.Vector3(x - spanX / 2, 0.12, z),
    new THREE.Vector3(x - spanX / 2, -depth + 0.12, z),
    PALETTE.meadowGlow,
    0.46,
    0.0
  );
  addPulse(
    new THREE.Vector3(x + spanX / 2, -depth + 0.12, z),
    new THREE.Vector3(x + spanX / 2, 0.25, z),
    PALETTE.alpenglowGlow,
    0.58,
    0.35
  );
}

function addGeoCoreSkid(x, y, z, scale = 1.0, shift = new THREE.Vector3(0, 0.65, 0)) {
  // Structural navy skid base
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(1.15 * scale, 0.18 * scale, 1.55 * scale),
    stdMat(PALETTE.navy, { metalness: 0.62, roughness: 0.32 })
  );
  frame.position.set(x, y, z);
  rootGroup.add(tagPart(frame, "turbine", shift.clone(), PALETTE.aspenGoldGlow));

  // Printed-circuit heat exchanger (PCHE) brine isolation block
  const pche = new THREE.Mesh(
    new THREE.BoxGeometry(0.42 * scale, 0.58 * scale, 0.62 * scale),
    stdMat(PALETTE.alpenglowInk, {
      metalness: 0.55,
      roughness: 0.28,
      emissive: PALETTE.alpenglowGlow,
      emissiveIntensity: 0.18,
    })
  );
  pche.position.set(x - 0.28 * scale, y + 0.38 * scale, z - 0.2 * scale);
  rootGroup.add(tagPart(pche, "pche", shift.clone().add(new THREE.Vector3(-0.35, 0.2, 0.2)), PALETTE.alpenglowGlow));

  // Compact sCO2 / hybrid ORC turbine cylinder
  const turbine = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24 * scale, 0.28 * scale, 0.88 * scale, 24),
    stdMat(PALETTE.aspenGoldGlow, {
      metalness: 0.48,
      roughness: 0.24,
      emissive: PALETTE.aspenGoldInk,
      emissiveIntensity: 0.16,
    })
  );
  turbine.rotation.x = Math.PI / 2;
  turbine.position.set(x + 0.24 * scale, y + 0.42 * scale, z + 0.08 * scale);
  rootGroup.add(tagPart(turbine, "turbine", shift.clone().add(new THREE.Vector3(0.32, 0.38, 0.25)), PALETTE.aspenGoldGlow));
}

function addDryFinBank(x, y, z, count, width, height, shift) {
  const spacing = width / Math.max(count, 1);
  for (let i = 0; i < count; i++) {
    const fx = x + (i - (count - 1) / 2) * spacing;
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(spacing * 0.52, height, 0.72),
      stdMat(PALETTE.meadowGlow, {
        metalness: 0.18,
        roughness: 0.38,
        emissive: PALETTE.meadowInk,
        emissiveIntensity: 0.14,
      })
    );
    fin.position.set(fx, y, z);
    rootGroup.add(tagPart(fin, "cooling", shift.clone(), PALETTE.meadowGlow));
  }
}

function buildPod() {
  // Compact single-borehole cutaway + surface GeoCore sCO2 skid + dry-fin hood
  addRockCutaway(3.6, 2.8, 0.72, 1.58, -0.06);
  addBoreholeLoop(0, 0.15, 2.0, 1.25, new THREE.Vector3(0, 0, 0.5));
  addGeoCoreSkid(-0.1, 0.22, 0.15, 1.05, new THREE.Vector3(0, 0.75, 0.2));
  addDryFinBank(0.0, 0.96, -0.82, 5, 1.9, 0.62, new THREE.Vector3(0, 1.15, -0.65));

  // District thermal bus header stub (60-140 C)
  const bus = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 1.65, 16),
    stdMat(PALETTE.meadowInk, { metalness: 0.35, roughness: 0.3 })
  );
  bus.rotation.z = Math.PI / 2;
  bus.position.set(1.25, 0.45, -0.55);
  rootGroup.add(tagPart(bus, "cooling", new THREE.Vector3(0.95, 0.25, -0.35), PALETTE.meadowGlow));

  // DFOS fiber monitoring mast
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.06, 1.1, 12),
    stdMat(PALETTE.navy, { metalness: 0.6, roughness: 0.3 })
  );
  mast.position.set(-1.35, 0.62, 0.75);
  rootGroup.add(tagPart(mast, "safety", new THREE.Vector3(-0.75, 0.45, 0.4), PALETTE.meadowGlow));

  addPulse(new THREE.Vector3(0.55, 0.52, 0.15), new THREE.Vector3(1.9, 0.45, -0.55), PALETTE.meadowGlow, 0.52, 0.15);
}

function buildStack() {
  // Interlocking multi-skid GeoCore cluster + pressurized Earth-Battery vessels + district heat manifold
  addRockCutaway(5.8, 3.8, 0.72, 1.58, -0.06);
  for (let i = -1; i <= 1; i++) {
    addBoreholeLoop(i * 1.55, 0.1, 2.05, 0.85, new THREE.Vector3(i * 0.25, 0, 0.45));
    addGeoCoreSkid(i * 1.55, 0.22, -0.05, 0.92, new THREE.Vector3(i * 0.35, 0.75, 0.15));
  }

  // Pressurized Earth-Battery vessels
  for (const vx of [-1.25, 0, 1.25]) {
    const vessel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 1.35, 24),
      stdMat(PALETTE.navy, {
        metalness: 0.55,
        roughness: 0.28,
        emissive: PALETTE.meadowInk,
        emissiveIntensity: 0.18,
      })
    );
    vessel.position.set(vx, 0.76, 1.28);
    rootGroup.add(tagPart(vessel, "safety", new THREE.Vector3(0, 0.55, 0.95), PALETTE.meadowGlow));

    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      stdMat(PALETTE.meadowGlow, { metalness: 0.25, roughness: 0.3 })
    );
    cap.position.set(vx, 1.43, 1.28);
    rootGroup.add(tagPart(cap, "safety", new THREE.Vector3(0, 0.82, 0.95), PALETTE.meadowGlow));
  }

  // District heat manifold & dry cooling header
  addDryFinBank(0, 0.92, -1.35, 9, 4.6, 0.78, new THREE.Vector3(0, 1.05, -0.85));
  const manifold = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 5.2, 18),
    stdMat(PALETTE.alpenglowGlow, { metalness: 0.3, roughness: 0.28, emissive: PALETTE.alpenglowInk, emissiveIntensity: 0.22 })
  );
  manifold.rotation.z = Math.PI / 2;
  manifold.position.set(0, 0.55, -0.92);
  rootGroup.add(tagPart(manifold, "pche", new THREE.Vector3(0, 0.48, -0.55), PALETTE.alpenglowGlow));

  addPulse(new THREE.Vector3(-2.3, 0.55, -0.92), new THREE.Vector3(2.3, 0.55, -0.92), PALETTE.aspenGoldGlow, 0.44, 0.0);
  addPulse(new THREE.Vector3(-1.25, 0.76, 1.28), new THREE.Vector3(1.25, 0.76, 1.28), PALETTE.meadowGlow, 0.38, 0.5);
}

function buildPlant() {
  // Multi-bay utility power block + deep superhot-rock loop array + dry air-cooling banks
  addRockCutaway(8.6, 4.8, 0.72, 1.58, -0.06);

  // 4-column deep superhot-rock loop array
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 1.85;
    addBoreholeLoop(x, 0.25, 2.15, 0.92, new THREE.Vector3((i - 1.5) * 0.22, -0.1, 0.5));
  }

  // Two rows of 4 modular GeoCore skids inside utility bays
  for (let row = 0; row < 2; row++) {
    const z = row === 0 ? -0.35 : 0.92;
    for (let col = 0; col < 4; col++) {
      const x = (col - 1.5) * 1.65;
      addGeoCoreSkid(x, 0.22, z, 0.78, new THREE.Vector3((col - 1.5) * 0.25, 0.8 + row * 0.2, row === 0 ? -0.2 : 0.5));
    }
  }

  // Large dry air-cooling fin banks along rear edge (0 potable water)
  addDryFinBank(-2.15, 1.05, -1.72, 7, 3.6, 1.05, new THREE.Vector3(-0.55, 1.15, -1.0));
  addDryFinBank(2.15, 1.05, -1.72, 7, 3.6, 1.05, new THREE.Vector3(0.55, 1.15, -1.0));

  // Flanking Earth-Battery storage vessels
  for (const sx of [-3.6, 3.6]) {
    for (const sz of [-0.3, 0.85]) {
      const vessel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38, 0.38, 1.6, 20),
        stdMat(PALETTE.navy, { metalness: 0.55, roughness: 0.28, emissive: PALETTE.meadowInk, emissiveIntensity: 0.14 })
      );
      vessel.position.set(sx, 0.88, sz);
      rootGroup.add(tagPart(vessel, "safety", new THREE.Vector3(sx * 0.22, 0.55, sz * 0.22), PALETTE.meadowGlow));
    }
  }

  // High-voltage / thermal export header bridge
  const bus = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.16, 0.28),
    stdMat(PALETTE.aspenGoldGlow, { metalness: 0.48, roughness: 0.25, emissive: PALETTE.aspenGoldInk, emissiveIntensity: 0.2 })
  );
  bus.position.set(0, 1.48, 0.28);
  rootGroup.add(tagPart(bus, "turbine", new THREE.Vector3(0, 1.35, 0.15), PALETTE.aspenGoldGlow));

  addPulse(new THREE.Vector3(-3.3, 1.56, 0.28), new THREE.Vector3(3.3, 1.56, 0.28), PALETTE.aspenGoldGlow, 0.5, 0.0);
  addPulse(new THREE.Vector3(3.3, 1.05, -1.72), new THREE.Vector3(-3.3, 1.05, -1.72), PALETTE.meadowGlow, 0.42, 0.35);
}

function applyExplode() {
  for (const part of explodableParts) {
    part.position.copy(part.userData.basePos).addScaledVector(part.userData.explodeVec, explodeFactor);
  }
}

function applyHighlight() {
  for (const mesh of interactiveMeshes) {
    const isHit = mesh.userData.subsystemId === selectedSubsystem;
    if (mesh.material && "emissive" in mesh.material && "baseEmissiveHex" in mesh.userData) {
      if (isHit) {
        mesh.material.emissive.setHex(mesh.userData.highlightEmissiveHex);
        mesh.material.emissiveIntensity = Math.max(mesh.userData.baseEmissiveIntensity + 0.34, 0.48);
      } else {
        mesh.material.emissive.setHex(mesh.userData.baseEmissiveHex);
        mesh.material.emissiveIntensity = mesh.userData.baseEmissiveIntensity;
      }
    }
  }
  document.querySelectorAll(".sub-btn").forEach((btn) => {
    const selected = btn.dataset.id === selectedSubsystem;
    btn.classList.toggle("selected", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });
}

function showSubsystemDetail(id) {
  selectedSubsystem = id;
  const sub = SUBSYSTEMS.find((s) => s.id === id) || SUBSYSTEMS[0];
  document.getElementById("detail-clock").textContent = sub.clock;
  document.getElementById("detail-title").textContent = sub.name;
  document.getElementById("detail-body").textContent = sub.body;
  document.getElementById("detail-goal").textContent = sub.goal;
  document.getElementById("detail-challenge").textContent = sub.tag;
  document.getElementById("detail-link").href = `${REPO_BASE}${sub.file}`;
  applyHighlight();
}

function buildForm(formKey) {
  currentForm = formKey;
  clearGroup(rootGroup);
  if (formKey === "pod") buildPod();
  else if (formKey === "stack") buildStack();
  else buildPlant();

  const meta = FORM_META[formKey];
  document.getElementById("form-badge").textContent = meta.label;
  document.getElementById("clock-badge").textContent = meta.clock;
  rootGroup.rotation.y = 0;
  orbit.radius = meta.camRadius;
  orbit.elev = meta.camElev;
  orbit.azim = meta.camAzim;
  updateCamera();
  applyExplode();
  applyHighlight();

  document.querySelectorAll(".tab").forEach((tab) => {
    const active = tab.dataset.form === formKey;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

function populateSidebar() {
  const list = document.getElementById("subsystem-list");
  list.replaceChildren();
  for (const sub of SUBSYSTEMS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sub-btn";
    btn.dataset.id = sub.id;
    btn.setAttribute("aria-pressed", String(sub.id === selectedSubsystem));

    const left = document.createElement("span");
    left.className = "sub-label";

    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.backgroundColor = sub.colorHex;
    left.appendChild(dot);
    left.appendChild(document.createTextNode(sub.name));

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = sub.tag;

    btn.appendChild(left);
    btn.appendChild(tag);
    btn.addEventListener("click", () => showSubsystemDetail(sub.id));
    list.appendChild(btn);
  }
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => buildForm(tab.dataset.form));
});

const explodeRange = document.getElementById("explode-range");
const explodeValue = document.getElementById("explode-value");
explodeRange.addEventListener("input", () => {
  explodeFactor = Number(explodeRange.value) / 100;
  explodeValue.textContent = `${explodeRange.value}%`;
  applyExplode();
});

const togglePulsesBtn = document.getElementById("toggle-pulses");
function syncPulseBtn() {
  togglePulsesBtn.setAttribute("aria-pressed", String(pulsesOn));
  togglePulsesBtn.textContent = pulsesOn ? "Pulses: On" : "Pulses: Off";
}
togglePulsesBtn.addEventListener("click", () => {
  pulsesOn = !pulsesOn;
  syncPulseBtn();
});
syncPulseBtn();

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
reducedMotionQuery.addEventListener("change", (ev) => {
  if (ev.matches) {
    pulsesOn = false;
    syncPulseBtn();
  }
});

document.getElementById("reset-camera").addEventListener("click", () => {
  const meta = FORM_META[currentForm];
  rootGroup.rotation.y = 0;
  orbit.radius = meta.camRadius;
  orbit.elev = meta.camElev;
  orbit.azim = meta.camAzim;
  updateCamera();
});

canvas.addEventListener("pointerdown", (e) => {
  orbit.dragging = true;
  orbit.moved = false;
  orbit.lastX = e.clientX;
  orbit.lastY = e.clientY;
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener("pointermove", (e) => {
  if (!orbit.dragging) return;
  const dx = e.clientX - orbit.lastX;
  const dy = e.clientY - orbit.lastY;
  if (Math.abs(dx) + Math.abs(dy) > 2) orbit.moved = true;
  orbit.azim -= dx * 0.008;
  orbit.elev = Math.max(-0.2, Math.min(1.25, orbit.elev + dy * 0.007));
  orbit.lastX = e.clientX;
  orbit.lastY = e.clientY;
  updateCamera();
});

canvas.addEventListener("pointercancel", () => {
  orbit.dragging = false;
});

canvas.addEventListener("pointerup", (e) => {
  orbit.dragging = false;
  if (!orbit.moved) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    if (hits.length > 0 && hits[0].object.userData.subsystemId) {
      showSubsystemDetail(hits[0].object.userData.subsystemId);
    }
  }
});

canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    orbit.radius = Math.max(3.6, Math.min(18.0, orbit.radius + e.deltaY * 0.005));
    updateCamera();
  },
  { passive: false }
);

window.addEventListener("resize", resizeRenderer);

populateSidebar();
resizeRenderer();
buildForm("pod");
showSubsystemDetail("tap");

let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
  lastTime = now;

  if (pulsesOn) {
    const tSec = now * 0.001;
    for (const p of animatedPulses) {
      p.mesh.visible = true;
      const u = (tSec * p.speed + p.phase) % 1.0;
      p.mesh.position.lerpVectors(p.start, p.end, u);
    }
    rootGroup.rotation.y += dt * 0.07;
  } else {
    for (const p of animatedPulses) {
      p.mesh.visible = false;
    }
  }
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);

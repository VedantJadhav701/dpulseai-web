"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { gsap } from "gsap";

/*
 * Isometric "work-cell" diorama, built from primitives (no external models):
 *  - Factory zone: an industrial arm (inverse kinematics) picks boxes off one conveyor
 *    and places them on another.
 *  - Agri zone: an autonomous rover drives laps around crop rows with a spinning lidar.
 */

const C = {
  platform: "#e4eaf5",
  platformSide: "#bfcbe0",
  factoryFloor: "#d3dcec",
  soil: "#a98e70",
  robot: "#f4f6fb",
  navy: "#1b2a55",
  copper: "#c98a5a",
  crate: "#c9935f",
  plant: "#4f9a6e",
  glow: "#6ea8ff",
};

// Arm dimensions (world units)
const ARM_BASE = new THREE.Vector3(-2.4, 0, -0.6);
const SHOULDER_Y = 0.75;
const L1 = 1.5;
const L2 = 1.35;
const GRIP_DROP = 0.4; // wrist pivot → centre of fingers
const ARM_SCALE = 1.25; // the arm is modelled at 1× and drawn larger
const ROVER_SCALE = 1.3;
const GRIP_OPEN = 0.32;
const GRIP_CLOSED = 0.21 / ARM_SCALE + 0.03; // fingers just touch the 0.42 crate

// Key positions for the gripper (fingertip centre)
const BOX_Y = 0.76;
const P = {
  home: { x: -1.6, y: 2.3, z: 0.6 },
  abovePick: { x: -2.4, y: 2.1, z: 1.0 },
  pick: { x: -2.4, y: BOX_Y, z: 1.0 },
  abovePlace: { x: -0.8, y: 2.1, z: -0.6 },
  place: { x: -0.8, y: BOX_Y, z: -0.6 },
};

function mat(color: string, opts: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...opts });
}

function rbox(w: number, h: number, d: number, r = 0.05) {
  return new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2));
}

/** Striped belt texture that scrolls to make conveyors move. */
function beltTexture(repeat: number) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 16;
  const g = c.getContext("2d")!;
  g.fillStyle = "#2a3a66";
  g.fillRect(0, 0, 64, 16);
  g.fillStyle = "#3b4f86";
  for (let x = 0; x < 64; x += 16) g.fillRect(x, 0, 6, 16);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, 1);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export interface RoboticsSceneProps {
  /** 0 → 1 as the hero scrolls out of view. */
  progress: React.RefObject<number>;
  className?: string;
}

export default function RoboticsScene({ progress, className }: RoboticsSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // No WebGL — the hero still works without the scene
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

    // ---------- Camera (isometric orthographic) ----------
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    const VIEW = 6.2; // minimum half-height of the visible area (world units)
    const HALF_WIDTH = 8.0; // half of the platform's projected width, plus margin
    const lookAt = new THREE.Vector3(0, 0.3, 0);

    // ---------- Lights ----------
    scene.add(new THREE.HemisphereLight("#e6eeff", "#1a2a55", 1.15));
    const sun = new THREE.DirectionalLight("#ffffff", 2.4);
    sun.position.set(6, 11, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 });
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
    scene.add(sun);
    const rim = new THREE.DirectionalLight(C.glow, 0.9);
    rim.position.set(-7, 4, -6);
    scene.add(rim);

    const world = new THREE.Group();
    scene.add(world);

    // ---------- Platform ----------
    const platform = new THREE.Mesh(track(rbox(11.5, 0.5, 9.5, 0.2)), [
      track(mat(C.platformSide)),
      track(mat(C.platformSide)),
      track(mat(C.platform)),
      track(mat(C.platformSide)),
      track(mat(C.platformSide)),
      track(mat(C.platformSide)),
    ]);
    platform.position.y = -0.25;
    world.add(platform);

    const factoryFloor = new THREE.Mesh(track(rbox(5.9, 0.03, 8.9, 0.015)), track(mat(C.factoryFloor)));
    factoryFloor.position.set(-2.6, 0.015, 0);
    world.add(factoryFloor);

    // Floor grid in the factory zone
    const gridPts: number[] = [];
    for (let x = -5.4; x <= 0.2; x += 0.7) gridPts.push(x, 0.035, -4.3, x, 0.035, 4.3);
    for (let z = -4.2; z <= 4.3; z += 0.7) gridPts.push(-5.5, 0.035, z, 0.3, 0.035, z);
    const gridGeo = track(new THREE.BufferGeometry());
    gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(gridPts, 3));
    world.add(new THREE.LineSegments(gridGeo, track(new THREE.LineBasicMaterial({ color: "#b9c6dd", transparent: true, opacity: 0.6 }))));

    // Safety ring around the arm
    const ring = new THREE.Mesh(
      track(new THREE.RingGeometry(2.05, 2.12, 72)),
      track(new THREE.MeshBasicMaterial({ color: C.glow, transparent: true, opacity: 0.55, side: THREE.DoubleSide })),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(ARM_BASE.x, 0.04, ARM_BASE.z);
    world.add(ring);

    // Soil field
    const soil = new THREE.Mesh(track(rbox(4.9, 0.1, 8.0, 0.05)), track(mat(C.soil, { roughness: 0.95 })));
    soil.position.set(2.95, 0.05, 0);
    world.add(soil);

    // Crop rows (instanced)
    const plantGeo = track(new THREE.IcosahedronGeometry(0.17, 0));
    const plantMat = track(mat(C.plant, { roughness: 0.8, flatShading: true }));
    const rows = [2.15, 2.75, 3.35, 3.95];
    const perRow = 9;
    const plants = new THREE.InstancedMesh(plantGeo, plantMat, rows.length * perRow);
    const m4 = new THREE.Matrix4();
    let k = 0;
    rows.forEach((x) => {
      for (let i = 0; i < perRow; i++) {
        const z = -2.4 + (i / (perRow - 1)) * 4.8;
        const s = 0.8 + Math.random() * 0.45;
        m4.compose(
          new THREE.Vector3(x, 0.1 + 0.17 * s, z),
          new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.random() * Math.PI, 0)),
          new THREE.Vector3(s, s * 1.15, s),
        );
        plants.setMatrixAt(k++, m4);
      }
    });
    world.add(plants);

    // ---------- Conveyors ----------
    const belts: { tex: THREE.CanvasTexture; speed: number }[] = [];
    function conveyor(length: number, along: "x" | "z", cx: number, cz: number, dir: 1 | -1) {
      const g = new THREE.Group();
      g.position.set(cx, 0, cz);
      if (along === "z") g.rotation.y = Math.PI / 2;
      const frame = new THREE.Mesh(track(rbox(length, 0.14, 0.72, 0.04)), track(mat(C.navy)));
      frame.position.y = 0.47;
      g.add(frame);
      const tex = track(beltTexture(length * 2.5));
      const belt = new THREE.Mesh(track(new THREE.PlaneGeometry(length - 0.06, 0.6)), track(mat("#ffffff", { map: tex, roughness: 0.7 })));
      belt.rotation.x = -Math.PI / 2;
      belt.position.y = 0.545;
      g.add(belt);
      const legGeo = track(rbox(0.1, 0.42, 0.1, 0.02));
      const legMat = track(mat("#9aa8c2", { metalness: 0.4, roughness: 0.4 }));
      [-1, 1].forEach((sx) =>
        [-1, 1].forEach((sz) => {
          const leg = new THREE.Mesh(legGeo, legMat);
          leg.position.set(sx * (length / 2 - 0.15), 0.21, sz * 0.28);
          g.add(leg);
        }),
      );
      world.add(g);
      belts.push({ tex, speed: dir * 0.55 });
    }
    conveyor(3.0, "x", -3.7, 1.0, 1);
    conveyor(3.6, "z", -0.8, -2.1, 1);

    // ---------- Crates ----------
    const crateGeo = track(rbox(0.42, 0.42, 0.42, 0.04));
    const crateMat = track(mat(C.crate, { roughness: 0.75 }));
    const box = new THREE.Mesh(crateGeo, crateMat);
    world.add(box);
    // Static stack near the cabinet
    [
      [-4.75, 0.21, -3.3],
      [-4.25, 0.21, -3.3],
      [-4.5, 0.63, -3.3],
      [-4.75, 0.21, -3.8],
    ].forEach(([x, y, z]) => {
      const c = new THREE.Mesh(crateGeo, crateMat);
      c.position.set(x, y, z);
      c.rotation.y = (Math.random() - 0.5) * 0.2;
      world.add(c);
    });

    // Control cabinet with a blinking light
    const cabinet = new THREE.Mesh(track(rbox(0.7, 1.1, 0.5, 0.05)), track(mat(C.navy)));
    cabinet.position.set(-4.7, 0.55, -1.6);
    world.add(cabinet);
    const blinkMat = track(new THREE.MeshBasicMaterial({ color: C.glow }));
    const blink = new THREE.Mesh(track(new THREE.SphereGeometry(0.05, 12, 12)), blinkMat);
    blink.position.set(-4.7, 0.95, -1.34);
    world.add(blink);
    const screen = new THREE.Mesh(track(new THREE.PlaneGeometry(0.45, 0.28)), track(new THREE.MeshBasicMaterial({ color: "#8fb8ff" })));
    screen.position.set(-4.7, 0.7, -1.345);
    world.add(screen);

    // ---------- Robot arm ----------
    const white = track(mat(C.robot, { roughness: 0.4 }));
    const navy = track(mat(C.navy, { roughness: 0.45 }));
    const copper = track(mat(C.copper, { metalness: 0.55, roughness: 0.35 }));

    const arm = new THREE.Group();
    arm.position.copy(ARM_BASE);
    arm.scale.setScalar(ARM_SCALE);
    world.add(arm);

    const base = new THREE.Mesh(track(new THREE.CylinderGeometry(0.55, 0.62, 0.35, 40)), navy);
    base.position.y = 0.175;
    arm.add(base);

    const turret = new THREE.Group();
    turret.position.y = 0.35;
    arm.add(turret);
    const turretBody = new THREE.Mesh(track(new THREE.CylinderGeometry(0.4, 0.45, 0.32, 40)), white);
    turretBody.position.y = 0.16;
    turret.add(turretBody);
    const statusMat = track(new THREE.MeshBasicMaterial({ color: C.glow }));
    const status = new THREE.Mesh(track(new THREE.TorusGeometry(0.42, 0.018, 8, 48)), statusMat);
    status.rotation.x = Math.PI / 2;
    status.position.y = 0.05;
    turret.add(status);

    const shoulder = new THREE.Group();
    shoulder.position.y = SHOULDER_Y - 0.35;
    turret.add(shoulder);
    const jointGeo = (r: number, w: number) => {
      const g = track(new THREE.CylinderGeometry(r, r, w, 32));
      g.rotateX(Math.PI / 2);
      return g;
    };
    shoulder.add(new THREE.Mesh(jointGeo(0.24, 0.5), copper));
    const upper = new THREE.Mesh(track(rbox(L1, 0.3, 0.32, 0.1)), white);
    upper.position.x = L1 / 2;
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.x = L1;
    shoulder.add(elbow);
    elbow.add(new THREE.Mesh(jointGeo(0.19, 0.42), copper));
    const fore = new THREE.Mesh(track(rbox(L2, 0.24, 0.26, 0.08)), white);
    fore.position.x = L2 / 2;
    elbow.add(fore);
    const stripe = new THREE.Mesh(track(rbox(L2 * 0.5, 0.06, 0.27, 0.02)), navy);
    stripe.position.set(L2 * 0.55, 0.05, 0);
    elbow.add(stripe);

    const wrist = new THREE.Group();
    wrist.position.x = L2;
    elbow.add(wrist);
    wrist.add(new THREE.Mesh(track(new THREE.SphereGeometry(0.15, 24, 24)), navy));
    const palm = new THREE.Mesh(track(rbox(0.72, 0.08, 0.16, 0.03)), navy);
    palm.position.y = -0.17;
    wrist.add(palm);
    const neck = new THREE.Mesh(track(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 16)), white);
    neck.position.y = -0.08;
    wrist.add(neck);
    const fingerGeo = track(rbox(0.06, 0.3, 0.12, 0.02));
    const fingerL = new THREE.Mesh(fingerGeo, copper);
    const fingerR = new THREE.Mesh(fingerGeo, copper);
    fingerL.position.y = fingerR.position.y = -0.34;
    wrist.add(fingerL, fingerR);

    // ---------- Rover ----------
    const rover = new THREE.Group();
    rover.scale.setScalar(ROVER_SCALE);
    world.add(rover);
    const chassis = new THREE.Mesh(track(rbox(0.95, 0.24, 0.62, 0.08)), white);
    chassis.position.y = 0.36;
    rover.add(chassis);
    const deck = new THREE.Mesh(track(rbox(0.66, 0.08, 0.5, 0.03)), navy);
    deck.position.set(-0.05, 0.52, 0);
    rover.add(deck);
    const panel = new THREE.Mesh(track(rbox(0.5, 0.03, 0.46, 0.01)), track(mat("#2f4c9a", { metalness: 0.3, roughness: 0.3 })));
    panel.position.set(-0.08, 0.575, 0);
    rover.add(panel);
    const mast = new THREE.Mesh(track(new THREE.CylinderGeometry(0.03, 0.03, 0.32, 12)), navy);
    mast.position.set(0.32, 0.68, 0);
    rover.add(mast);
    const lidar = new THREE.Group();
    lidar.position.set(0.32, 0.86, 0);
    rover.add(lidar);
    lidar.add(new THREE.Mesh(track(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 24)), navy));
    const lidarEye = new THREE.Mesh(track(rbox(0.05, 0.04, 0.06, 0.01)), statusMat);
    lidarEye.position.x = 0.09;
    lidar.add(lidarEye);
    const scanRing = new THREE.Mesh(
      track(new THREE.RingGeometry(0.2, 0.24, 48)),
      track(new THREE.MeshBasicMaterial({ color: C.glow, transparent: true, opacity: 0.6, side: THREE.DoubleSide })),
    );
    scanRing.rotation.x = -Math.PI / 2;
    scanRing.position.y = 0.12;
    rover.add(scanRing);
    const headlight = new THREE.Mesh(track(rbox(0.04, 0.06, 0.4, 0.01)), statusMat);
    headlight.position.set(0.48, 0.38, 0);
    rover.add(headlight);
    const wheelGeo = jointGeo(0.17, 0.12);
    const wheelMat = track(mat("#16203f", { roughness: 0.9 }));
    const hubGeo = jointGeo(0.07, 0.13);
    const wheels: THREE.Group[] = [];
    [-0.32, 0.32].forEach((x) =>
      [-0.36, 0.36].forEach((z) => {
        const w = new THREE.Group();
        w.position.set(x, 0.17, z);
        w.add(new THREE.Mesh(wheelGeo, wheelMat));
        w.add(new THREE.Mesh(hubGeo, copper));
        rover.add(w);
        wheels.push(w);
      }),
    );
    const roverPath = new THREE.CatmullRomCurve3(
      [
        [1.25, -2.5], [1.25, 2.5], [1.75, 3.35], [4.25, 3.35],
        [4.75, 2.5], [4.75, -2.5], [4.25, -3.35], [1.75, -3.35],
      ].map(([x, z]) => new THREE.Vector3(x, 0.1, z)),
      true,
      "centripetal",
    );
    const pathLength = roverPath.getLength();

    // Shadows on everything
    world.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    ring.castShadow = scanRing.castShadow = false;

    // ---------- Arm control (inverse kinematics) ----------
    const tgt = { ...P.home };
    const grip = { open: GRIP_OPEN };
    const crate = { x: -5.0, y: BOX_Y, z: 1.0, s: 1, held: false };
    const gripWorld = new THREE.Vector3();

    function solveIK() {
      // Work in the arm's own (unscaled) coordinates
      const dx = (tgt.x - ARM_BASE.x) / ARM_SCALE;
      const dz = (tgt.z - ARM_BASE.z) / ARM_SCALE;
      turret.rotation.y = Math.atan2(-dz, dx);
      const r = Math.hypot(dx, dz);
      const h = tgt.y / ARM_SCALE + GRIP_DROP - SHOULDER_Y;
      let d = Math.hypot(r, h);
      d = THREE.MathUtils.clamp(d, Math.abs(L1 - L2) + 0.01, L1 + L2 - 0.01);
      const cosE = THREE.MathUtils.clamp((d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2), -1, 1);
      const a2 = -Math.acos(cosE); // elbow up
      const a1 = Math.atan2(h, r) + Math.atan2(L2 * Math.sin(-a2), L1 + L2 * Math.cos(a2));
      shoulder.rotation.z = a1;
      elbow.rotation.z = a2;
      wrist.rotation.z = -(a1 + a2); // keep the gripper pointing straight down
      fingerL.position.x = -grip.open;
      fingerR.position.x = grip.open;
    }

    const tl = gsap.timeline({ repeat: -1, paused: reduced });
    const io = "power2.inOut";
    tl.set(crate, { x: -5.0, y: BOX_Y, z: 1.0, s: 1, held: false }, 0)
      .to(crate, { s: 1, duration: 0.01 }, 0)
      .to(crate, { x: P.pick.x, duration: 2.0, ease: "none" }, 0)
      .to(tgt, { ...P.abovePick, duration: 1.2, ease: io }, 0.6)
      .to(tgt, { ...P.pick, duration: 0.5, ease: io }, 2.0)
      .to(grip, { open: GRIP_CLOSED, duration: 0.25, ease: "power2.out" }, 2.5)
      .set(crate, { held: true }, 2.75)
      .to(tgt, { ...P.abovePick, duration: 0.5, ease: io }, 2.8)
      .to(tgt, { ...P.abovePlace, duration: 1.1, ease: io }, 3.3)
      .to(tgt, { ...P.place, duration: 0.45, ease: io }, 4.4)
      .set(crate, { held: false, x: P.place.x, y: BOX_Y, z: P.place.z }, 4.85)
      .to(grip, { open: GRIP_OPEN, duration: 0.25 }, 4.85)
      .to(tgt, { ...P.home, duration: 0.9, ease: io }, 5.1)
      .to(crate, { z: -3.5, duration: 1.8, ease: "none" }, 5.0)
      .to(crate, { s: 0, duration: 0.3, ease: "power2.in" }, 6.6)
      .to({}, { duration: 0.2 }, 6.9);
    if (reduced) tl.seek(3.6);

    // ---------- Sizing ----------
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      const aspect = w / h;
      // Always fit the whole platform horizontally, whatever the screen shape
      const view = Math.max(VIEW, HALF_WIDTH / aspect);
      camera.left = -view * aspect;
      camera.right = view * aspect;
      camera.top = view;
      camera.bottom = -view;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    // ---------- Interaction ----------
    const mouse = { x: 0, y: 0 };
    const cam = { az: 0, el: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const vis = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    vis.observe(mount);

    // ---------- Loop ----------
    const start = performance.now();
    let last = start;
    let roverDist = 0;
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!visible) return;
      const t = (now - start) / 1000;
      const p = progress.current ?? 0;

      // Camera: isometric base angle + gentle drift + mouse + scroll
      const targetAz = THREE.MathUtils.degToRad(45 + (reduced ? 0 : Math.sin(t * 0.18) * 5) + mouse.x * 7 + p * 35);
      const targetEl = THREE.MathUtils.degToRad(33 - mouse.y * 4 + p * 8);
      cam.az += (targetAz - cam.az) * (cam.az === 0 ? 1 : 0.06);
      cam.el += (targetEl - cam.el) * (cam.el === 0 ? 1 : 0.06);
      const dist = 30;
      camera.position.set(
        lookAt.x + dist * Math.cos(cam.el) * Math.sin(cam.az),
        lookAt.y + dist * Math.sin(cam.el),
        lookAt.z + dist * Math.cos(cam.el) * Math.cos(cam.az),
      );
      camera.lookAt(lookAt);
      camera.zoom = 1 + p * 0.35;
      camera.updateProjectionMatrix();

      // Arm + crate
      solveIK();
      if (crate.held) {
        wrist.localToWorld(gripWorld.set(0, -GRIP_DROP, 0)); // includes ARM_SCALE
        world.worldToLocal(gripWorld);
        box.position.copy(gripWorld);
        box.rotation.y = turret.rotation.y;
      } else {
        box.position.set(crate.x, crate.y, crate.z);
        if (crate.z < -0.5) box.rotation.y = Math.PI / 2;
        else box.rotation.y = 0;
      }
      box.scale.setScalar(Math.max(crate.s, 0.001));

      if (!reduced) {
        belts.forEach((b) => (b.tex.offset.x -= b.speed * dt * 0.75));

        // Rover lap
        roverDist = (roverDist + dt * 0.75) % pathLength;
        const u = roverDist / pathLength;
        const pos = roverPath.getPointAt(u);
        const tan = roverPath.getTangentAt(u);
        rover.position.set(pos.x, 0.1, pos.z);
        rover.rotation.y = Math.atan2(-tan.z, tan.x);
        wheels.forEach((w) => (w.rotation.z = -roverDist / (0.17 * ROVER_SCALE)));
        lidar.rotation.y = t * 5;
        (scanRing.material as THREE.MeshBasicMaterial).opacity = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 4));
        scanRing.scale.setScalar(1 + 0.25 * (0.5 + 0.5 * Math.sin(t * 4)));

        // Blinking lights
        blinkMat.color.set(Math.sin(t * 3) > 0 ? C.glow : "#22335f");
        statusMat.color.setHSL(0.6, 1, 0.65 + 0.1 * Math.sin(t * 2));
      } else {
        const pos = roverPath.getPointAt(0.1);
        rover.position.set(pos.x, 0.1, pos.z);
      }

      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      tl.kill();
      ro.disconnect();
      vis.disconnect();
      window.removeEventListener("pointermove", onMove);
      plants.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={mountRef} className={className} aria-hidden />;
}

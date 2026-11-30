"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** 3D simplex noise (Ashima Arts, MIT) used to make the sphere "breathe". */
const NOISE_GLSL = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const sphereVertex = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uPixelRatio;
attribute float aSeed;
varying float vNoise;
varying float vDepth;
${NOISE_GLSL}
void main(){
  vec3 p = position;
  float n = snoise(p * 1.6 + vec3(uTime * 0.18));
  vNoise = n;
  p += normal * n * uAmp;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vDepth = smoothstep(-6.0, -2.0, mv.z);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (2.2 + aSeed * 2.4 + max(n, 0.0) * 3.0) * uPixelRatio * (4.0 / -mv.z);
}`;

const sphereFragment = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
varying float vNoise;
varying float vDepth;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float glow = smoothstep(0.5, 0.0, d);
  vec3 col = mix(uColorA, uColorB, smoothstep(-0.4, 0.6, vNoise));
  col = mix(col, vec3(1.0), smoothstep(0.45, 0.9, vNoise) * 0.6);
  gl_FragColor = vec4(col, glow * (0.25 + vDepth * 0.75) * uOpacity);
}`;

const ringFragment = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  gl_FragColor = vec4(uColor, smoothstep(0.5, 0.0, d) * uOpacity);
}`;

const ringVertex = /* glsl */ `
uniform float uPixelRatio;
attribute float aSeed;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (1.2 + aSeed * 2.0) * uPixelRatio * (4.0 / -mv.z);
}`;

/** Evenly distributed points on a unit sphere (Fibonacci lattice). */
function fibonacciSphere(count: number) {
  const pos = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pos.set([Math.cos(t) * r, y, Math.sin(t) * r], i * 3);
  }
  return pos;
}

export interface HeroSceneProps {
  /** 0 → 1 as the hero scrolls out of view (written by the parent's ScrollTrigger). */
  progress: React.RefObject<number>;
  className?: string;
}

export default function HeroScene({ progress, className }: HeroSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // No WebGL: the hero still works, just without the 3D scene
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 4.2);

    const group = new THREE.Group();
    scene.add(group);

    // Particle sphere
    const COUNT = window.innerWidth < 768 ? 3500 : 7000;
    const positions = fibonacciSphere(COUNT);
    const seeds = new Float32Array(COUNT).map(() => Math.random());
    const sphereGeo = new THREE.BufferGeometry();
    sphereGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    sphereGeo.setAttribute("normal", new THREE.BufferAttribute(positions.slice(), 3));
    sphereGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    const sphereMat = new THREE.ShaderMaterial({
      vertexShader: sphereVertex,
      fragmentShader: sphereFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uAmp: { value: 0.16 },
        uPixelRatio: { value: dpr },
        uOpacity: { value: 1 },
        uColorA: { value: new THREE.Color("#3f6fe0") },
        uColorB: { value: new THREE.Color("#8fb8ff") },
      },
    });
    const sphere = new THREE.Points(sphereGeo, sphereMat);
    group.add(sphere);

    // Faint wireframe shell
    const shellGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.18, 2));
    const shellMat = new THREE.LineBasicMaterial({ color: "#6ea8ff", transparent: true, opacity: 0.07 });
    const shell = new THREE.LineSegments(shellGeo, shellMat);
    group.add(shell);

    // Orbiting ring of particles
    const RING = 1400;
    const ringPos = new Float32Array(RING * 3);
    for (let i = 0; i < RING; i++) {
      const a = (i / RING) * Math.PI * 2;
      const r = 1.65 + (Math.random() - 0.5) * 0.18;
      ringPos.set([Math.cos(a) * r, (Math.random() - 0.5) * 0.05, Math.sin(a) * r], i * 3);
    }
    const ringGeo = new THREE.BufferGeometry();
    ringGeo.setAttribute("position", new THREE.BufferAttribute(ringPos, 3));
    ringGeo.setAttribute("aSeed", new THREE.BufferAttribute(new Float32Array(RING).map(() => Math.random()), 1));
    const ringMat = new THREE.ShaderMaterial({
      vertexShader: ringVertex,
      fragmentShader: ringFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uPixelRatio: { value: dpr }, uColor: { value: new THREE.Color("#a9c8ff") }, uOpacity: { value: 0.55 } },
    });
    const ring = new THREE.Points(ringGeo, ringMat);
    ring.rotation.set(1.15, 0, 0.35);
    group.add(ring);

    // Sizing
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    // Mouse parallax
    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Only render while visible
    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(mount);

    const start = performance.now();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = (performance.now() - start) / 1000;
      const p = progress.current ?? 0;

      sphereMat.uniforms.uTime.value = reduced ? 0 : t;
      sphereMat.uniforms.uAmp.value = 0.16 + p * 0.35;
      sphereMat.uniforms.uOpacity.value = 1 - p * 0.7;
      ringMat.uniforms.uOpacity.value = 0.55 * (1 - p);

      const spin = reduced ? 0 : t * 0.08;
      group.rotation.y += ((mouse.x * 0.35 + spin + p * 1.4) - group.rotation.y) * 0.05;
      group.rotation.x += ((mouse.y * 0.2 + p * 0.3) - group.rotation.x) * 0.05;
      ring.rotation.z = 0.35 + (reduced ? 0 : t * 0.12);
      group.scale.setScalar(1 + p * 0.6);
      group.position.y = p * 0.4;

      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      [sphereGeo, shellGeo, ringGeo].forEach((g) => g.dispose());
      [sphereMat, shellMat, ringMat].forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={mountRef} className={className} aria-hidden />;
}

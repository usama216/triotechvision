/**
 * "Reel Orbit" — the 3D hero scene (plain three.js, loaded on demand).
 *
 * A glass-and-metal extrusion of the TrioTech mark floats in the centre while the agency's
 * real edits play on curved panels orbiting around it. Drag to spin, click a panel to open
 * the video with sound. Everything is disposed on unmount.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type OrbitItem = { id: string; src?: string; poster?: string; aspect: string };

type Options = {
  items: OrbitItem[];
  onOpen: (id: string) => void;
  onReady: () => void;
  reducedMotion: boolean;
  compact: boolean;
};

const TEAL = new THREE.Color("#2bb3a8");
const ratioOf = (a: string) => {
  const [w, h] = a.split(":").map(Number);
  return w && h ? w / h : 9 / 16;
};

/** rounded-rectangle alpha mask shared by every panel */
function roundedMask(ratio: number) {
  const h = 512;
  const w = Math.round(h * ratio);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const r = Math.min(w, h) * 0.07;
  g.fillStyle = "#000";
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#fff";
  g.beginPath();
  g.roundRect(2, 2, w - 4, h - 4, r);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, "rgba(82,216,202,0.55)");
  grd.addColorStop(0.35, "rgba(43,179,168,0.18)");
  grd.addColorStop(1, "rgba(43,179,168,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

/** inner faces of the ring would read mirrored: flip their UVs and dim them in the shader */
function readableBothSides(mat: THREE.MeshBasicMaterial) {
  // one pass, so gl_FrontFacing is true only for the outward faces (two-pass flips winding)
  mat.forceSinglePass = true;
  mat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <map_fragment>",
        "#ifdef USE_MAP\n vec2 fuv = vMapUv; if (!gl_FrontFacing) fuv.x = 1.0 - fuv.x;\n vec4 sc = texture2D(map, fuv);\n #ifdef DECODE_VIDEO_TEXTURE\n sc = sRGBTransferEOTF(sc);\n #endif\n diffuseColor *= sc;\n if (!gl_FrontFacing) diffuseColor.rgb *= 0.5;\n#endif",
      )
      .replace(
        "#include <alphamap_fragment>",
        "#ifdef USE_ALPHAMAP\n vec2 auv = vAlphaMapUv; if (!gl_FrontFacing) auv.x = 1.0 - auv.x;\n diffuseColor.a *= texture2D(alphaMap, auv).g;\n#endif",
      );
  };
}

/**
 * The official TrioTech Vision mark, extruded. Outline traced from the client master file
 * (public/brand/logo-mark.png): four straight-edged pieces. Coordinates are in the master
 * pixel space and get centred/flipped below; the blue-to-teal gradient runs bottom-left to top-right.
 */
const MARK_PIECES: [number, number][][] = [
  [[228, 318], [828, 318], [1100, 835], [975, 1060], [695, 528], [610, 528], [480, 762]],
  [[918, 318], [1396, 318], [1147, 762]],
  [[1480, 318], [1728, 318], [980, 1632], [868, 1420]],
  [[650, 612], [975, 1215], [868, 1420], [680, 1105], [385, 1105]],
];
const MARK_BLUE = new THREE.Color("#123a90");
const MARK_TEAL = new THREE.Color("#169a9c");

function buildLogo() {
  const cx = 978;
  const cy = 975;
  const k = 1 / 15; // master px to scene units before the group scale (about 100 wide, as before)
  const group = new THREE.Group();
  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    metalness: 0.35,
    roughness: 0.28,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    iridescence: 0.12,
    iridescenceIOR: 1.3,
  });
  const tmp = new THREE.Color();
  for (const pts of MARK_PIECES) {
    const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2((x - cx) * k, (cy - y) * k)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 14, bevelEnabled: true, bevelThickness: 2, bevelSize: 1.2, bevelSegments: 5 });
    geo.translate(0, 0, -7);
    // diagonal gradient: bottom-left blue to top-right teal, like the master artwork
    const pos = geo.getAttribute("position");
    const colors = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const t = THREE.MathUtils.clamp((pos.getX(i) / 100 + pos.getY(i) / 88) * 0.5 + 0.5, 0, 1);
      tmp.copy(MARK_BLUE).lerp(MARK_TEAL, t);
      colors.set([tmp.r, tmp.g, tmp.b], i * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    group.add(new THREE.Mesh(geo, mat));
  }
  group.scale.setScalar(0.03);
  return group;
}

export function mountOrbit(container: HTMLElement, opts: Options) {
  const { items, onOpen, onReady, reducedMotion, compact } = opts;
  const disposables: { dispose: () => void }[] = [];
  const videos: HTMLVideoElement[] = [];

  // renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.style.touchAction = "pan-y";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog("#05080e", 14, 34);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.75;
  disposables.push(env, pmrem);

  const camera = new THREE.PerspectiveCamera(compact ? 40 : 36, 1, 0.1, 100);
  const camBase = new THREE.Vector3(0, 2.6, compact ? 15 : 14.2);
  camera.position.copy(camBase);

  // lights
  scene.add(new THREE.AmbientLight("#9fb6c9", 0.35));
  const key = new THREE.PointLight("#52d8ca", 40, 30);
  key.position.set(-4, 4, 5);
  const rim = new THREE.PointLight("#3d7fb5", 30, 30);
  rim.position.set(5, 2, -4);
  scene.add(key, rim);

  // centre logo
  const logo = buildLogo();
  logo.position.set(0, 1.15, 0);
  scene.add(logo);
  logo.traverse((o) => {
    if (o instanceof THREE.Mesh) disposables.push(o.geometry, o.material);
  });

  // glow pool under the orbit
  const glowTex = glowTexture();
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
  );
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = -2.7;
  scene.add(glow);
  disposables.push(glowTex, glow.geometry, glow.material as THREE.Material);

  // particles
  const count = compact ? 350 : 800;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 6 + Math.random() * 9;
    const th = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * 9;
    pos.set([Math.cos(th) * r, y, Math.sin(th) * r], i * 3);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pMat = new THREE.PointsMaterial({ color: "#52d8ca", size: 0.035, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);
  disposables.push(pGeo, pMat);

  // the orbit of reels
  const ring = new THREE.Group();
  ring.rotation.x = 0.05;
  scene.add(ring);
  const H = compact ? 2.5 : 2.35;
  const minGap = 0.2;
  const arcOf = (it: OrbitItem) => H * ratioOf(it.aspect);
  const total = items.reduce((sum, it) => sum + arcOf(it) + minGap, 0);
  const R = Math.max(compact ? 4.2 : 4.8, total / (Math.PI * 2));
  const C = Math.PI * 2 * R;

  // close the ring: repeat the reels until the circumference is full, then spread the rest evenly
  const slots: OrbitItem[] = [];
  let used = 0;
  for (let k = 0; items.length && k < items.length * 4; k++) {
    const it = items[k % items.length];
    if (k >= items.length && used + arcOf(it) + minGap > C) break;
    slots.push(it);
    used += arcOf(it) + minGap;
  }
  const gap = minGap + (C - used) / Math.max(slots.length, 1);

  const masks = new Map<string, THREE.Texture>();
  const loader = new THREE.TextureLoader();
  const panels: THREE.Mesh[] = [];
  // one <video>/texture per reel, shared by its repeats
  const media = new Map<string, { mats: THREE.MeshBasicMaterial[]; map?: THREE.Texture; live: boolean }>();
  const applyMap = (entry: { mats: THREE.MeshBasicMaterial[]; map?: THREE.Texture }) =>
    entry.mats.forEach((m) => {
      m.map = entry.map!;
      m.color.set("#ffffff");
      m.needsUpdate = true;
    });
  let theta = 0;

  slots.forEach((it) => {
    const len = arcOf(it) / R;
    const start = theta;
    const geo = new THREE.CylinderGeometry(R, R, H, 24, 1, true, start, len);
    geo.translate(0, -1.05, 0);
    theta += len + gap / R;

    if (!masks.has(it.aspect)) masks.set(it.aspect, roundedMask(ratioOf(it.aspect)));
    const mat = new THREE.MeshBasicMaterial({ color: "#1a2333", alphaMap: masks.get(it.aspect)!, transparent: true, side: THREE.DoubleSide });
    readableBothSides(mat);

    let entry = media.get(it.id);
    if (!entry) {
      const e: { mats: THREE.MeshBasicMaterial[]; map?: THREE.Texture; live: boolean } = { mats: [], live: false };
      entry = e;
      media.set(it.id, e);
      if (it.poster) {
        loader.load(it.poster, (t) => {
          t.colorSpace = THREE.SRGBColorSpace;
          disposables.push(t);
          if (e.live) return;
          e.map = t;
          applyMap(e);
        });
      }
      if (it.src) {
        const v = document.createElement("video");
        v.src = it.src;
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.preload = "auto";
        v.crossOrigin = "anonymous";
        v.addEventListener(
          "playing",
          () => {
            const vt = new THREE.VideoTexture(v);
            vt.colorSpace = THREE.SRGBColorSpace;
            disposables.push(vt);
            e.live = true;
            e.map = vt;
            applyMap(e);
          },
          { once: true },
        );
        videos.push(v);
      }
    }
    entry.mats.push(mat);
    if (entry.map) applyMap(entry);

    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData.id = it.id;
    ring.add(mesh);
    panels.push(mesh);
    disposables.push(geo, mat);

    // thin teal edge behind each panel
    const edge = new THREE.Mesh(
      new THREE.CylinderGeometry(R - 0.02, R - 0.02, H + 0.05, 24, 1, true, start - 0.004, len + 0.008),
      new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0.22, side: THREE.BackSide, alphaMap: masks.get(it.aspect)! }),
    );
    edge.geometry.translate(0, -1.05, 0);
    ring.add(edge);
    disposables.push(edge.geometry, edge.material as THREE.Material);
  });
  masks.forEach((m) => disposables.push(m));

  // sizing
  const resize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    camera.aspect = w / h;
    // pull back until the whole ring fits the box
    const hHalf = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
    camBase.z = Math.max(11, (R + 0.5) / Math.tan(hHalf) + 0.4);
    camBase.y = 2.2 + camBase.z * 0.04;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  // interaction: parallax, drag-to-spin with inertia, hover + click on panels
  const pointer = new THREE.Vector2(0, 0);
  const ndc = new THREE.Vector2(9, 9);
  const ray = new THREE.Raycaster();
  const spin = reducedMotion ? 0 : 0.11; // rad/s auto-rotation
  let velocity = 0;
  let dragging = false;
  let dragX = 0;
  let moved = 0;
  let hovered: THREE.Mesh | null = null;

  const el = renderer.domElement;
  const toNdc = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  };
  const onMove = (e: PointerEvent) => {
    pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    toNdc(e);
    if (dragging) {
      const dx = e.clientX - dragX;
      dragX = e.clientX;
      moved += Math.abs(dx);
      velocity = dx * 0.0045;
      ring.rotation.y += velocity;
    }
  };
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return; // touch scrolls the page
    dragging = true;
    moved = 0;
    dragX = e.clientX;
    el.setPointerCapture(e.pointerId);
  };
  const onUp = (e: PointerEvent) => {
    if (dragging) el.releasePointerCapture(e.pointerId);
    dragging = false;
  };
  const onClick = (e: MouseEvent) => {
    if (moved > 6) return;
    toNdc(e as PointerEvent);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(panels, false)[0];
    if (hit) onOpen(hit.object.userData.id);
  };
  const onLeave = () => ndc.set(9, 9);
  window.addEventListener("pointermove", onMove, { passive: true });
  el.addEventListener("pointerdown", onDown);
  el.addEventListener("pointerup", onUp);
  el.addEventListener("pointerleave", onLeave);
  el.addEventListener("click", onClick);

  // only run while visible
  let visible = true;
  const play = (on: boolean) => videos.forEach((v) => (on ? v.play().catch(() => {}) : v.pause()));
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting && !document.hidden;
    play(visible);
  }, { rootMargin: "100px" });
  io.observe(container);
  const onVis = () => {
    visible = !document.hidden;
    play(visible);
  };
  document.addEventListener("visibilitychange", onVis);

  let last = performance.now();
  let elapsed = 0;
  let raf = 0;
  let first = true;
  const tmp = new THREE.Vector3();

  const frame = () => {
    raf = requestAnimationFrame(frame);
    const now = performance.now();
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    elapsed += dt;
    if (!visible && !first) return;
    const t = elapsed;

    if (!dragging) {
      velocity *= 0.94;
      ring.rotation.y += velocity + spin * dt;
    }
    if (!reducedMotion) {
      logo.rotation.y = Math.sin(t * 0.45) * 0.7 + pointer.x * 0.3;
      logo.rotation.x = -0.12 + Math.sin(t * 0.7) * 0.06 + pointer.y * 0.08;
      logo.position.y = 1.15 + Math.sin(t * 1.1) * 0.08;
      particles.rotation.y = t * 0.015;
      key.position.x = -4 + Math.sin(t * 0.6) * 2;
    }
    camera.position.lerp(tmp.set(camBase.x + pointer.x * 0.9, camBase.y - pointer.y * 0.45, camBase.z), 0.05);
    camera.lookAt(0, -0.25, 0);

    // hover highlight
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(panels, false)[0];
    const next = (hit?.object as THREE.Mesh) ?? null;
    if (next !== hovered) {
      if (hovered) hovered.scale.setScalar(1);
      hovered = next;
      if (hovered) hovered.scale.setScalar(1.035);
      el.style.cursor = hovered ? "pointer" : dragging ? "grabbing" : "grab";
    }

    renderer.render(scene, camera);
    if (first) {
      first = false;
      onReady();
      play(true);
    }
  };
  frame();

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerdown", onDown);
    el.removeEventListener("pointerup", onUp);
    el.removeEventListener("pointerleave", onLeave);
    el.removeEventListener("click", onClick);
    videos.forEach((v) => {
      v.pause();
      v.removeAttribute("src");
      v.load();
    });
    disposables.forEach((d) => d.dispose());
    renderer.dispose();
    el.remove();
  };
}

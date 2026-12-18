import * as T from "three";
import URDFLoader, { URDFRobot } from "urdf-loader";

export type Gesture = "Hello" | "Shy" | "Dance" | "Sleep" | "Follow";
export type Command = {
  name: Gesture;
  start: number;
  pointer?: { x: number; y: number };
};

// Base yaw, shoulder, elbow, neck yaw, head pitch (radians), bulb intensity.
const rest = [0, 0.67, -1.21, 0.28, -0.12, 1];
const joints = ["base_yaw", "shoulder_pitch", "elbow_pitch", "neck_yaw", "head_pitch"];
function pose({ name, pointer }: Command, t: number, camera: T.OrthographicCamera) {
  switch (name) {
    case "Sleep":
      return [0, 0.9, -1.8, 0, 0.62, 0.02];
    case "Shy":
      return [0.42, 0.85, -1.58, -1.18 + 0.45 * Math.max(0, t - 1), 0.35, 0.3];
    case "Hello":
      return [0, 0.6, -1.1, 0.57, -0.18 - 0.38 * Math.cos(t * 6), 1];
    case "Dance": {
      const beat = Math.sin(6 * t);
      return [
        0.58 * Math.sin(3 * t),
        0.52 + 0.3 * beat,
        -1.25 - 0.4 * beat,
        0.52 + 0.6 * Math.sin(3 * t),
        -0.22 + 0.29 * beat,
        1 + 0.7 * beat,
      ];
    }
    default:
      return pointer ? aim(pointer, camera) : rest;
  }
}

// Treat the cursor as a point on a plane in front of the lamp. Project it
// relative to the resting head pivot, even outside the canvas, then undo
// the base and arm rotations before solving the two remaining head angles.
function aim(pointer: { x: number; y: number }, camera: T.OrthographicCamera) {
  const direction = new T.Vector3(
    pointer.x * camera.right,
    pointer.y * camera.top - 0.2,
    0.36,
  ).applyQuaternion(camera.quaternion);
  const yaw = Math.atan2(-direction.y, -direction.x) * 0.55;
  const shoulder = 0.64 - 0.22 * Math.atan(pointer.y - 0.55);
  const elbow = -1.18;
  direction.applyAxisAngle(new T.Vector3(0, 0, 1), -yaw);
  direction.applyAxisAngle(new T.Vector3(0, 1, 0), -shoulder - elbow);
  const { x, y, z } = direction;
  // The URDF loader enforces the physical limits of each joint.
  return [yaw, shoulder, elbow, Math.atan2(-y, -x), Math.atan2(-z, Math.hypot(x, y)), 1];
}

function loadRobot() {
  return new Promise<URDFRobot>((resolve, reject) => {
    const manager = new T.LoadingManager();
    let robot: URDFRobot;
    // Wait for the shade STL as well as the joint description.
    manager.onLoad = () => resolve(robot);
    manager.onError = reject;
    new URDFLoader(manager).load(
      "/noodle/lamp.urdf",
      (result) => {
        robot = result;
      },
      undefined,
      reject,
    );
  });
}

export async function createLamp(canvas: HTMLCanvasElement, command: Command, done: () => void) {
  const robot = await loadRobot();
  // Idle poses stop rendering. Keep the last frame across browser repaints.
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 10);
  camera.up.set(0, 0, 1);
  camera.position.set(-1.48, -2.55, 1.15);
  camera.lookAt(0, 0, 0.34);
  scene.add(robot, new T.HemisphereLight(0xfff9ee, 0xb0a496, 1.54));
  function light(color: number, intensity: number, x: number, y: number, z: number) {
    const key = new T.DirectionalLight(color, intensity);
    key.position.set(x, y, z);
    scene.add(key);
  }
  light(0xfff8ed, 2.1, -2, -1, 3);
  light(0xffda9b, 2.6, 1, 2, 1);
  light(0xcedaff, 0.55, 1, -2, 0.4);

  const bulb = new T.MeshBasicMaterial({ color: 0xffedac });
  const shell = new T.MeshStandardMaterial({
    color: 0xe4e1d9,
    roughness: 0.38,
    metalness: 0.24,
  });
  const metal = new T.MeshPhongMaterial({
    color: 0x474849,
    specular: 0xbbad9e,
    shininess: 18,
  });
  robot.traverse((node) => {
    if (!(node instanceof T.Mesh)) return;
    const mat = node.material;
    if (mat.name === "fixture_light") node.material = bulb;
    else if (mat.name === "fixture_chrome") node.material = metal;
    else if (mat.name !== "fixture_black") node.material = shell;
    if (node.material !== mat) mat.dispose();
  });
  // The URDF turntable is an invisible joint. Draw its spindle so the
  // shoulder stays visually connected to the base at every viewing angle.
  const spindle = new T.Mesh(new T.CylinderGeometry(0.029, 0.035, 0.055, 32), metal);
  spindle.rotation.x = Math.PI / 2;
  spindle.position.z = 0.06 + 0.055 / 2;
  robot.add(spindle);

  // A soft contact shadow and light spilling from the emitter onto the desk.
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = textureCanvas.height = 256;
  const ctx = textureCanvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "white");
  grad.addColorStop(0.48, "rgba(255,255,255,.56)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new T.CanvasTexture(textureCanvas);
  function pool(color: number, width: number, height: number, opacity: number) {
    const plane = new T.Mesh(
      new T.PlaneGeometry(width, height),
      new T.MeshBasicMaterial({
        color,
        map: texture,
        transparent: true,
        opacity,
        depthWrite: false,
      }),
    );
    scene.add(plane);
    return plane;
  }
  pool(0x43331d, 0.88, 0.6, 0.24).position.set(0.07, 0.02, -0.002);
  pool(0x231809, 0.46, 0.46, 0.83).position.z = -0.001;
  const spill = pool(0xffbf42, 0.55, 0.36, 0.55);
  const spot = pool(0xffeaa5, 0.3, 0.2, 0.88);
  const emitter = robot.links.light_emitter_link;
  const glow = new T.Sprite(
    new T.SpriteMaterial({
      map: texture,
      transparent: true,
      color: 0xffcb52,
      depthWrite: false,
    }),
  );
  glow.scale.setScalar(0.42);
  glow.position.x = 0.055;
  emitter.add(glow);
  const origin = new T.Vector3(),
    dir = new T.Vector3();
  const angles = [...rest];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    last = 0,
    visible = false;

  function draw(now: number) {
    frame = 0;
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = Math.max(0, (now - command.start) / 1000);
    const playing = command.name !== "Follow" && command.name !== "Sleep";
    if (playing && t > (command.name === "Dance" ? 4.2 : 2.15)) done();
    const target = pose(command, reduce.matches ? 0.55 : t, camera);
    let moving = false;
    target.forEach((goal, i) => {
      const delta = goal - angles[i];
      if (Math.abs(delta) < 0.001 || reduce.matches) angles[i] = goal;
      else {
        moving = true;
        angles[i] += delta * (1 - Math.exp(-dt * 10));
      }
      if (i < joints.length) robot.setJointValue(joints[i] + "_joint", angles[i]);
    });
    const power = angles[5];
    emitter.getWorldPosition(origin);
    dir.set(1, 0, 0).transformDirection(emitter.matrixWorld);
    const distance = Math.min(0.22, origin.z / Math.max(0.01, -dir.z));
    spill.position.copy(origin).addScaledVector(dir, distance);
    spill.position.z = 0;
    spot.position.copy(spill.position);
    spot.material.opacity = Math.min(0.9, power * Math.max(0, -dir.z) * 1.65);
    spill.material.opacity = spot.material.opacity * 0.7;
    bulb.color.set(0xffefb1).multiplyScalar(0.31 + 0.69 * power);
    glow.material.opacity = 0.48 * power;
    renderer.render(scene, camera);
    if (moving || (playing && !reduce.matches)) refresh();
  }
  function refresh() {
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  const size = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const scale = Math.max(0.47, (0.55 * h) / w);
    camera.top = scale;
    camera.bottom = -scale;
    camera.right = (scale * w) / h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    refresh();
  });
  viewport.observe(canvas);
  size.observe(canvas);
  return {
    refresh,
    dispose() {
      cancelAnimationFrame(frame);
      viewport.disconnect();
      size.disconnect();
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh || obj instanceof T.Sprite) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      texture.dispose();
      renderer.dispose();
    },
  };
}

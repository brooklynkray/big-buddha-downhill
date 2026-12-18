import * as THREE from 'three';
import { loadGameData, groundHeight } from './core/data';
import { buildWorld } from './world/scene';
import { FlyCam } from './core/flycam';
import { Bike, type Ground } from './game/bike';
import { readControls } from './game/input';
import { ChaseCam } from './game/chasecam';
import { Hud, fmtTime } from './game/hud';
import { buildRider, poseRider } from './models/rider';
import { drive } from './game/ai';
import { Music } from './audio/music';
import { Sfx } from './audio/sfx';

const params = new URLSearchParams(location.search);
const canvas = document.getElementById('game') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const data = await loadGameData();
const world = buildWorld(data);
const { scene, route } = world;
const camera = new THREE.PerspectiveCamera(68, 1, 0.3, 14000);

const ground: Ground = {
  height: (x, z) => groundHeight(data, x, z),
  onRoad: (() => {
    let hint = -1;
    return (x: number, z: number) => {
      const p = route.project(new THREE.Vector3(x, 0, z), hint);
      hint = p.s;
      return { lateral: p.lateral, s: p.s, halfWidth: route.width / 2 };
    };
  })(),
};

const player = new Bike();
const model = buildRider({ jersey: 0xffc400, pants: 0x222222, helmet: 0xff5a00, frame: 0x1677ff, accent: 0xff2d55 });
scene.add(model.root);
const chase = new ChaseCam(camera);
const fly = new FlyCam(camera, canvas);
fly.enabled = params.has('fly');
const hud = new Hud(route);

// ---- audio: starts on the first key press or click (browser autoplay rules)
let audio: { ctx: AudioContext; music: Music; sfx: Sfx } | null = null;
const savedTrack = Number(localStorage.getItem('bbd-track') ?? 0);
let muted = localStorage.getItem('bbd-muted') === '1';
function startAudio() {
  if (audio || params.has('shot')) return;
  const ctx = new AudioContext();
  const master = ctx.createGain(); master.connect(ctx.destination);
  audio = { ctx, music: new Music(ctx, master), sfx: new Sfx(ctx, master) };
  audio.music.setVolume(muted ? 0 : 0.55);
  audio.music.play(savedTrack);
  hud.toast(`♪ ${audio.music.trackNames[audio.music.index]}  ·  N next track  ·  M mute`);
}
addEventListener('keydown', (e) => {
  startAudio();
  if (!audio) return;
  if (e.code === 'KeyM') { muted = !muted; localStorage.setItem('bbd-muted', muted ? '1' : '0'); audio.music.setVolume(muted ? 0 : 0.55); hud.toast(muted ? 'Music off' : 'Music on'); }
  if (e.code === 'KeyN') { audio.music.next(); localStorage.setItem('bbd-track', String(audio.music.index)); hud.toast(`♪ ${audio.music.trackNames[audio.music.index]}`); }
});
addEventListener('pointerdown', startAudio);

function placeAt(s: number, bike: Bike, lateral = 0) {
  const p = route.pointAt(s), t = route.tangentAt(s), r = route.rightAt(s);
  p.addScaledVector(r, lateral);
  p.y = groundHeight(data, p.x, p.z);
  bike.place(p, Math.atan2(t.x, t.z));
}

type Phase = 'countdown' | 'race' | 'finished';
let phase: Phase = 'countdown';
let clock = 0, raceTime = 0;
const startS = Number(params.get('s') ?? 4);
const best = Number(localStorage.getItem('bbd-best') ?? 0);

function reset() {
  placeAt(startS, player);
  chase.snap();
  phase = params.has('s') || params.has('shot') ? 'race' : 'countdown';
  clock = 0; raceTime = 0;
}
reset();
if (fly.enabled) {
  const p = route.pointAt(startS), t = route.tangentAt(startS);
  camera.position.set(p.x - t.x * 40, p.y + 25, p.z - t.z * 40);
  fly.lookAt(route.pointAt(startS + 80));
}

const freeze = params.has('shot');
// ?view=<kind or index>: frame a landmark camera for screenshots
const view = params.get('view');
let viewCam: { from: THREE.Vector3; to: THREE.Vector3 } | null = null;
if (view) {
  const pl = world.landmarks.find((l, i) => l.kind === view || String(i) === view || l.name === view);
  if (pl) viewCam = pl.camera;
  hud.setVisible(false);
}
Object.assign(window, { __landmarks: world.landmarks.map((l, i) => ({ i, kind: l.kind, name: l.name, s: Math.round(l.s) })) });
const FIXED = 1 / 120;
let acc = 0, last = performance.now();

function frame(now: number) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  const c = readControls();
  if (c.restart) reset();

  clock += dt;
  if (phase === 'countdown') {
    const n = 3 - Math.floor(clock);
    hud.show(n > 0 ? String(n) : 'GO!', n > 0 ? 'Big Buddha → Chalong' : '');
    if (clock >= 3) { phase = 'race'; clock = 0; }
  } else if (phase === 'race') {
    if (clock > 0.8 && clock < 1) hud.show('');
    raceTime += dt;
  }

  if (!freeze && !fly.enabled) {
    acc += dt;
    while (acc >= FIXED) {
      const cc = phase === 'countdown' ? { ...c, pedal: 0, steer: 0 } : phase === 'finished' ? { ...c, pedal: 0, brake: 0.6, steer: 0 } : c;
      player.step(FIXED, cc, ground);
      acc -= FIXED;
    }
    // stray too far into the jungle: put back on the road
    const pr = route.project(player.pos, player.s);
    if (pr.dist > 70 || Number.isNaN(player.pos.y)) placeAt(pr.s, player);
    if (phase === 'race' && player.s >= route.length - 3) {
      phase = 'finished'; clock = 0;
      const isBest = !best || raceTime < best;
      if (isBest) localStorage.setItem('bbd-best', String(raceTime));
      hud.show('FINISH!', `${fmtTime(raceTime)}${isBest ? '  · new best!' : `  · best ${fmtTime(best)}`}  · R to ride again`);
    }
  }

  if (audio) {
    audio.sfx.update(dt, player.speed, player.onGround, player.offRoad, c.pedal > 0);
    if (player.lastLanding > 4) { audio.sfx.thump(player.lastLanding / 12); player.lastLanding = 0; }
  }
  poseRider(model, player.yaw, player.lean, player.pitch, player.wheelSpin, player.pedalPhase, c.tuck);
  model.root.position.copy(player.pos);
  if (viewCam) { camera.position.copy(viewCam.from); camera.lookAt(viewCam.to); camera.fov = 60; camera.updateProjectionMatrix(); }
  else if (fly.enabled) fly.update(dt); else chase.update(dt, player, (x, z) => groundHeight(data, x, z));
  world.update(dt, camera, fly.enabled ? camera.position : player.pos);
  hud.update({ speed: player.speed, time: raceTime, s: player.s, dots: [{ x: player.pos.x, z: player.pos.z, me: true }] });
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// test hooks for headless checks
Object.assign(window, { __renderInfo: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles }) });
Object.assign(window, {
  __state: { ready: true, length: route.length },
  __game: { player, route, step: (sec: number, ctl: Partial<ReturnType<typeof readControls>> = {}) => {
    const base = { steer: 0, pedal: 0, brake: 0, tuck: false, bump: false, pause: false, restart: false, confirm: false, ...ctl };
    for (let t = 0; t < sec; t += FIXED) player.step(FIXED, base, ground);
    return { s: player.s, speed: player.speed, y: player.pos.y, air: !player.onGround };
  },
  autoride: (maxSec = 900) => {
    placeAt(4, player);
    let t = 0, vmax = 0, airs = 0, airMax = 0, off = 0, crashes = 0, wasAir = false, wasCrash = false;
    const style = { skill: 1, aggression: 0.5, lineOffset: 0, cornerSpeed: 9 };
    while (t < maxSec && player.s < route.length - 3) {
      player.step(FIXED, drive(player, route, style), ground);
      t += FIXED; vmax = Math.max(vmax, player.speed);
      if (!player.onGround && !wasAir) airs++;
      if (!player.onGround) airMax = Math.max(airMax, player.airTime);
      if (player.crashed > 0 && !wasCrash) crashes++;
      wasAir = !player.onGround; wasCrash = player.crashed > 0;
      if (player.offRoad > 0.5) off += FIXED;
      const pr = route.project(player.pos, player.s);
      if (pr.dist > 70) placeAt(pr.s, player);
    }
    return { time: t, finished: player.s >= route.length - 3, s: player.s, vmaxKmh: vmax * 3.6, airs, airMax, offRoadSec: off, crashes };
  } },
});

import * as THREE from 'three';
import { loadGameData, groundHeight } from './core/data';
import { buildWorld } from './world/scene';
import { loadArt, type TimeOfDay } from './world/art';
import { chooseLight, LIGHTS, TOUCH } from './world/sky';
import { upgradeMaterials } from './world/materials';
import { Post } from './core/post';
import { loadSculpt } from './models/sculpt';
import { FlyCam } from './core/flycam';
import { readControls, readNav, debugPads, type Controls } from './game/input';
import { touch } from './game/touch';
import { ChaseCam } from './game/chasecam';
import { Hud, fmtTime } from './game/hud';
import { drive } from './game/ai';
import { Music } from './audio/music';
import { Sfx } from './audio/sfx';
import { Obstacles, RIVALS, makeRider, aiControls, riderContacts, updateModel, type Rider } from './game/race';
import { Overlay, resultsTable } from './game/menu';
import { BUDDHA_PLATFORM } from './world/landmarks';
import { setupTouch, showTouchPad } from './game/touch';
import { Crowd } from './world/people';
import { Traffic } from './game/traffic';
import { Coconuts } from './game/coconuts';
import { Fx } from './game/fx';
import { Style } from './game/style';
import { TRICKS } from './game/bike';
import type { RiderColours } from './models/rider';
import { leaderboardOn, submitScore, fetchBoard, getName, setName, cleanName, nameOk, esc, type BoardMode, type BoardRow } from './game/leaderboard';

const params = new URLSearchParams(location.search);
const canvas = document.getElementById('game') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.NoToneMapping; // the finishing pass does the film look
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.info.autoReset = false;

// ---- settings (remembered)
const settings = {
  // everyone starts on High detail (Brooklyn's call); Low stays in the menu for slow devices
  quality: (localStorage.getItem('bbd-quality') ?? (params.get('q') ?? 'high')) as 'high' | 'low',
  rivals: localStorage.getItem('bbd-rivals') !== '0',
  time: ((params.get('time') ?? localStorage.getItem('bbd-time')) || 'golden') as TimeOfDay,
  kit: Number(localStorage.getItem('bbd-kit') ?? 0),
  track: Number(localStorage.getItem('bbd-track') ?? 0),
  music: localStorage.getItem('bbd-muted') !== '1',
};
if (!(settings.time in LIGHTS)) settings.time = 'golden';
const saveSettings = () => {
  localStorage.setItem('bbd-time', settings.time); localStorage.setItem('bbd-kit', String(settings.kit));
  localStorage.setItem('bbd-quality', settings.quality); localStorage.setItem('bbd-rivals', settings.rivals ? '1' : '0');
  localStorage.setItem('bbd-track', String(settings.track)); localStorage.setItem('bbd-muted', settings.music ? '0' : '1');
};
// sharpness follows the frame rate: a slow phone quietly draws fewer pixels instead of stuttering
let sharp = 1;
function applyQuality() { renderer.setPixelRatio((settings.quality === 'high' ? Math.min(devicePixelRatio, TOUCH ? 1.3 : 1.6) : Math.min(devicePixelRatio, 1) * 0.85) * sharp); }

// if a device runs out of graphics memory the picture would just go white: come back in Low detail and say so
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault(); const again = sessionStorage.getItem('bbd-lost') === '1'; sessionStorage.setItem('bbd-lost', '1'); if (!again) { localStorage.setItem('bbd-quality', 'low'); setTimeout(() => location.reload(), 400); return; }
  const l = document.getElementById('load')!; l.classList.remove('done'); document.getElementById('load-tip')!.textContent = 'This device ran out of graphics memory. Close some other tabs or apps, then reload.';
});

// ---- riders to choose from
const KITS: { name: string; hair: boolean; c: RiderColours }[] = [
  { name: 'Sunrise', hair: false, c: { jersey: 0xf2b705, pants: 0x1c1f26, helmet: 0xf4f4f2, frame: 0x1a66d6, accent: 0xe8432e, number: 22 } }, { name: 'Lotus', hair: true, c: { jersey: 0xe0558f, pants: 0x2a2030, helmet: 0xfaf4ee, frame: 0x20b2a0, accent: 0xffc23d, number: 9, hair: 0x140d09 } },
  { name: 'Red Devil', hair: false, c: { jersey: 0xc8181e, pants: 0x121214, helmet: 0x18181a, frame: 0xc8181e, accent: 0xf5f2ea, number: 7 } }, { name: 'Andaman', hair: true, c: { jersey: 0x0f8f98, pants: 0x14323c, helmet: 0xf0ead8, frame: 0xf0ead8, accent: 0xff7a3d, number: 12, hair: 0x2a170d } },
  { name: 'Jungle', hair: false, c: { jersey: 0x2f6b34, pants: 0x3a3226, helmet: 0xd8cfae, frame: 0xd8a11e, accent: 0xd8a11e, number: 31 } }, { name: 'Midnight', hair: true, c: { jersey: 0x2a2350, pants: 0x101018, helmet: 0x2a2350, frame: 0x8f5bff, accent: 0xff4fa0, number: 88, hair: 0x5a2c14 } },
];
settings.kit = Math.max(0, Math.min(KITS.length - 1, Math.round(settings.kit) || 0));
const load = document.getElementById('load')!, bar = document.getElementById('load-bar')!, TIPS = ['Pumping up the tyres', 'Watering the jungle', 'Waking up the elephants', 'Opening the coconuts', 'Asking the soi dogs to move'];
document.getElementById('load-tip')!.textContent = TIPS[Math.floor(Math.random() * TIPS.length)]; const progress = (f: number) => { bar.style.width = `${4 + f * 96}%`; };
const breathe = () => new Promise((ok) => setTimeout(ok, 20)); // let the loading screen redraw
const loadedQuality = settings.quality, loadedTime = settings.time;
chooseLight(settings.time);
const [data] = await Promise.all([loadGameData(), loadArt(settings.time, (f) => progress(f * 0.7)), loadSculpt()]);
progress(0.78); await breathe();
const world = buildWorld(data, renderer, { high: settings.quality === 'high' });
progress(0.92); await breathe();
const post = new Post(renderer, settings.quality === 'high' ? (TOUCH ? 2 : 4) : 0);
const { scene, route } = world;
const camera = new THREE.PerspectiveCamera(68, 1, 0.3, 14000);
applyQuality();

// ---- riders
const H = (x: number, z: number) => world.height(x, z);
const HIGH = settings.quality === 'high';
const player = makeRider('You', { ...KITS[settings.kit].c, name: getName() || 'RIDER' }, route, world.shortcuts, H, undefined, { near: HIGH, ponytail: true });
const dress = () => { const k = KITS[settings.kit]; player.model.tint({ ...k.c, name: getName() || 'RIDER' }); player.model.root.traverse((o) => { if (o.name === 'hair') o.visible = k.hair; }); };
const rivals: Rider[] = RIVALS.map((r) => makeRider(r.name, r.colours, route, world.shortcuts, H, r.style, { ponytail: r.hair }));
for (const r of [player, ...rivals]) scene.add(r.model.root);
let riders: Rider[] = [player];

// ---- static obstacles: power poles, guard rails, building footprints
const obstacles = new Obstacles();
for (const p of world.props.poles) obstacles.addCircle(p.x, p.z, 0.3);
for (const r of world.props.rails) obstacles.addSeg(r.a.x, r.a.z, r.b.x, r.b.z);
for (const b of world.buildings) obstacles.addPoly(b.poly);
for (const f of world.placeFootprints) obstacles.addPoly(f);

// ---- roadside life, traffic and coconuts
const roadY = (s: number) => route.pointAt(s).y;
const fx = new Fx(H, HIGH); scene.add(fx.group);
const style = new Style();
const crowd = new Crowd({ route, height: H, buildings: world.buildings, townFrom: 4300, density: settings.quality === 'low' ? 0.5 : 1, landmarks: world.landmarks, places: world.places });
scene.add(crowd.group);
const traffic = new Traffic(route, roadY);
scene.add(traffic.group);
traffic.onHorn = (v) => { const d = v.obj.position.distanceTo(player.bike.pos); audio?.sfx.horn(v.kind === 'scooter' ? 1.5 : v.kind === 'tuk' ? 1.2 : 1, Math.max(0.15, 1 - d / 40)); };
traffic.onNear = (_v, gap) => { if (phase !== 'race' || player.finished !== undefined) return; style.add(gap < 0.5 ? 'TOO CLOSE!' : 'CLOSE ONE', gap < 0.5 ? 300 : 150); player.bike.boost = Math.min(1, player.bike.boost + 0.12); audio?.sfx.close(); };
const coconuts = new Coconuts(route, world.shortcuts, roadY);
scene.add(coconuts.mesh);
upgradeMaterials(scene); dress();
console.log('people', crowd.count, 'coconuts', coconuts.total);

const chase = new ChaseCam(camera);
const fly = new FlyCam(camera, canvas);
fly.enabled = params.has('fly');
const hud = new Hud(route);
style.onAdd = (l, p, m) => hud.pop(l, p, m); style.onBank = (p) => hud.toast(`Combo banked · ${p.toLocaleString('en-GB')}`);
// version tag, so players can see they have the newest publish (V<n> goes up by one each deploy)
{ const v = document.createElement('div'); v.id = 'version'; v.textContent = 'V' + __RELEASE__ + (import.meta.env.DEV ? ' dev' : ''); document.body.appendChild(v); }
const overlay = new Overlay();
overlay.hide();

// ---- audio: starts on the first key press or click (browser autoplay rules)
let audio: { ctx: AudioContext; music: Music; sfx: Sfx } | null = null;
/** Fade the hint but keep its space, so the menu never moves under a thumb. */
const hideHint = () => { const h = document.getElementById('sound-hint'); if (h) h.style.visibility = 'hidden'; };
function startAudio() {
  if (audio) { if (audio.ctx.state === 'suspended') void audio.ctx.resume(); return; }
  if (params.has('shot')) return;
  // iPhone/iPad: play game audio even with the silent switch on (Safari 17+)
  const nav = navigator as Navigator & { audioSession?: { type: string } };
  if (nav.audioSession) nav.audioSession.type = 'playback';
  const ctx = new AudioContext({ latencyHint: 'interactive' });
  if (ctx.state === 'suspended') void ctx.resume();
  const master = ctx.createGain(); master.connect(ctx.destination);
  audio = { ctx, music: new Music(ctx, master), sfx: new Sfx(ctx, master) };
  audio.music.setVolume(settings.music ? 0.55 : 0);
  audio.music.play(settings.track);
  hideHint();
  ctx.onstatechange = () => { if (ctx.state === 'running') hideHint(); };
  // level meter for headless checks
  const an = ctx.createAnalyser(); an.fftSize = 2048;
  const spk = ctx.createBiquadFilter(); spk.type = 'highpass'; spk.frequency.value = 180; master.connect(spk); spk.connect(an); // roughly what laptop speakers can play
  const buf = new Float32Array(an.fftSize);
  Object.assign(window, { __audioLevel: () => { an.getFloatTimeDomainData(buf); let s = 0; for (const v of buf) s += v * v; return { rms: Math.sqrt(s / buf.length), state: ctx.state, t: ctx.currentTime }; } });
}
addEventListener('keydown', (e) => {
  startAudio();
  if (!audio || (e.target as HTMLElement | null)?.tagName === 'INPUT') return;
  if (e.code === 'KeyM') { settings.music = !settings.music; saveSettings(); audio.music.setVolume(settings.music ? 0.55 : 0); hud.toast(settings.music ? 'Music on' : 'Music off'); }
  if (e.code === 'KeyN') { audio.music.next(); settings.track = audio.music.index; saveSettings(); hud.toast(`♪ ${audio.music.trackNames[audio.music.index]}`); }
});
addEventListener('pointerdown', startAudio);
addEventListener('mousedown', startAudio);
// iOS only lets audio start from touchend/click, so unlock (or resume) there too
for (const ev of ['touchend', 'click']) addEventListener(ev, () => { startAudio(); if (audio?.ctx.state === 'suspended') void audio.ctx.resume(); });
setupTouch();
const TRACKS = ['Chalong Sunset · Afro house', 'Nakkerd Hill · UK drill'];

function placeAt(r: Rider, s: number, lateral = 0) {
  const p = route.pointAt(s), t = route.tangentAt(s), rt = route.rightAt(s);
  p.addScaledVector(rt, lateral);
  p.y = groundHeight(data, p.x, p.z);
  r.bike.place(p, Math.atan2(t.x, t.z));
  r.ground.reset(); r.ground.onRoad(p.x, p.z); r.bike.s = s;
  r.cut = null; r.finished = undefined; r.anim.vy = 0; r.anim.comp = r.anim.cv = 0;
}

type Phase = 'menu' | 'intro' | 'countdown' | 'race' | 'paused' | 'finished';
let phase: Phase = 'menu';
let clock = 0, raceTime = 0;
// race clock passing every 500 m, sent with a leaderboard score so the server can check the ride is believable
let splits: number[] = [];
const startS = Number(params.get('s') ?? 4);
const bestKey = () => (settings.rivals ? 'bbd-best' : 'bbd-best-tt');
const getBest = () => Number(localStorage.getItem(bestKey()) ?? 0) || null;

const bb = data.world.landmarks.find((l) => l.kind === 'big_buddha'), bbYaw = Math.atan2(Math.sin(100 * Math.PI / 180), -Math.cos(100 * Math.PI / 180));
// ---- the fly-down before the first ride: past the Buddha's face, out over the bay, down to the start line
let introSeen = false, introT = 0, lastBeep = 9; const cine = document.getElementById('cine')!;
const INTRO = 8.2; let introCam: { p: THREE.CatmullRomCurve3; l: THREE.CatmullRomCurve3 } | null = null;
function startIntro() {
  introSeen = true; phase = 'intro'; introT = 0; hud.setVisible(false); document.body.classList.add('bars'); if (!bb) { endIntro(); return; }
  const g = route.pointAt(startS), t = route.tangentAt(startS), v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), f = v(Math.sin(bbYaw), 0, Math.cos(bbYaw)), rt = v(f.z, 0, -f.x), C = v(bb.x, BUDDHA_PLATFORM, bb.z);
  const at = (a: number, b: number, y: number) => C.clone().addScaledVector(f, a).addScaledVector(rt, b).setY(BUDDHA_PLATFORM + y), end = v(g.x - t.x * 3.9, g.y + 1.75, g.z - t.z * 3.9);
  introCam = { p: new THREE.CatmullRomCurve3([at(24, -14, 50), at(34, 4, 45), at(58, 26, 34), end.clone().addScaledVector(t, -34).setY(g.y + 17), end.clone().addScaledVector(t, -9).setY(g.y + 4.2), end], false, 'centripetal'), l: new THREE.CatmullRomCurve3([at(0, 0, 46), at(0, 0, 42), at(0, 0, 30), v(g.x, g.y + 3, g.z), v(g.x + t.x * 5, g.y + 1.3, g.z + t.z * 5), v(g.x + t.x * 7, g.y + 1.05, g.z + t.z * 7)], false, 'centripetal') };
}
function endIntro() { document.body.classList.remove('bars'); cine.style.opacity = '0'; introCam = null; phase = 'countdown'; clock = 0; hud.setVisible(true); chase.snap(); }
for (const ev of ['keydown', 'pointerdown', 'touchstart']) addEventListener(ev, () => { if (phase === 'intro' && introT > 0.5) { endIntro(); } });
// place names called out as you ride past them
const told = new Set<string>();
const PLACES: { s: number; en: string; th: string }[] = [{ s: 30, en: 'The Big Buddha', th: 'พระใหญ่เมืองภูเก็ต' }, ...world.landmarks.filter((l) => l.kind === 'elephant').slice(0, 2).map((l) => ({ s: l.s - 40, en: l.name, th: 'ปางช้าง' })), { s: 4330, en: 'Chalong', th: 'ฉลอง' }, { s: route.length - 320, en: 'Last bend', th: 'ใกล้ถึงแล้ว' }];

function newRace() {
  riders = settings.rivals ? [player, ...rivals] : [player];
  for (const r of rivals) r.model.root.visible = settings.rivals;
  // grid: two abreast, the player at the back on the left
  const grid = [[startS, -1.6], [startS, 1.6], [startS + 5, -1.6], [startS + 5, 1.6], [startS + 10, -1.6], [startS + 10, 1.6]];
  placeAt(player, grid[0][0], params.has('s') ? 0 : grid[0][1]);
  rivals.forEach((r, i) => placeAt(r, grid[i + 1][0], grid[i + 1][1]));
  chase.snap();
  traffic.reset(); coconuts.reset(); splits = []; style.reset(); told.clear(); player.bike.arcade = true;
  overlay.hide(); hud.setVisible(true);
  const jump = params.has('s') || params.has('shot');
  phase = jump ? 'race' : 'countdown'; clock = 0; raceTime = 0; lastBeep = 9;
  if (!jump && !introSeen && !params.has('nointro')) startIntro();
}

// ---- menus
function titleMenu() {
  phase = 'menu'; hud.setVisible(false);
  const best = Number(localStorage.getItem('bbd-best') ?? 0), bestTT = Number(localStorage.getItem('bbd-best-tt') ?? 0);
  overlay.show('Big Buddha<em>Downhill</em><small>พระใหญ่ สู่ ฉลอง</small>', `Phuket · Big Buddha to Chalong · 5.8 km · 360 m drop${best ? ` · best race ${fmtTime(best)}` : ''}${bestTT ? ` · best solo ${fmtTime(bestTT)}` : ''}`, [
    { label: 'Ride', ok: () => newRace() },
    { label: 'Mode', value: () => (settings.rivals ? 'Race 5 rivals' : 'Time trial'), left: () => { settings.rivals = !settings.rivals; saveSettings(); }, right: () => { settings.rivals = !settings.rivals; saveSettings(); } },
    { label: 'Rider', value: () => KITS[settings.kit].name, left: () => cycleKit(-1), right: () => cycleKit(1) },
    { label: 'Light', value: () => LIGHT_NAMES[settings.time], left: () => cycleTime(-1), right: () => cycleTime(1) },
    { label: 'Music', value: () => (settings.music ? TRACKS[settings.track] : 'Off'), left: () => cycleMusic(-1), right: () => cycleMusic(1) },
    { label: 'Graphics', value: () => (settings.quality === 'high' ? 'High detail' : 'Low detail (smoother)'), left: () => toggleQuality(), right: () => toggleQuality() },
    ...(leaderboardOn() ? [{ label: 'Leaderboard', ok: () => leaderboardScreen(boardMode(), () => titleMenu()) }] : []),
    { label: 'Controls', ok: () => controlsScreen() },
    { label: 'Credits', ok: () => creditsScreen() },
  ], `${audio && audio.ctx.state === 'running' ? '' : '<div id="sound-hint" class="ov-sound">🔊 Tap or press any key for sound</div>'}<div class="ov-credit">Map data © OpenStreetMap contributors (ODbL) · Elevation: Copernicus WorldDEM-30</div>`);
}
function creditsScreen() {
  overlay.show('CREDITS', '', [{ label: 'Back', ok: () => titleMenu() }], `<div class="ov-sub" style="line-height:1.6;font-size:16px">
    Road, buildings and landmarks: © OpenStreetMap contributors, available under the Open Database Licence (openstreetmap.org/copyright).<br>
    Terrain: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018
    provided under COPERNICUS by the European Union and ESA; all rights reserved.<br>
    Skies, ground, bark and leaf photographs: <a href="https://polyhaven.com" target="_blank" rel="noopener" style="color:#ffb21f">Poly Haven</a>, public domain (CC0). Fonts: Barlow and Kanit, SIL Open Font Licence.<br>
    The bikes, riders, people, animals, vehicles, Big Buddha, signs, music and sounds are original, sculpted and made in code for this game.<br>
    Shop signs are original lookalikes, not real logos. Not affiliated with any business shown.<br><br>
    Enjoying it? <a href="https://buymeacoffee.com/brooklynkrm" target="_blank" rel="noopener" style="color:#ffd400">Buy me a coffee ☕</a></div>`);
}
const LIGHT_NAMES: Record<TimeOfDay, string> = { golden: 'Golden hour', day: 'Midday sun', sunset: 'Sunset' }; let swap = 0;
/** The light and the detail level are baked in as the world is built, so a change quietly loads it again. */
function rebuild() { clearTimeout(swap); if (settings.time === loadedTime && settings.quality === loadedQuality) return; swap = window.setTimeout(() => { if (phase !== 'menu') return; load.classList.remove('done'); progress(0); setTimeout(() => location.reload(), 500); }, 900); }
function cycleTime(d: number) { const l = Object.keys(LIGHT_NAMES) as TimeOfDay[]; settings.time = l[(l.indexOf(settings.time) + d + l.length) % l.length]; saveSettings(); rebuild(); }
function cycleKit(d: number) { settings.kit = (settings.kit + d + KITS.length) % KITS.length; saveSettings(); dress(); kitShow = 6; }
let kitShow = 0;
function cycleMusic(d: number) {
  // Off -> track 0 -> track 1 -> Off
  const states = [-1, 0, 1];
  const cur = settings.music ? settings.track : -1;
  const next = states[(states.indexOf(cur) + d + states.length) % states.length];
  settings.music = next >= 0; if (next >= 0) settings.track = next;
  saveSettings(); startAudio();
  if (audio) { audio.music.setVolume(settings.music ? 0.55 : 0); if (settings.music && audio.music.index !== settings.track) audio.music.play(settings.track); }
}
function toggleQuality() { settings.quality = settings.quality === 'high' ? 'low' : 'high'; saveSettings(); applyQuality(); if (phase === 'menu') rebuild(); }
function controlsScreen() {
  overlay.show('Controls', '', [{ label: 'Back', ok: () => titleMenu() }], `<div class="ov-keys">
    <b>A D / ← →</b><i>left stick</i><span>Steer</span><b>W / ↑</b><i>RT or Ⓐ</i><span>Ride: pedals, then tucks when fast</span><b>S / ↓</b><i>LT or Ⓑ</i><span>Brake</span>
    <b>Brake + steer</b><i></i><span>Slide the back wheel. Let go to get boost</span><b>Shift / E</b><i>bumpers or Ⓨ</i><span>Boost</span><b>Space</b><i>Ⓧ</i><span>Jump, or barge a rider beside you</span>
    <b>Space in the air</b><i>Ⓧ</i><span>Superman. Add a direction for a tabletop, brake for a backflip</span><b>R / Esc</b><i>Back / Start</i><span>Restart / pause</span><b>N / M</b><i></i><span>Next track / music on and off</span>
    <h4>Good to know</h4><span style="grid-column:1/-1">Coconuts, slides, tricks and close shaves fill the boost ring. Chain them for a bigger multiplier. Look for the wooden SHORTCUT signs and the ramps. Thailand drives on the left, so mind the traffic coming up.</span></div>`);
}
function pauseMenu() {
  phase = 'paused';
  overlay.show('PAUSED', fmtTime(raceTime), [
    { label: 'Carry on', ok: () => { overlay.hide(); phase = 'race'; } },
    { label: 'Restart', ok: () => newRace() },
    { label: 'Music', value: () => (settings.music ? TRACKS[settings.track] : 'Off'), left: () => cycleMusic(-1), right: () => cycleMusic(1) },
    { label: 'Graphics', value: () => (settings.quality === 'high' ? 'High detail' : 'Low detail (smoother)'), left: () => toggleQuality(), right: () => toggleQuality() },
    { label: 'Quit to title', ok: () => titleMenu() },
  ]);
}
// a full ride from the start line (not a ?s= test start), timed by the game: allowed on the online board
const boardMode = (): BoardMode => (settings.rivals ? 'race' : 'solo');
const BOARD_ERR: Record<string, string> = { name: 'That name is not allowed. Try another.', busy: 'Too many times sent. Wait a moment.', time: 'This time could not be checked.', splits: 'This ride could not be checked.' };

function resultsScreen() {
  hud.setVisible(false);
  const best = getBest();
  const isBest = !best || raceTime < best;
  if (isBest) localStorage.setItem(bestKey(), String(raceTime));
  const rows = () => riders.map((r) => ({ name: r === player ? esc(getName() || 'You') : r.name, time: r.finished ?? null, me: r === player, dnfS: route.length - r.bike.s }))
    .sort((a, b) => (a.time ?? 1e9 + (a.dnfS ?? 0)) - (b.time ?? 1e9 + (b.dnfS ?? 0)));
  const place = rows().findIndex((r) => r.me) + 1;
  const title = settings.rivals ? (place === 1 ? 'YOU WIN!' : `${ordinal(place)} PLACE`) : 'FINISH!';
  const bestNuts = Number(localStorage.getItem('bbd-coconuts') ?? 0);
  if (coconuts.collected > bestNuts) localStorage.setItem('bbd-coconuts', String(coconuts.collected));
  const _nuts = `🥥 ${coconuts.collected} / ${coconuts.total} coconuts${coconuts.collected > bestNuts && bestNuts > 0 ? ' · most ever!' : bestNuts ? ` · best ${Math.max(bestNuts, coconuts.collected)}` : ''}`;
  const bestStyle = Number(localStorage.getItem('bbd-style') ?? 0), styleBest = style.score > bestStyle; if (styleBest) localStorage.setItem('bbd-style', String(style.score));
  const run = { time: player.finished ?? raceTime, nuts: coconuts.collected, splits: [...splits], mode: boardMode(), posted: false };
  void _nuts; let line = '';
  const show = () => {
    const items = [{ label: 'Ride again', ok: () => newRace() }];
    if (canPostRun() && !run.posted) items.push({ label: getName() ? 'Post my time' : 'Put me on the leaderboard', ok: () => (getName() ? post() : nameScreen(() => { show(); if (getName()) post(); })) });
    if (leaderboardOn()) items.push({ label: 'Leaderboard', ok: () => leaderboardScreen(run.mode, () => show()) });
    items.push({ label: 'Title', ok: () => titleMenu() });
    overlay.show(title, `${fmtTime(raceTime)}${isBest ? ' · new personal best!' : ''} · Chalong`, items, `<div class="ov-stats"><span><b>${style.score.toLocaleString('en-GB')}</b>style${styleBest ? ' · best yet!' : ` · best ${bestStyle.toLocaleString('en-GB')}`}</span><span><b>🥥 ${coconuts.collected}</b>of ${coconuts.total}${coconuts.collected > bestNuts && bestNuts > 0 ? ' · most ever!' : ''}</span></div>` + resultsTable(rows(), isBest ? raceTime : best) + (line ? `<div class="ov-best" id="lb-line">${line}</div>` : ''));
  };
  const canPostRun = () => leaderboardOn() && run.splits.length === 11 && !params.has('s') && !params.has('shot') && !fly.enabled;
  const post = () => {
    line = '🌍 Sending your time…'; show();
    submitScore({ name: getName(), mode: run.mode, timeMs: run.time * 1000, coconuts: run.nuts, splits: run.splits, version: Number(__RELEASE__) || 0 })
      .then((r) => {
        if (r.ok) { run.posted = true; line = `🌍 You're <b>#${r.rank}</b> of ${r.players} on the ${run.mode === 'race' ? 'race' : 'time trial'} leaderboard`; }
        else { line = `🌍 ${BOARD_ERR[r.error] ?? 'The leaderboard said no.'}`; if (r.error === 'name') setName(''); }
      })
      .catch(() => { line = '🌍 Could not reach the leaderboard. Check your signal and try again.'; })
      .finally(() => { if (overlay.open && overlay.title === title) show(); });
  };
  show();
  if (canPostRun() && getName()) post();
}

/** Nickname for the online leaderboard. */
function nameScreen(after: () => void, draft = getName(), err = '') {
  overlay.show('YOUR NAME', 'For the online leaderboard. Use a nickname, not your real name.', [
    { label: 'Save', ok: () => save() },
    { label: 'Cancel', ok: () => after() },
  ], `<input id="nick" class="ov-input" maxlength="14" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="e.g. Speedy Fon" value="${esc(draft)}">
     <div class="ov-err">${esc(err)}</div>`);
  const inp = document.getElementById('nick') as HTMLInputElement;
  inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length);
  inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } };
  function save() {
    const v = cleanName(inp.value);
    if (!nameOk(v)) { nameScreen(after, v, '2 to 14 letters or numbers (spaces, - _ . are fine too)'); return; }
    setName(v); dress(); after();
  }
}

/** Top ten for a mode, fetched live. */
function leaderboardScreen(mode: BoardMode, back: () => void) {
  const label = mode === 'race' ? 'Race against 5 rivals' : 'Time trial (no rivals)';
  overlay.show('LEADERBOARD', 'Fastest riders worldwide · each rider once, by their best time', [
    { label: 'Mode', value: () => label, left: () => leaderboardScreen(mode === 'race' ? 'solo' : 'race', back), right: () => leaderboardScreen(mode === 'race' ? 'solo' : 'race', back) },
    { label: 'Your name', value: () => getName() || 'not set', ok: () => nameScreen(() => leaderboardScreen(mode, back)) },
    { label: 'Back', ok: () => back() },
  ], '<div class="ov-best">Loading…</div>');
  const screen = overlay.screen;
  fetchBoard(mode).then((rows: BoardRow[]) => {
    if (overlay.screen !== screen) return;
    if (!rows.length) { overlay.setExtra('<div class="ov-best">No times yet. Be the first!</div>'); return; }
    let prev = 0;
    const tr = rows.map((r) => {
      const gap = r.rank > prev + 1 && prev > 0 ? '<tr><td colspan="4">…</td></tr>' : ''; prev = r.rank;
      return `${gap}<tr class="${r.is_me ? 'me' : ''}"><td>${r.rank}</td><td>${esc(r.name)}</td><td>${fmtTime(r.time_ms / 1000)}</td><td>🥥 ${r.coconuts}</td></tr>`;
    }).join('');
    overlay.setExtra(`<table class="ov-table ov-board">${tr}</table><div class="ov-credit">${rows[0].players} rider${rows[0].players === 1 ? '' : 's'} so far</div>`);
  }).catch(() => { if (overlay.screen === screen) overlay.setExtra('<div class="ov-best">Could not reach the leaderboard. Check your signal.</div>'); });
}
const ordinal = (n: number) => `${n}${n === 1 ? 'ST' : n === 2 ? 'ND' : n === 3 ? 'RD' : 'TH'}`;

// ---- shot / view / fly modes skip the menu
const freeze = params.has('shot');
const view = params.get('view');
let viewCam: { from: THREE.Vector3; to: THREE.Vector3 } | null = null;
if (view) {
  const pl = world.landmarks.find((l, i) => l.kind === view || String(i) === view || l.name === view);
  if (pl) viewCam = pl.camera;
}
// ?cam=x,y,z,tx,ty,tz or ?cam=s,side,back,up (relative to the route at s) for comparison shots
const camP = params.get('cam')?.split(',').map(Number);
if (camP?.length === 6) viewCam = { from: new THREE.Vector3(camP[0], camP[1], camP[2]), to: new THREE.Vector3(camP[3], camP[4], camP[5]) };
else if (camP?.length === 4) {
  const [cs, side, back, up] = camP, p0 = route.pointAt(cs - back), r = route.rightAt(cs), p1 = route.pointAt(cs).addScaledVector(r, side * 12);
  viewCam = { from: p0.clone().addScaledVector(r, -side * 2).setY(p0.y + up), to: p1.setY(p1.y + 3) };
}
if (camP) hud.setVisible(false);
Object.assign(window, { __landmarks: world.landmarks.map((l, i) => ({ i, kind: l.kind, name: l.name, s: Math.round(l.s) })), __places: world.places.map((p) => ({ cat: p.cat, name: p.name, s: Math.round(p.s), x: +p.pos.x.toFixed(1), y: +p.pos.y.toFixed(1), z: +p.pos.z.toFixed(1) })) });
if (params.has('s') || params.has('shot') || fly.enabled) newRace(); else titleMenu();
if (view || camP) hud.setVisible(false);
if (params.has('menu')) titleMenu();
if (fly.enabled) {
  const p = route.pointAt(startS), t = route.tangentAt(startS);
  camera.position.set(p.x - t.x * 40, p.y + 25, p.z - t.z * 40);
  fly.lookAt(route.pointAt(startS + 80));
}

const dbg = params.has('debug') ? Object.assign(document.createElement('div'), { className: 'dbg' }) : null;
if (dbg) document.body.appendChild(dbg);
const FIXED = 1 / 120;
const near = (r: Rider) => riders.some((o) => o !== r && o.bike.pos.distanceTo(r.bike.pos) < 2.3);
const NONE: Controls = { steer: 0, pedal: 0, brake: 0, tuck: false, bump: false, pause: false, restart: false, confirm: false };
let acc = 0, last = performance.now(), menuT = 0;

let hitFx = 0, sharpT = 0, sharpN = 0;
/** Turn what the bike just did into points, sound and dust. */
function bikeEvents() {
  for (const r of riders) { const b = r.bike, me = r === player && phase === 'race' && r.finished === undefined;
    for (const e of b.events) {
      if (e.kind === 'land') { if (e.air > 0.25) { fx.burst(b.pos, Math.min(12, 3 + Math.round(e.impact)), b.offRoad > 0.2); if (r === player) chase.land(e.impact); } if (me && !e.hop && e.air > 0.7) style.add(e.air > 1.4 ? 'HUGE AIR' : 'BIG AIR', Math.round(e.air * 180)); }
      if (!me) continue;
      if (e.kind === 'trick') { const t = TRICKS[e.trick]; style.add(t.name, t.pts); audio?.sfx.trick(style.mult); fx.sparkle(new THREE.Vector3(b.pos.x, b.pos.y + 1, b.pos.z), [3, 1.6, 0.4], 16); }
      else if (e.kind === 'drift') { style.add(e.time > 1.6 ? 'MASSIVE SLIDE' : 'SLIDE', Math.round(e.time * 160)); audio?.sfx.trick(1); }
      else if (e.kind === 'hop') audio?.sfx.hop();
    } b.events.length = 0; }
}

function stepRace(dt: number, c: Controls) {
  acc += dt;
  while (acc >= FIXED) {
    const controls = riders.map((r) => {
      if (r === player) {
        if (phase === 'countdown') return { ...c, pedal: 0, steer: 0, bump: false };
        if (r.finished !== undefined) return { ...NONE, brake: 0.6 };
        // riding forward pedals while slow and tucks by itself once fast, so nobody has to hold two keys
        if (c.bump && !player.ai && r.bike.onGround && !near(r)) c = { ...c, hop: true, bump: false };
        if (c.pedal > 0.5 && c.brake === 0 && r.bike.speed > 8.5) return { ...c, tuck: true };
        return c;
      }
      if (phase === 'countdown') return NONE;
      if (r.finished !== undefined) return { ...NONE, brake: 0.5 };
      return aiControls(r, route, world.shortcuts, r.bike.s - player.bike.s, (b, line) => traffic.avoid(b, line));
    });
    riders.forEach((r, i) => {
      r.tuck = controls[i].tuck;
      r.bike.step(FIXED, controls[i], r.ground);
      const hit = Math.max(obstacles.resolve(r.bike), traffic.resolve(r.bike));
      if (hit > 9 && r.bike.crashed <= 0) { r.bike.crashed = 1.6; if (r === player) { audio?.sfx.crash(); chase.shake = 0.35; hitFx = 1; style.drop(); fx.burst(r.bike.pos, 14, true, 1.6); fx.chips(r.bike.pos, r.bike.vel, 10, [0.15, 0.08, 0.04]); } }
      else if (hit > 3 && r === player) audio?.sfx.thump(hit / 12);
    });
    riderContacts(riders, controls, FIXED, (a, b) => { if (a === player || b === player) audio?.sfx.thump(0.6); });
    for (const r of riders) {
      if (r === player && phase === 'race' && r.finished === undefined) while (splits.length < 11 && r.bike.s >= (splits.length + 1) * 500) splits.push(raceTime * 1000);
      if (r.finished === undefined && phase === 'race' && r.bike.s >= route.length - 3) r.finished = raceTime;
      const pr = route.project(r.bike.pos, r.bike.s);
      if ((pr.dist > 70 && !r.ground.inCut()) || Number.isNaN(r.bike.pos.y)) placeAt(r, pr.s);
    }
    acc -= FIXED;
  }
}

// ---- behind the title menu: slow film shots of the real course, and the rider when you are choosing one
let shotN = 0, shotT = 0;
function menuCamera(dt: number) {
  shotT += dt; menuT += dt; kitShow -= dt; const LEN = 9; if (shotT > LEN) { shotT = 0; shotN++; } const u = shotT / LEN;
  post.fade = kitShow > 0 ? 0 : Math.max(0, 1 - shotT * 1.6, (shotT - LEN + 0.5) * 2) * (menuT < 1 ? 0 : 1); let fov = 50;
  if (kitShow > 0) { const s = 40, p = route.pointAt(s), t = route.tangentAt(s), y = groundHeight(data, p.x, p.z), a = Math.atan2(t.x, t.z) + 0.9 + Math.sin(menuT * 0.5) * 0.5; placeAt(player, s); player.bike.pos.y += 0.11; updateModel(player, dt); player.model.root.visible = true; const rx = Math.cos(a), rz = -Math.sin(a); camera.position.set(p.x + Math.sin(a) * 3.6, y + 1.35, p.z + Math.cos(a) * 3.6); camera.lookAt(p.x + rx * -0.95, y + 0.95, p.z + rz * -0.95); fov = 44; }
  else if (shotN % 4 === 0) { const a = bbYaw - 0.5 + u * 0.55, d = 84 - u * 14; camera.position.set(bb!.x + Math.sin(a) * d, BUDDHA_PLATFORM + 15 + u * 13, bb!.z + Math.cos(a) * d); camera.lookAt(bb!.x + Math.cos(a) * -17, BUDDHA_PLATFORM + 27, bb!.z - Math.sin(a) * -17); }
  else { const s0 = [0, 1180, 4720, 3250][shotN % 4], s = s0 + u * 46, p = route.pointAt(s), l = route.pointAt(s + 32), h = [0, 1.5, 3.2, 5.5][shotN % 4]; camera.position.set(p.x, groundHeight(data, p.x, p.z) + h, p.z); camera.lookAt(l.x, groundHeight(data, l.x, l.z) + h * 0.8 + 1, l.z); fov = 56; }
  camera.fov = fov; camera.updateProjectionMatrix();
}
/** Quietly trade sharpness for smoothness when a device cannot keep up, and give it back when it can. */
function adapt(dt: number) {
  if (freeze || phase === 'menu' || dt > 0.09) return; sharpT += dt; sharpN++; if (sharpT < 1.6) return; const ms = (sharpT / sharpN) * 1000; sharpT = sharpN = 0;
  const want = ms > 23 ? Math.max(0.5, sharp - (ms > 34 ? 0.16 : 0.08)) : ms < 17.4 && sharp < 1 && Math.random() < 0.3 ? Math.min(1, sharp + 0.05) : sharp; if (want !== sharp) { sharp = want; applyQuality(); }
}

function frame(now: number) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  const c = readControls();
  const nav = readNav();
  if (dbg) dbg.textContent = `steer ${c.steer.toFixed(2)} pedal ${c.pedal} brake ${c.brake}\ntouch ${JSON.stringify(touch)}\npads ${JSON.stringify(debugPads())}`;
  clock += dt;

  if (phase === 'menu' || phase === 'paused' || (phase === 'finished' && overlay.open)) {
    overlay.nav(nav);
    if (phase === 'paused' && c.pause) { overlay.hide(); phase = 'race'; }
  } else {
    if (c.restart) newRace();
    if (c.pause && phase === 'race') pauseMenu();
  }

  if (phase === 'intro') {
    introT += dt; if (introT >= INTRO) endIntro();
    else { const k = introT < 3.4 ? 0 : 1; cine.innerHTML = k ? 'Down to<br>Chalong<small>5.8 km · 360 m drop · สู่ ฉลอง</small>' : 'Big Buddha<small>Phuket, Thailand · พระใหญ่เมืองภูเก็ต</small>'; cine.style.opacity = (introT > 0.5 && introT < 3.1) || (introT > 3.7 && introT < 6.6) ? '1' : '0'; }
  }
  if (phase === 'countdown') {
    const n = 3 - Math.floor(clock);
    hud.show(n > 0 ? String(n) : 'GO!', n > 0 ? 'Big Buddha → Chalong' : '');
    if (n !== lastBeep) { lastBeep = n; audio?.sfx.beep(n <= 0); }
    if (clock >= 3) { phase = 'race'; clock = 0; }
  } else if (phase === 'race') {
    if (raceTime < 0.05 && !params.has('s')) audio?.sfx.beep(true);
    if (clock > 0.8 && clock < 1) hud.show('');
    for (const p of PLACES) if (!told.has(p.en) && player.bike.s > p.s && player.bike.s < p.s + 60) { told.add(p.en); hud.name(p.en, p.th); }
    raceTime += dt;
  }

  const riding = !freeze && !fly.enabled && (phase === 'countdown' || phase === 'race' || phase === 'finished');
  if (riding) stepRace(dt, c);
  if (riding && phase !== 'countdown') traffic.update(dt, player.bike.s, riders.map((r) => r.bike), player.bike);
  crowd.update(freeze ? 0 : dt, phase === 'menu' || fly.enabled ? camera.position : player.bike.pos, riders.map((r) => r.bike));
  const got = coconuts.update(freeze ? 0 : dt, phase === 'race' && player.finished === undefined ? player.bike : null);
  if (got) { audio?.sfx.coconut(coconuts.collected); hud.bumpCoconuts(); player.bike.boost = Math.min(1, player.bike.boost + 0.035 * got); fx.sparkle(new THREE.Vector3(player.bike.pos.x, player.bike.pos.y + 1, player.bike.pos.z), [0.5, 1.5, 0.25], 6); }
  if (phase === 'race' && player.finished !== undefined) {
    phase = 'finished'; clock = 0; hud.show('FINISH!', fmtTime(player.finished));
    setTimeout(() => { if (phase === 'finished') { hud.show(''); resultsScreen(); } }, 2200);
  }
  if (player.bike.cleanLanding > 0) { if (phase === 'race') hud.toast('Clean landing: free speed'); player.bike.cleanLanding = 0; }
  if (riding) { bikeEvents(); if (phase === 'race') style.update(dt); for (const r of riders) fx.ride(r.bike, dt, r === player || r.bike.pos.distanceTo(camera.position) < 45); fx.skid(player.bike); }
  fx.update(freeze ? 0 : dt);

  if (audio) {
    const b = player.bike;
    const racing = phase !== 'menu';
    audio.sfx.update(dt, racing ? b.speed : 0, b.onGround, b.offRoad, c.pedal > 0, racing ? THREE.MathUtils.clamp((4500 - b.s) / 600, 0.15, 1) : 1, racing && phase !== 'paused' ? b.drift : 0, racing ? b.boosting : 0);
    if (b.lastLanding > 4) { audio.sfx.thump(b.lastLanding / 12); b.lastLanding = 0; }
  }
  if (phase !== 'paused') for (const r of riders) updateModel(r, Math.max(dt, 1 / 240), HIGH ? camera.position : r === player ? undefined : player.bike.pos.clone().setY(1e4));

  if (viewCam) { camera.position.copy(viewCam.from); camera.lookAt(viewCam.to); camera.fov = 60; camera.updateProjectionMatrix(); }
  else if (phase === 'menu' && bb) menuCamera(dt);
  else if (phase === 'intro' && introCam) {
    const u = THREE.MathUtils.smootherstep(introT / INTRO, 0, 1); camera.position.copy(introCam.p.getPoint(u)); const g = groundHeight(data, camera.position.x, camera.position.z) + 1.2; if (camera.position.y < g) camera.position.y = g; camera.lookAt(introCam.l.getPoint(u)); camera.fov = 48 + u * 12; camera.updateProjectionMatrix();
  } else if (fly.enabled) fly.update(dt);
  else chase.update(dt, player.bike, (x, z) => groundHeight(data, x, z));
  hitFx *= Math.exp(-dt * 4); if (phase !== 'menu') post.fade = 0; post.hit = hitFx + player.bike.boosting * 0.1 * Number(phase === 'race'); post.speed = phase === 'race' || phase === 'finished' ? THREE.MathUtils.clamp((player.bike.speed - 13) / 20, 0, 0.8) + player.bike.boosting * 0.22 : 0; adapt(dt);
  world.update(dt, camera, fly.enabled || phase === 'menu' ? camera.position : player.bike.pos);

  showTouchPad(phase === 'countdown' || phase === 'race' || (phase === 'finished' && !overlay.open));
  if (phase !== 'menu') {
    const order = [...riders].sort((a, b) => (a.finished ?? 1e9) - (b.finished ?? 1e9) || b.bike.s - a.bike.s);
    const place = order.indexOf(player) + 1;
    const hex = (n: number) => `#${n.toString(16).padStart(6, '0')}`;
    hud.update({
      speed: player.bike.speed, time: raceTime, s: player.bike.s, nuts: coconuts.collected, boost: player.bike.boost, boosting: player.bike.boosting, score: style.score, mult: style.mult, heat: style.heat,
      dots: [...rivals.filter(() => settings.rivals).map((r) => ({ x: r.bike.pos.x, z: r.bike.pos.z, me: false })), { x: player.bike.pos.x, z: player.bike.pos.z, me: true }],
      place: settings.rivals ? place : undefined, of: riders.length, rows: settings.rivals ? order.map((r) => ({ name: r === player ? esc(getName() || 'You') : r.name, gap: player.bike.s - r.bike.s, me: r === player, col: hex(r.model.colours.jersey) })) : [],
    });
  }
  renderer.info.reset(); post.render(scene, camera, now / 1000);
  requestAnimationFrame(frame);
}
renderer.compile(scene, camera); progress(1); requestAnimationFrame((t) => { last = t; frame(t); setTimeout(() => load.classList.add('done'), 120); });

// test hooks for headless checks
Object.assign(window, { __scene: scene, __renderInfo: () => post.info });
Object.assign(window, {
  __state: { ready: true, length: route.length, shortcuts: world.shortcuts.map((c) => [Math.round(c.a), Math.round(c.b)]), kickers: world.kickers.length },
  __game: {
    player: player.bike, style, route, scene, riders, traffic, coconuts, crowd, kickers: world.kickers, ground: player.ground, buildings: world.buildings,
    phase: () => phase,
    step: (sec: number, ctl: Partial<Controls> = {}) => {
      const base = { ...NONE, ...ctl };
      for (let t = 0; t < sec; t += FIXED) player.bike.step(FIXED, base, player.ground);
      const b = player.bike;
      return { s: b.s, speed: b.speed, y: b.pos.y, air: !b.onGround };
    },
    /** Ride the whole course on autopilot (optionally against rivals), in simulated time. */
    autoride: (maxSec = 900, withRivals = false, cuts = false) => {
      settings.rivals = withRivals; newRace(); if (phase === 'intro') endIntro(); phase = 'race';
      let hits = 0; traffic.impacts = 0;
      let t = 0, vmax = 0, airs = 0, airMax = 0, off = 0, crashes = 0, wasAir = false, wasCrash = false;
      const style = { skill: 1, aggression: cuts ? 0.9 : 0.0, lineOffset: 0, cornerSpeed: 9 };
      player.ai = style;
      while (t < maxSec && riders.some((r) => r.finished === undefined)) {
        raceTime = t; player.bike.arcade = false;
        const ctl = cuts ? aiControls(player, route, world.shortcuts, 0, (b, l) => traffic.avoid(b, l)) : drive(player.bike, route, style, traffic.avoid(player.bike, 0));
        // reuse the race step but with the autopilot as the player's controls
        acc = FIXED; stepRace(0, ctl);
        // traffic and coconuts run too, so the test covers them
        traffic.update(FIXED, player.bike.s, riders.map((r) => r.bike), player.bike);
        coconuts.update(FIXED, player.finished === undefined ? player.bike : null);
        const b = player.bike;
        for (const v of traffic.list) if (v.obj.position.distanceTo(b.pos) < 2.2) hits++;
        if (player.finished === undefined) {
          vmax = Math.max(vmax, b.speed);
          if (!b.onGround && !wasAir) airs++;
          if (!b.onGround) airMax = Math.max(airMax, b.airTime);
          if (b.crashed > 0 && !wasCrash) crashes++;
          wasAir = !b.onGround; wasCrash = b.crashed > 0;
          if (b.offRoad > 0.5) off += FIXED;
        }
        t += FIXED;
        if (player.finished !== undefined && !withRivals) break;
      }
      player.ai = undefined;
      return {
        time: player.finished ?? t, finished: player.finished !== undefined, coconuts: `${coconuts.collected}/${coconuts.total}`, trafficContactFrames: hits, trafficImpacts: traffic.impacts, vmaxKmh: vmax * 3.6, airs, airMax, offRoadSec: off, crashes,
        field: riders.map((r) => ({ name: r.name, time: r.finished ?? null, s: Math.round(r.bike.s) })),
      };
    },
  },
});

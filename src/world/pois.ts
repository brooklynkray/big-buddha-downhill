// Real roadside places from OpenStreetMap (cafes, food shops, bars, art shops, pharmacies, viewpoints, the zipline...),
// drawn at their mapped spot by category. A place mapped inside a building gives that building a matching sign;
// the rest get a small stall, shop or platform of their own. Signs are plain lettering: real independent names
// where OSM has one, never logos, and chains (convenience stores) stay generic.
import * as THREE from 'three';
import type { Building, Poi } from '../core/data';
import type { Route } from '../core/route';
import { billboard, sala } from './landmarks';
import { sign, metalRoof, thatch, wall } from './textures';

export type SignSpec = [string, string, string, string?];
const lam = (p: THREE.MeshLambertMaterialParameters) => new THREE.MeshLambertMaterial(p);

const latin = (n: string | null) => !!n && /^[\x20-\x7e’']+$/.test(n);

/** Sign lettering for a place: [main text, background, text colour, sub line]. */
export function poiSign(p: Poi): SignSpec | null {
  const nm = p.name && p.name.length <= 26 ? p.name.toUpperCase().replace('’', "'") : null;
  const cu = p.cuisine ?? '';
  switch (p.cat) {
    case 'food':
      if (/noodle/.test(cu) || /soup|rice soup/i.test(p.name ?? '')) return [nm ?? 'ก๋วยเตี๋ยว', '#d62d20', '#fff', nm ? 'โจ๊ก · ก๋วยเตี๋ยว' : 'NOODLE SOUP'];
      return [nm ?? 'ร้านอาหาร', '#c8102e', '#fff', nm ? 'อาหารไทย · THAI FOOD' : 'THAI FOOD'];
    case 'cafe': return [nm && latin(p.name) ? nm : 'ร้านกาแฟ', '#4a2c1a', '#f5deb3', 'กาแฟสด · COFFEE'];
    case 'bar': return /marley/i.test(p.name ?? '') ? ['REGGAE BAR', '#1b1b1b', '#ffd400', 'COLD BEER · LIVE MUSIC'] : [nm ?? 'BAR', '#1b1b1b', '#ff4d8d', 'COLD BEER'];
    case 'mart': return ['MINI MART', '#1f6fbf', '#fff', 'มินิมาร์ท · 24 ชม.'];
    case 'pharmacy': return ['ร้านขายยา', '#0a8a4a', '#fff', '✚ PHARMACY'];
    case 'art': return [nm && latin(p.name) ? nm : 'ART GALLERY', '#f3efe6', '#7a1f1f', 'ภาพวาด · THAI ART'];
    case 'laundry': return ['LAUNDRY', '#2a9fd6', '#fff', 'ซักรีด · WASH & DRY'];
    case 'beauty': return ['ร้านเสริมสวย', '#d0508f', '#fff', 'BEAUTY · HAIR'];
    case 'clothes': return ['TAILOR · CLOTHES', '#3b3b6d', '#fff', 'ร้านเสื้อผ้า'];
    case 'tattoo': return [nm ?? 'TATTOO', '#111', '#e33', 'สัก · TATTOO'];
    case 'pet': return ['PET SHOP', '#f2a71b', '#111', 'ร้านสัตว์เลี้ยง'];
    case 'motorbike': return [nm ? `${nm} MOTOR` : 'ซ่อมรถ', '#1f4fa0', '#fff', 'ซ่อมรถ · MOTORBIKE REPAIR'];
    case 'hardware': return ['วัสดุก่อสร้าง', '#0b5394', '#fff', 'HARDWARE'];
    case 'exchange': return ['EXCHANGE', '#0d3b66', '#ffd400', 'แลกเงิน · MONEY'];
    case 'tours': return ['ATV TOURS', '#ff6f00', '#111', 'ขับ ATV · BUGGY'];
    case 'rooms': return [nm ?? 'ROOMS', '#ffffff', '#0b5394', 'ห้องพัก · ROOMS FOR RENT'];
    case 'ticket': return ['TICKETS', '#7a1f1f', '#fff', 'จำหน่ายตั๋ว'];
    case 'shop': return [nm ?? 'ร้านค้า', '#555', '#fff', 'SHOP'];
    default: return null;
  }
}

/** OSM building tags give a sign too, when no place is mapped inside. */
export function buildingSign(b: Building): SignSpec | null {
  const cat = b.amenity === 'pharmacy' ? 'pharmacy' : b.shop === 'convenience' || b.shop === 'supermarket' ? 'mart' : b.shop === 'laundry' ? 'laundry'
    : b.shop === 'hairdresser' ? 'beauty' : b.shop === 'pet' ? 'pet' : b.shop === 'tattoo' ? 'tattoo' : b.shop === 'art' || b.shop === 'antiques' ? 'art'
    : b.amenity === 'fast_food' || b.amenity === 'restaurant' ? 'food' : b.amenity === 'cafe' ? 'cafe'
    : b.type === 'apartments' || b.type === 'guest_house' ? 'rooms' : null;
  return cat ? poiSign({ cat, name: b.name, osm: '', cuisine: null, x: 0, z: 0, s: 0, offset: 0, side: 0 }) : null;
}

function inside(poly: [number, number][], x: number, z: number) {
  let c = false;
  for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
    const [xa, za] = poly[a], [xb, zb] = poly[b];
    if ((za > z) !== (zb > z) && x < ((xb - xa) * (z - za)) / (zb - za) + xa) c = !c;
  }
  return c;
}

/** Which building each place is mapped in (or right against): building index -> sign. */
export function poiBuildingSigns(pois: Poi[], buildings: Building[]) {
  const signs = new Map<number, SignSpec>();
  const attached = new Set<string>();
  buildings.forEach((b, i) => {
    const own = buildingSign(b);
    if (own) signs.set(i, own);
  });
  for (const p of pois) {
    if (p.osm.startsWith('way/')) { // the place is itself a mapped building
      const i = buildings.findIndex((b) => Math.abs(b.poly.reduce((a, q) => a + q[0], 0) / b.poly.length - p.x) < 1.5 && Math.abs(b.poly.reduce((a, q) => a + q[1], 0) / b.poly.length - p.z) < 1.5);
      if (i >= 0) { const sg = poiSign(p); if (sg) signs.set(i, sg); attached.add(p.osm); continue; }
    }
    const i = buildings.findIndex((b) => inside(b.poly, p.x, p.z));
    if (i >= 0) { const sg = poiSign(p); if (sg) signs.set(i, sg); attached.add(p.osm); }
  }
  return { signs, attached };
}

export interface PoiBuild { group: THREE.Group; footprints: [number, number][][]; placed: { cat: string; name: string; s: number; pos: THREE.Vector3 }[] }

export function buildPois(pois: Poi[], attached: Set<string>, route: Route, H: (x: number, z: number) => number, buildings: Building[]): PoiBuild {
  const group = new THREE.Group();
  const footprints: [number, number][][] = [];
  const placed: PoiBuild['placed'] = [];
  const half = route.width / 2;
  const thatchM = lam({ map: thatch() });
  const wood = lam({ color: 0x6b4a2e });
  const used: THREE.Vector3[] = [];
  const nearBuilding = (x: number, z: number, r: number) => buildings.some((b) => b.poly.some(([px, pz]) => Math.hypot(px - x, pz - z) < r) || inside(b.poly, x, z));

  for (const p of pois) {
    if (attached.has(p.osm) || p.s < 180) continue;           // the start area is drawn by hand in landmarks.ts
    if (p.cat === 'artwork' && /^arch$/i.test(p.name ?? '')) continue; // no description of what it looks like: not guessed
    const pr = route.project(new THREE.Vector3(p.x, 0, p.z));
    const side = Math.sign(pr.lateral) || 1;
    const s = pr.s, r = route.rightAt(s), c = route.pointAt(s);
    // at its mapped distance from the road, but never on the tarmac
    const off = Math.max(half + 4, Math.min(pr.dist, half + 16));
    const pos = c.clone().addScaledVector(r, side * off);
    if (used.some((u) => u.distanceTo(pos) < 7)) pos.addScaledVector(route.tangentAt(s), 8);
    if (p.cat !== 'viewpoint' && p.cat !== 'bus' && nearBuilding(pos.x, pos.z, 3)) continue;
    pos.y = H(pos.x, pos.z);
    used.push(pos.clone());
    const yaw = Math.atan2(-r.x * side, -r.z * side); // +z faces the road
    const g = new THREE.Group();
    let fw = 5, fd = 4;                                    // footprint half-size for collisions
    const sg = poiSign(p);

    switch (p.cat) {
      case 'viewpoint': {
        // timber deck with a rail on the downhill side and a brown sign, as at the Chalong Bay lookouts
        const deck = new THREE.Mesh(new THREE.BoxGeometry(7, 0.3, 4), wood); deck.position.y = 0.5; g.add(deck);
        for (let i = -3; i <= 3; i += 1.5) { const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.1, 0.12), wood); post.position.set(i, 1.2, -1.9); g.add(post); }
        const rail = new THREE.Mesh(new THREE.BoxGeometry(7, 0.1, 0.1), wood); rail.position.set(0, 1.7, -1.9); g.add(rail);
        const bench = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 0.5), wood); bench.position.set(-1.5, 1.05, 0); g.add(bench);
        const b = billboard('จุดชมวิว · VIEWPOINT', { bg: '#6b3a1f', fg: '#ffffff', sub: p.name ? p.name.toUpperCase() : 'CHALONG BAY' }, 3.6, 1.1, 1.2);
        b.position.set(3.2, 0, 2.2); g.add(b);
        fw = 3.5; fd = 2;
        break;
      }
      case 'zipline': {
        // launch tower with a cable running off downhill
        for (const [x, z] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 9, 0.3), wood); leg.position.set(x, 4.5, z); g.add(leg); }
        const top = new THREE.Mesh(new THREE.BoxGeometry(4, 0.3, 4), wood); top.position.y = 9; g.add(top);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.6, 4).rotateY(Math.PI / 4), thatchM); roof.position.y = 11.5; g.add(roof);
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 80, 4), lam({ color: 0x222222 }));
        cable.rotation.x = Math.PI / 2 - 0.12; cable.position.set(0, 4.5, -40); g.add(cable);
        const b = billboard('ZIPLINE · ซิปไลน์', { bg: '#2e7d32', fg: '#ffffff', sub: 'JUNGLE ADVENTURE' }, 3.8, 1.2, 1.4);
        b.position.set(3, 0, 3); g.add(b);
        fw = 2; fd = 2;
        break;
      }
      case 'artwork': {
        // a mural wall: bright painted flowers on a long render wall
        const cv = document.createElement('canvas'); cv.width = 512; cv.height = 192; const x = cv.getContext('2d')!;
        const grd = x.createLinearGradient(0, 0, 512, 0); grd.addColorStop(0, '#5ec2d8'); grd.addColorStop(1, '#f7d26a');
        x.fillStyle = grd; x.fillRect(0, 0, 512, 192);
        const cols = ['#e63946', '#ff8fab', '#ffd166', '#f4a261', '#ffffff', '#9b5de5'];
        for (let i = 0; i < 46; i++) {
          const fx = (i * 97) % 512, fy = 40 + ((i * 53) % 140), rr = 8 + (i % 4) * 5;
          x.fillStyle = '#2d6a4f'; x.fillRect(fx - 1, fy, 3, 192 - fy);
          x.fillStyle = cols[i % cols.length];
          for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(fx + Math.cos(k * 1.256) * rr * 0.6, fy + Math.sin(k * 1.256) * rr * 0.6, rr * 0.55, 0, 7); x.fill(); }
          x.fillStyle = '#ffd400'; x.beginPath(); x.arc(fx, fy, rr * 0.35, 0, 7); x.fill();
        }
        const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
        const m = new THREE.Mesh(new THREE.BoxGeometry(9, 3, 0.4), [wood, wood, wood, wood, lam({ map: tex }), lam({ color: 0xe8e2d4 })]);
        m.position.y = 1.5; g.add(m);
        fw = 4.5; fd = 0.4;
        break;
      }
      case 'shelter': case 'bus': {
        const sl = sala(4, 3, 2.6, lam({ map: metalRoof('#b8452f') })); g.add(sl);
        if (p.cat === 'bus') {
          const b = billboard('BUS STOP · ป้ายรถ', { bg: '#1f4fa0', fg: '#ffffff', sub: '↑ BIG BUDDHA · พระใหญ่' }, 2.6, 1, 1.6);
          b.position.set(2.8, 0, 1.6); g.add(b);
        }
        fw = 2; fd = 1.5;
        break;
      }
      case 'bar': {
        // open bamboo bar with a thatched roof; the reggae bar gets red, gold and green
        const reggae = /marley/i.test(p.name ?? '');
        const counter = new THREE.Mesh(new THREE.BoxGeometry(5, 1.1, 1), lam({ color: 0x9c7a4b })); counter.position.set(0, 0.55, 0.5); g.add(counter);
        if (reggae) [0xd62020, 0xffd400, 0x2e8b3a].forEach((cc, i) => { const st = new THREE.Mesh(new THREE.BoxGeometry(5.02, 0.2, 1.02), lam({ color: cc })); st.position.set(0, 0.35 + i * 0.25, 0.5); g.add(st); });
        const sl = sala(6, 5, 2.8, thatchM); g.add(sl);
        for (let i = 0; i < 4; i++) { const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.7, 6), wood); stool.position.set(-1.8 + i * 1.2, 0.35, 1.5); g.add(stool); }
        fw = 3; fd = 2.5;
        break;
      }
      default: {
        // a small open-fronted shop or food stall with a roller-door front, an awning and its sign
        const food = p.cat === 'food' || p.cat === 'cafe';
        const body = new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, 5), lam({ map: wall(['#f4e3c1', '#cfe2ec', '#f2c6b0', '#e6efa8', '#ffffff'][Math.abs(Math.round(p.x)) % 5], Math.round(p.s), false) }));
        body.position.set(0, 1.6, -0.5); g.add(body);
        const open = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.4), lam({ color: 0x2b2520 })); open.position.set(0, 1.25, 2.01); g.add(open);
        const awnCol = sg ? new THREE.Color(sg[1]).getHex() : 0x1f6fbf;
        const awning = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.12, 2.2), lam({ color: awnCol, side: THREE.DoubleSide })); awning.position.set(0, 2.75, 3); awning.rotation.x = 0.12; g.add(awning);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.2, 5.6), lam({ map: metalRoof('#9aa0a4') })); roof.position.set(0, 3.3, -0.5); roof.rotation.x = 0.06; g.add(roof);
        if (sg) {
          const face = lam({ map: sign(sg[0], { bg: sg[1], fg: sg[2], sub: sg[3], w: 512, h: 140 }) });
          const edge = lam({ color: 0x444444 });
          const board = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.2, 0.15), [edge, edge, edge, edge, face, edge]); board.position.set(0, 3.0, 2.15); g.add(board);
        }
        if (food) {
          for (let i = 0; i < 2; i++) {
            const t = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.72, 8), lam({ color: p.cat === 'cafe' ? 0xffffff : 0xd62d20 })); t.position.set(-1.6 + i * 3.2, 0.36, 4.6); g.add(t);
            for (const dx of [-0.6, 0.6]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.42, 6), lam({ color: 0x1f6fbf })); st.position.set(-1.6 + i * 3.2 + dx, 0.21, 4.6); g.add(st); }
          }
        }
        if (p.cat === 'art') for (let i = 0; i < 3; i++) {
          const easel = new THREE.Mesh(new THREE.BoxGeometry(1, 1.3, 0.06), lam({ color: [0xe76f51, 0x2a9d8f, 0xe9c46a][i] })); easel.position.set(-2 + i * 2, 1, 3.4); easel.rotation.x = -0.15; g.add(easel);
        }
        if (p.cat === 'pharmacy') { const cross = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.2), lam({ color: 0x19c25a, emissive: 0x0a5a2a })); cross.position.set(3.5, 2.6, 2.4); g.add(cross); }
        fw = 3.2; fd = 3;
      }
    }
    g.position.copy(pos); g.rotation.y = yaw;
    if (p.cat === 'artwork' || p.cat === 'viewpoint') {
      // on a slope, stand on the high side so nothing is buried
      const tx = Math.cos(yaw) * fw, tz = -Math.sin(yaw) * fw;
      g.position.y = Math.max(H(pos.x + tx, pos.z + tz), H(pos.x - tx, pos.z - tz), pos.y);
    }
    g.traverse((o) => { o.castShadow = true; });
    group.add(g);
    // collision footprint (rotated rectangle)
    const fx = Math.cos(yaw), fz = -Math.sin(yaw), zx = Math.sin(yaw), zz = Math.cos(yaw);
    footprints.push([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [pos.x + fx * a * fw + zx * b * fd, pos.z + fz * a * fw + zz * b * fd] as [number, number]));
    placed.push({ cat: p.cat, name: p.name ?? p.cat, s, pos: pos.clone() });
  }

  // brown tourist direction signs: front (to riders) says how far to Chalong, back says how far up to the Big Buddha
  for (const s of [950, 2450, 3950, 5520]) {
    if (s > route.length - 60) continue;
    const r = route.rightAt(s), p = route.pointAt(s).addScaledVector(r, half + 1.6);
    p.y = H(p.x, p.z);
    const down = ((route.length - s) / 1000).toFixed(1), up = (s / 1000).toFixed(1);
    const sgn = new THREE.Group();
    const front = lam({ map: sign(`CHALONG · ฉลอง  ${down} km`, { bg: '#6b3a1f', fg: '#ffffff', border: '#ffffff', w: 768, h: 160 }) });
    const back = lam({ map: sign(`BIG BUDDHA · พระใหญ่  ${up} km`, { bg: '#6b3a1f', fg: '#ffffff', border: '#ffffff', w: 768, h: 160 }) });
    const edge = lam({ color: 0x6b3a1f });
    const board = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.75, 0.08), [edge, edge, edge, edge, front, back]); board.position.y = 2.4; sgn.add(board);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 6), lam({ color: 0x8a8f93 })); post.position.set(1.4, 1.2, 0); sgn.add(post);
    const t = route.tangentAt(s);
    sgn.position.copy(p); sgn.rotation.y = Math.atan2(-t.x, -t.z);
    group.add(sgn);
  }
  return { group, footprints, placed };
}

// Stylised 3D characters for the ERM case (three.js primitives only).
// buildDoctor → young GP in a lab coat with a stethoscope giving a thumbs-up.
// buildPatient → bust of a man in a sweater (used for the avatar render).

const smooth = (THREE, g) => { g.computeVertexNormals(); return g; };

export function materials(THREE) {
  const M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .62, metalness: 0 }, o || {}));
  return {
    M,
    coat: M(0xE9ECF0, { roughness: .8 }),
    coatShade: M(0xD7DCE2, { roughness: .85 }),
    tee: M(0x8FC3EA, { roughness: .75 }),
    pants: M(0x4D6C9E, { roughness: .8 }),
    shoe: M(0xE9DBBE, { roughness: .7 }),
    sole: M(0xF6F3EC, { roughness: .6 }),
    skin: M(0xF2C6A0, { roughness: .72 }),
    blush: M(0xEFA48C, { roughness: .8, transparent: true, opacity: .55 }),
    hair: M(0x6B3F24, { roughness: .75 }),
    dark: M(0x2A1E19, { roughness: .4 }),
    white: M(0xFFFFFF, { roughness: .3 }),
    button: M(0xB9C0CA, { roughness: .4 }),
    tube: M(0x3A3F48, { roughness: .35 }),
    metal: M(0xC9CED6, { metalness: .85, roughness: .22 })
  };
}

function face(THREE, m, head, o) {
  const add = (g, mat, x, y, z) => { const k = new THREE.Mesh(g, mat); k.position.set(x, y, z); head.add(k); return k; };
  // skull — slightly long, rounded chin
  add(new THREE.SphereGeometry(.36, 40, 30), m.skin, 0, 0, 0).scale.set(.94, 1.14, .98);
  // ears
  [-1, 1].forEach(s => add(new THREE.SphereGeometry(.075, 16, 12), m.skin, s * .33, -.02, -.02).scale.set(.6, 1, .8));
  // eyes: dark ovals with a highlight
  [-1, 1].forEach(s => {
    add(new THREE.SphereGeometry(.042, 16, 12), m.dark, s * .12, .04, .325).scale.set(.85, 1.15, .6);
    add(new THREE.SphereGeometry(.012, 8, 6), m.white, s * .12 + .012, .058, .35);
    const brow = add(new THREE.CapsuleGeometry(.018, .09, 4, 8), m.hair, s * .125, .15, .325);
    brow.rotation.z = Math.PI / 2 + s * -.12;
    add(new THREE.SphereGeometry(.05, 12, 10), m.blush, s * .2, -.09, .28).scale.set(1, .6, .4);
  });
  // nose + smile
  add(new THREE.SphereGeometry(.045, 14, 12), m.skin, 0, -.04, .355).scale.set(.9, 1, .9);
  const smile = add(new THREE.TorusGeometry(.075, .013, 6, 24, Math.PI * .9), m.dark, 0, -.13, .31);
  smile.rotation.z = Math.PI + Math.PI * .05;
  smile.rotation.x = -.25;
  // hair
  const hc = o.hair || m.hair;
  if (o.style === 'short') {
    const pc = add(new THREE.SphereGeometry(.38, 32, 20, 0, Math.PI * 2, 0, Math.PI * .5), hc, 0, .07, -.05); pc.scale.set(1.0, 1.22, 1.06); pc.rotation.x = -.4;
  } else {
    // short sides + back
    const cap = add(new THREE.SphereGeometry(.38, 32, 20, 0, Math.PI * 2, 0, Math.PI * .5), hc, 0, .07, -.05);
    cap.scale.set(.97, 1.17, 1.02); cap.rotation.x = -.5;
    // voluminous quiff swept up and to the side
    const q = add(new THREE.SphereGeometry(.22, 24, 18), hc, -.02, .36, .04); q.scale.set(1.5, .7, 1.15); q.rotation.z = .1;
    const q2 = add(new THREE.SphereGeometry(.16, 20, 14), hc, -.12, .38, .16); q2.scale.set(1.2, .6, 1); q2.rotation.z = .35;
    const q3 = add(new THREE.SphereGeometry(.14, 20, 14), hc, .13, .34, .15); q3.scale.set(1.3, .55, .9); q3.rotation.z = -.25;
    // sideburns
    [-1, 1].forEach(s => add(new THREE.BoxGeometry(.03, .1, .08), hc, s * .325, .07, .0));
  }
}

export function buildDoctor(THREE) {
  const m = materials(THREE);
  const root = new THREE.Group();
  const add = (g, mat, x, y, z, p) => { const k = new THREE.Mesh(g, mat); k.position.set(x || 0, y || 0, z || 0); (p || root).add(k); return k; };

  // ---- legs: straight blue trousers + beige sneakers
  [-1, 1].forEach(s => {
    add(new THREE.CylinderGeometry(.155, .145, .86, 20), m.pants, s * .19, .6, 0);
    add(new THREE.CylinderGeometry(.158, .158, .06, 20), m.pants, s * .19, .2, 0);       // rolled hem
    const shoe = add(new THREE.CapsuleGeometry(.12, .2, 6, 14), m.shoe, s * .2, .12, .07); shoe.rotation.x = Math.PI / 2; shoe.scale.set(1.08, 1, .85);
    const sole = add(new THREE.CapsuleGeometry(.125, .21, 6, 14), m.sole, s * .2, .055, .07); sole.rotation.x = Math.PI / 2; sole.scale.set(1.12, 1.03, .45);
    add(new THREE.SphereGeometry(.03, 8, 6), m.sole, s * .2, .2, .2);                    // lace knot
  });

  // ---- lab coat: tapered body, closed, with a V-neck showing the blue tee
  const coatH = 1.36, yTop = 2.1, yBot = yTop - coatH, rTop = .47, rBot = .6;
  const rAt = y => rBot + (rTop - rBot) * (y - yBot) / coatH;
  add(new THREE.CylinderGeometry(rTop, rBot, coatH, 40), m.coat, 0, yBot + coatH / 2, 0).scale.z = .78;
  // shoulders
  add(new THREE.SphereGeometry(rTop, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), m.coat, 0, yTop, 0).scale.set(1.12, .34, .78);
  // tee showing in the neckline (a wedge on the chest)
  const v = new THREE.Shape(); v.moveTo(-.17, 0); v.lineTo(.17, 0); v.lineTo(0, -.46); v.closePath();
  const vz = rAt(1.95) * .78 + .005;
  add(new THREE.ShapeGeometry(v), m.tee, 0, yTop + .1, vz + .03).rotation.x = -.18;
  add(new THREE.CylinderGeometry(.17, .19, .12, 24), m.tee, 0, yTop + .1, 0);            // tee collar ring
  // lapels + collar
  [-1, 1].forEach(s => {
    const ls = new THREE.Shape(); ls.moveTo(s * .17, 0); ls.lineTo(0, -.46); ls.lineTo(s * .3, -.28); ls.closePath();
    const l = add(new THREE.ShapeGeometry(ls), m.coatShade, 0, yTop + .1, vz + .045); l.rotation.x = -.18;
    const c = add(new THREE.BoxGeometry(.2, .08, .2), m.coat, s * .17, yTop + .14, .02); c.rotation.y = s * .5; c.rotation.z = s * -.3;
  });
  // buttons (offset to one side like a real coat) + placket line
  for (let i = 0; i < 5; i++) {
    const y = 1.66 - i * .2;
    add(new THREE.SphereGeometry(.024, 10, 8), m.button, .07, y, rAt(y) * .78 + .012).scale.z = .5;
  }
  add(new THREE.BoxGeometry(.012, .9, .01), m.coatShade, .025, 1.2, rAt(1.2) * .78 + .004);
  // pockets
  [-1, 1].forEach(s => {
    const y = 1.05, z = rAt(y) * .78;
    const p = add(new THREE.BoxGeometry(.2, .2, .02), m.coatShade, s * .27, y, z - .01); p.rotation.y = s * .42;
    const f = add(new THREE.BoxGeometry(.21, .035, .03), m.coat, s * .27, y + .1, z); f.rotation.y = s * .42;
  });
  // breast pocket with a pen
  add(new THREE.BoxGeometry(.15, .13, .02), m.coatShade, -.24, 1.7, rAt(1.7) * .78 - .015).rotation.y = -.35;
  add(new THREE.CylinderGeometry(.012, .012, .16, 8), m.M(0x2A4BD7), -.21, 1.76, rAt(1.7) * .78).rotation.z = .1;

  // ---- neck + head
  add(new THREE.CylinderGeometry(.11, .13, .22, 20), m.skin, 0, 2.2, 0);
  const head = new THREE.Group(); head.position.set(0, 2.6, .02); root.add(head);
  face(THREE, m, head, {});

  // ---- stethoscope: tube hugging the neck, two leads down the chest
  const lead = (pts, w) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 80, w || .022, 10), m.tube);
  lead([[-.22, 1.5, .42], [-.25, 1.72, .39], [-.25, 1.98, .3], [-.21, 2.16, .08], [0, 2.22, -.17], [.21, 2.16, .08], [.25, 1.98, .3], [.26, 1.8, .36]]);
  add(new THREE.CylinderGeometry(.07, .07, .04, 24), m.metal, -.22, 1.46, .42).rotation.x = Math.PI / 2.3;   // chest piece
  add(new THREE.SphereGeometry(.03, 10, 8), m.metal, .26, 1.76, .36);                                        // ear tip

  // ---- arms
  const arm = (s) => {
    const sh = new THREE.Group(); sh.position.set(s * .56, 1.98, 0); root.add(sh);
    add(new THREE.CapsuleGeometry(.14, .4, 6, 16), m.coat, 0, -.25, 0, sh);
    const el = new THREE.Group(); el.position.set(0, -.5, 0); sh.add(el);
    add(new THREE.CapsuleGeometry(.13, .28, 6, 16), m.coat, 0, -.18, 0, el);
    add(new THREE.CylinderGeometry(.135, .135, .09, 20), m.tee, 0, -.38, 0, el);      // blue scrub cuff under rolled sleeve
    add(new THREE.CylinderGeometry(.145, .14, .07, 20), m.coatShade, 0, -.32, 0, el); // rolled sleeve edge
    const hand = new THREE.Group(); hand.position.set(0, -.5, 0); el.add(hand);
    return { sh, el, hand };
  };
  // relaxed hand (viewer's right)
  const R = arm(1);
  R.sh.rotation.z = .1; R.el.rotation.x = -.12;
  add(new THREE.SphereGeometry(.12, 18, 14), m.skin, 0, -.04, 0, R.hand).scale.set(.75, 1.25, .95);
  add(new THREE.CapsuleGeometry(.035, .08, 4, 8), m.skin, -.06, .0, .07, R.hand).rotation.z = .5;
  // thumbs-up (viewer's left)
  const L = arm(-1);
  L.sh.rotation.z = -.32; L.sh.rotation.x = -.25;
  L.el.rotation.x = -2.05; L.el.rotation.z = .35;
  const fist = add(new THREE.SphereGeometry(.12, 18, 14), m.skin, 0, -.02, 0, L.hand); fist.scale.set(1.05, .9, 1.1);
  for (let i = 0; i < 4; i++) add(new THREE.CapsuleGeometry(.032, .1, 4, 8), m.skin, .01, -.08 + i * .05, .09, L.hand).rotation.z = Math.PI / 2;
  const thumb = add(new THREE.CapsuleGeometry(.045, .13, 4, 10), m.skin, -.03, .15, .03, L.hand);
  // keep the thumb pointing to the sky whatever the arm pose
  root.updateMatrixWorld(true);
  const pq = new THREE.Quaternion(); L.el.getWorldQuaternion(pq);
  L.hand.quaternion.copy(pq.invert()).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, .35, 0)));

  return { root, head, armL: L, armR: R };
}

export function buildPatient(THREE) {
  const m = materials(THREE);
  const root = new THREE.Group();
  const add = (g, mat, x, y, z, p) => { const k = new THREE.Mesh(g, mat); k.position.set(x || 0, y || 0, z || 0); (p || root).add(k); return k; };
  const sweater = m.M(0x7A8C5A, { roughness: .9 });
  add(new THREE.CylinderGeometry(.47, .6, 1.0, 40), sweater, 0, 1.6, 0).scale.z = .78;
  add(new THREE.SphereGeometry(.47, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), sweater, 0, 2.1, 0).scale.set(1.12, .34, .78);
  add(new THREE.TorusGeometry(.16, .05, 10, 30), m.M(0x6A7A4C, { roughness: .9 }), 0, 2.16, 0).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(.11, .13, .22, 20), m.skin, 0, 2.2, 0);
  const head = new THREE.Group(); head.position.set(0, 2.6, .02); root.add(head);
  face(THREE, Object.assign({}, m, { skin: m.M(0xE8B894, { roughness: .72 }) }), head, { style: 'short', hair: m.M(0x2C2320, { roughness: .8 }) });
  return { root, head };
}

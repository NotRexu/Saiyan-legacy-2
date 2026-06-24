/* =========================================================
   GOKU3D — original stylized "energy warrior" background rig
   Built entirely from primitive geometry (spheres / cylinders /
   cones / boxes). Not a model of any copyrighted character —
   same design philosophy as the 2D aura-art elsewhere on this
   site, just extended into a posable 3D figure.

   Behavior:
   - Continuous slow rotation, plus a little extra spin while
     the user is actively scrolling.
   - Pose smoothly blends between a handful of stances depending
     on which section is in view (idle / power-up / fighting /
     charging / triumphant / calm).
   - Aura color smoothly blends toward a per-section accent —
     and, specifically while scrolling through the Transformations
     section, cycles through all 12 transformation aura colors.
   - Fully optional: if WebGL or Three.js isn't available, or
     anything throws during setup, the canvas quietly removes
     itself and the rest of the site is completely unaffected.
   - Respects prefers-reduced-motion: no idle auto-spin or eased
     blending, just instant updates tied directly to scrolling.
   ========================================================= */
(function(){
  'use strict';

  try{
    const canvas = document.getElementById('goku3d-canvas');
    if(!canvas || typeof THREE === 'undefined'){ if(canvas) canvas.remove(); return; }

    let testCtx = null;
    try{ testCtx = canvas.getContext('webgl') || canvas.getContext('experimental-webgl'); }catch(e){ testCtx = null; }
    if(!testCtx){ canvas.remove(); return; }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.innerWidth < 700;

    /* ---------------- palette ---------------- */
    // Matches the 12 transformation aura colors used in script.js, in the same order.
    const FORM_COLORS = [
      0xb5451f, 0xff4d4d, 0xffcc33, 0xffaa00, 0xffe066, 0xe6ff66,
      0xff3355, 0x3399ff, 0x6a5cff, 0xb9c4d6, 0xe8eef5, 0xcfe8ff
    ];
    const SECTION_ACCENT = {
      home:0x2fc8ff, about:0x2fc8ff, 'power-evolution':0xffcc33, achievements:0xffcc33,
      battles:0xff4d33, techniques:0x2fc8ff, circle:0x2fc8ff, stats:0x2fc8ff,
      facts:0x2fc8ff, gallery:0xff7a26, quotes:0xe8eef5, timeline:0x2fc8ff
    };
    const SECTION_POSE = {
      home:'idle', about:'idle', transformations:'powerup', 'power-evolution':'powerup',
      achievements:'triumphant', battles:'fighting', techniques:'kamehameha',
      circle:'idle', stats:'idle', facts:'idle', gallery:'calm', quotes:'calm', timeline:'idle'
    };

    /* ---------------- renderer / scene / camera ---------------- */
    const renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060a12, 0.055);

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 1.55, 6.4);
    camera.lookAt(0, 1.45, 0);

    const ambientLight = new THREE.AmbientLight(0x405070, 0.8);
    scene.add(ambientLight);
    const rimLight = new THREE.DirectionalLight(0xffffff, 0.35);
    rimLight.position.set(-3, 4, 4);
    scene.add(rimLight);
    const auraLight = new THREE.PointLight(0x2fc8ff, 2.4, 10, 2);
    auraLight.position.set(0, 1.7, 1.4);
    scene.add(auraLight);

    /* ---------------- materials (shared, color swapped at runtime) ---------------- */
    const bodyColor = 0x1b2233;
    const bootColor = 0x12151e;
    const hairColor = 0x0c0e14;

    const giMat = new THREE.MeshStandardMaterial({ color:0x2fc8ff, roughness:.55, metalness:.12, emissive:0x2fc8ff, emissiveIntensity:.18 });
    const skinMat = new THREE.MeshStandardMaterial({ color:bodyColor, roughness:.5, metalness:.08 });
    const bootMat = new THREE.MeshStandardMaterial({ color:bootColor, roughness:.6 });
    const hairMat = new THREE.MeshStandardMaterial({ color:hairColor, roughness:.4 });

    /* ---------------- rig ---------------- */
    const root = new THREE.Group();
    root.position.y = -1.55;
    scene.add(root);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(.46, .56, 1.25, 14), giMat);
    torso.position.y = 1.55;
    root.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(.34, 20, 20), skinMat);
    head.position.y = 2.46;
    root.add(head);

    // Generic stylized spiky-hair cluster — an abstract shape shared by countless
    // anime archetypes, not a copy of any one character's specific hairline.
    const hairGroup = new THREE.Group();
    hairGroup.position.y = 2.46;
    [
      [0,.30,0, .15,.46, 0,0,0],
      [.17,.26,.06, .12,.4, 0,0,.45],
      [-.17,.26,.06, .12,.4, 0,0,-.45],
      [0,.24,.22, .12,.38, .55,0,0],
      [.15,.22,-.18, .1,.34, -.35,.3,-.3],
      [-.15,.22,-.18, .1,.34, -.35,-.3,.3],
      [.27,.18,-.02, .09,.3, -.15,.55,-.4],
      [-.27,.18,-.02, .09,.3, -.15,-.55,.4],
    ].forEach(([x,y,z,r,h,rx,ry,rz])=>{
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r,h,7), hairMat);
      cone.position.set(x,y,z);
      cone.rotation.set(rx,ry,rz);
      hairGroup.add(cone);
    });
    root.add(hairGroup);

    function buildArm(side){
      const upperLen = .62, lowerLen = .56;
      const shoulder = new THREE.Group();
      shoulder.position.set(side*.58, 2.02, 0);
      const upperMesh = new THREE.Mesh(new THREE.CylinderGeometry(.13,.11,upperLen,10), giMat);
      upperMesh.position.y = -upperLen/2;
      shoulder.add(upperMesh);

      const elbow = new THREE.Group();
      elbow.position.y = -upperLen;
      shoulder.add(elbow);

      const lowerMesh = new THREE.Mesh(new THREE.CylinderGeometry(.1,.09,lowerLen,10), skinMat);
      lowerMesh.position.y = -lowerLen/2;
      elbow.add(lowerMesh);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(.12,12,12), skinMat);
      hand.position.y = -lowerLen;
      elbow.add(hand);

      root.add(shoulder);
      return { shoulder, elbow };
    }

    function buildLeg(side){
      const upperLen = .72, lowerLen = .66;
      const hip = new THREE.Group();
      hip.position.set(side*.22, .95, 0);
      const upperMesh = new THREE.Mesh(new THREE.CylinderGeometry(.16,.14,upperLen,10), skinMat);
      upperMesh.position.y = -upperLen/2;
      hip.add(upperMesh);

      const knee = new THREE.Group();
      knee.position.y = -upperLen;
      hip.add(knee);

      const lowerMesh = new THREE.Mesh(new THREE.CylinderGeometry(.13,.11,lowerLen,10), skinMat);
      lowerMesh.position.y = -lowerLen/2;
      knee.add(lowerMesh);

      const boot = new THREE.Mesh(new THREE.BoxGeometry(.24,.14,.36), bootMat);
      boot.position.y = -lowerLen;
      knee.add(boot);

      root.add(hip);
      return { hip, knee };
    }

    const armL = buildArm(1), armR = buildArm(-1);
    const legL = buildLeg(1), legR = buildLeg(-1);
    const torsoGroup = torso; // lean target

    /* ---------------- aura particles ---------------- */
    const particleCount = isSmall ? 90 : 180;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for(let i=0;i<particleCount;i++){
      const a = Math.random()*Math.PI*2;
      const r = .6 + Math.random()*1.1;
      positions[i*3] = Math.cos(a)*r;
      positions[i*3+1] = Math.random()*3.0;
      positions[i*3+2] = Math.sin(a)*r;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({ color:0x2fc8ff, size:.045, transparent:true, opacity:.65, blending:THREE.AdditiveBlending, depthWrite:false });
    const particles = new THREE.Points(particleGeo, particleMat);
    root.add(particles);

    /* ---------------- poses (radians) ---------------- */
    function mirror(x,z){ return { L:{x, z: z}, R:{x, z:-z} }; }
    const POSES = {
      idle:       { sh:mirror(0.25,0.22),  el:-0.35, hip:mirror(0.04,0.05), kn:-0.12, lean:0.00 },
      powerup:    { sh:mirror(-0.15,0.55), el:-0.95, hip:mirror(0.00,0.32), kn:-0.35, lean:0.18 },
      triumphant: { sh:mirror(-0.35,1.05), el:-0.20, hip:mirror(0.05,0.12), kn:-0.10, lean:-0.08 },
      kamehameha: { sh:mirror(-0.55,0.65), el:-0.30, hip:mirror(0.00,0.30), kn:-0.30, lean:0.15 },
      calm:       { sh:mirror(0.15,0.18),  el:-0.15, hip:mirror(0.00,0.04), kn:-0.06, lean:0.00 },
      // asymmetric — defined directly rather than mirrored
      fighting:   { shL:{x:-0.75,z:0.30}, shR:{x:0.50,z:-0.45}, elL:-0.50, elR:-1.05,
                    hipL:{x:-0.20,z:0.10}, hipR:{x:0.30,z:-0.12}, knL:-0.25, knR:-0.50, lean:0.06 },
    };
    function poseSides(pose){
      if(pose.shL) return pose; // already asymmetric
      return {
        shL:pose.sh.L, shR:pose.sh.R, elL:pose.el, elR:pose.el,
        hipL:pose.hip.L, hipR:pose.hip.R, knL:pose.kn, knR:pose.kn, lean:pose.lean
      };
    }

    const current = { shL:{x:0,z:0}, shR:{x:0,z:0}, elL:0, elR:0, hipL:{x:0,z:0}, hipR:{x:0,z:0}, knL:0, knR:0, lean:0 };
    function applyCurrent(){
      armL.shoulder.rotation.set(current.shL.x, 0, current.shL.z);
      armR.shoulder.rotation.set(current.shR.x, 0, current.shR.z);
      armL.elbow.rotation.x = current.elL;
      armR.elbow.rotation.x = current.elR;
      legL.hip.rotation.set(current.hipL.x, 0, current.hipL.z);
      legR.hip.rotation.set(current.hipR.x, 0, current.hipR.z);
      legL.knee.rotation.x = current.knL;
      legR.knee.rotation.x = current.knR;
      torsoGroup.rotation.x = current.lean;
      head.position.z = Math.sin(current.lean) * 0.05;
    }

    /* ---------------- scroll-driven targets ---------------- */
    const sections = Array.from(document.querySelectorAll('main .section, .hero')).map(s=>({ id:s.id, el:s }));
    const currentColor = new THREE.Color(0x2fc8ff);
    const targetColor = new THREE.Color(0x2fc8ff);
    let targetPoseKey = 'idle';

    function computeTargets(){
      const probe = window.scrollY + window.innerHeight * 0.4;
      let activeId = 'home';
      sections.forEach(s=>{ if(probe >= s.el.offsetTop) activeId = s.id; });

      if(activeId === 'transformations'){
        const sec = sections.find(s=>s.id==='transformations').el;
        const progress = Math.min(0.999, Math.max(0, (probe - sec.offsetTop) / Math.max(1, sec.offsetHeight)));
        const idx = Math.floor(progress * FORM_COLORS.length);
        targetColor.setHex(FORM_COLORS[idx]);
      } else {
        targetColor.setHex(SECTION_ACCENT[activeId] || 0x2fc8ff);
      }
      targetPoseKey = SECTION_POSE[activeId] || 'idle';
    }

    function applyMaterialColor(){
      giMat.color.copy(currentColor);
      giMat.emissive.copy(currentColor);
      auraLight.color.copy(currentColor);
      particleMat.color.copy(currentColor);
    }

    function resize(){
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
    window.addEventListener('resize', resize, { passive:true });

    /* ---------------- reduced motion: instant, scroll-triggered only ---------------- */
    if(reduceMotion){
      function snap(){
        computeTargets();
        currentColor.copy(targetColor);
        const target = poseSides(POSES[targetPoseKey] || POSES.idle);
        Object.assign(current, target);
        applyCurrent();
        applyMaterialColor();
        renderer.render(scene, camera);
      }
      snap();
      window.addEventListener('scroll', snap, { passive:true });
      return;
    }

    /* ---------------- full animated loop ---------------- */
    const clock = new THREE.Clock();
    let lastScrollY = window.scrollY;

    function lerpNum(a,b,t){ return a + (b-a)*t; }
    function lerpVec(obj, target, t){ obj.x = lerpNum(obj.x, target.x, t); obj.z = lerpNum(obj.z, target.z, t); }

    function animate(){
      requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), .05);
      const t = Math.min(1, dt * 3.2);

      computeTargets();
      currentColor.lerp(targetColor, Math.min(1, dt*2.5));
      applyMaterialColor();

      const target = poseSides(POSES[targetPoseKey] || POSES.idle);
      lerpVec(current.shL, target.shL, t);
      lerpVec(current.shR, target.shR, t);
      current.elL = lerpNum(current.elL, target.elL, t);
      current.elR = lerpNum(current.elR, target.elR, t);
      lerpVec(current.hipL, target.hipL, t);
      lerpVec(current.hipR, target.hipR, t);
      current.knL = lerpNum(current.knL, target.knL, t);
      current.knR = lerpNum(current.knR, target.knR, t);
      current.lean = lerpNum(current.lean, target.lean, t);
      applyCurrent();

      // continuous idle spin + a little extra responsiveness while scrolling
      const scrollDelta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      root.rotation.y += dt * 0.16 + scrollDelta * 0.0018;

      particles.rotation.y += dt * 0.05;
      camera.position.y = 1.55 + Math.sin(clock.elapsedTime * 0.6) * 0.035;

      renderer.render(scene, camera);
    }
    requestAnimationFrame(animate);

  }catch(err){
    // Any failure here should never break the rest of the site.
    const c = document.getElementById('goku3d-canvas');
    if(c) c.remove();
    if(window.console) console.warn('3D background disabled:', err);
  }
})();

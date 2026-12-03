import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createGearMesh(
  outerRadius,
  innerRadius,
  teethCount,
  depth,
  bodyMaterial,
  wireMaterial
) {
  const group = new THREE.Group();
  const shape = new THREE.Shape();
  const toothDepth = Math.min(0.18, outerRadius * 0.16);
  const baseRadius = outerRadius - toothDepth;
  const step = (Math.PI * 2) / teethCount;

  for (let i = 0; i < teethCount; i += 1) {
    const angle = i * step;
    const a1 = angle + step * 0.12;
    const a2 = angle + step * 0.3;
    const a3 = angle + step * 0.55;
    const a4 = angle + step * 0.73;

    const p0x = Math.cos(angle) * baseRadius;
    const p0y = Math.sin(angle) * baseRadius;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * baseRadius, Math.sin(a1) * baseRadius);
    shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
    shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
    shape.lineTo(Math.cos(a4) * baseRadius, Math.sin(a4) * baseRadius);
  }
  shape.closePath();

  if (innerRadius > 0.05) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 24,
  });
  geometry.center();

  const solidMesh = new THREE.Mesh(geometry, bodyMaterial);
  const edges = new THREE.EdgesGeometry(geometry, 26);
  const wireLines = new THREE.LineSegments(edges, wireMaterial);

  group.add(solidMesh);
  group.add(wireLines);

  return { group, solidMesh, wireLines, geometry, edges };
}

export default function GearboxCanvas({
  renderMode,
  explosion,
  scrollRatio = 0,
  reducedMotion,
  onWebGLError,
}) {
  const containerRef = useRef(null);
  const modeRef = useRef(renderMode);
  const explosionRef = useRef(explosion);
  const scrollRatioRef = useRef(scrollRatio);
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    modeRef.current = renderMode;
  }, [renderMode]);

  useEffect(() => {
    explosionRef.current = explosion;
  }, [explosion]);

  useEffect(() => {
    scrollRatioRef.current = scrollRatio;
  }, [scrollRatio]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLError?.();
      return undefined;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 380;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0.3, 0.65, 6.2);

    // Olive-Charcoal Studio Lighting with Acid-Lime & Warm Paper Key Lights
    const ambientLight = new THREE.AmbientLight(0xf1f0e9, 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xd5f34a, 1.9);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe64e36, 1.15);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xfffefa, 1.4, 20);
    fillLight.position.set(0, 3.5, 4);
    scene.add(fillLight);

    // Materials (Charcoal Steel, Brushed Titanium, Acid Lime CAD Wireframe, Signal Red Bolts)
    const steelMaterial = new THREE.MeshStandardMaterial({
      color: 0x3b4036,
      metalness: 0.72,
      roughness: 0.32,
      transparent: true,
      opacity: 1,
    });

    const titaniumMaterial = new THREE.MeshStandardMaterial({
      color: 0x676d5f,
      metalness: 0.78,
      roughness: 0.25,
      transparent: true,
      opacity: 1,
    });

    const accentMaterial = new THREE.MeshStandardMaterial({
      color: 0xe64e36,
      metalness: 0.5,
      roughness: 0.34,
      transparent: true,
      opacity: 1,
    });

    const cyanWireMaterial = new THREE.LineBasicMaterial({
      color: 0xd5f34a,
      transparent: true,
      opacity: 0.86,
    });

    const subtleWireMaterial = new THREE.LineBasicMaterial({
      color: 0xf1f0e9,
      transparent: true,
      opacity: 0.36,
    });

    // Root Assembly Group
    const rootAssembly = new THREE.Group();
    rootAssembly.rotation.set(0.28, -0.45, 0);
    scene.add(rootAssembly);

    // Axial reference line (precision datum axis)
    const axisGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, -2.5),
      new THREE.Vector3(0, 0, 2.5),
    ]);
    const axisLine = new THREE.Line(
      axisGeo,
      new THREE.LineDashedMaterial({
        color: 0xd5f34a,
        dashSize: 0.12,
        gapSize: 0.08,
        transparent: true,
        opacity: 0.5,
      })
    );
    axisLine.computeLineDistances();
    rootAssembly.add(axisLine);

    const disposableGeometries = [axisGeo];
    const solidMeshes = [];
    const wireSegments = [];

    // 1. Rear Housing Flange
    const rearStage = new THREE.Group();
    const housingGeo = new THREE.CylinderGeometry(1.75, 1.85, 0.32, 36);
    housingGeo.rotateX(Math.PI / 2);
    disposableGeometries.push(housingGeo);
    const housingMesh = new THREE.Mesh(housingGeo, steelMaterial);
    const housingEdges = new THREE.EdgesGeometry(housingGeo, 24);
    disposableGeometries.push(housingEdges);
    const housingWire = new THREE.LineSegments(housingEdges, subtleWireMaterial);
    rearStage.add(housingMesh, housingWire);
    solidMeshes.push(housingMesh);
    wireSegments.push(housingWire);

    // Outer collar ring on housing
    const collarGeo = new THREE.TorusGeometry(1.56, 0.09, 12, 42);
    disposableGeometries.push(collarGeo);
    const collarMesh = new THREE.Mesh(collarGeo, titaniumMaterial);
    collarMesh.position.z = 0.18;
    const collarEdges = new THREE.EdgesGeometry(collarGeo, 28);
    disposableGeometries.push(collarEdges);
    const collarWire = new THREE.LineSegments(collarEdges, cyanWireMaterial);
    collarWire.position.z = 0.18;
    rearStage.add(collarMesh, collarWire);
    solidMeshes.push(collarMesh);
    wireSegments.push(collarWire);

    // Radial flange bolts
    const boltGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.4, 6);
    boltGeo.rotateX(Math.PI / 2);
    disposableGeometries.push(boltGeo);
    const boltEdges = new THREE.EdgesGeometry(boltGeo, 20);
    disposableGeometries.push(boltEdges);
    for (let i = 0; i < 6; i += 1) {
      const a = (i * Math.PI * 2) / 6;
      const bx = Math.cos(a) * 1.66;
      const by = Math.sin(a) * 1.66;
      const bolt = new THREE.Mesh(boltGeo, accentMaterial);
      bolt.position.set(bx, by, 0.05);
      const boltWire = new THREE.LineSegments(boltEdges, cyanWireMaterial);
      boltWire.position.copy(bolt.position);
      rearStage.add(bolt, boltWire);
      solidMeshes.push(bolt);
      wireSegments.push(boltWire);
    }
    rootAssembly.add(rearStage);

    // 2. Planetary Gear Train Stage (Center)
    const gearStage = new THREE.Group();
    const sunGear = createGearMesh(0.56, 0.22, 14, 0.28, titaniumMaterial, cyanWireMaterial);
    disposableGeometries.push(sunGear.geometry, sunGear.edges);
    solidMeshes.push(sunGear.solidMesh);
    wireSegments.push(sunGear.wireLines);
    gearStage.add(sunGear.group);

    const planetCarrier = new THREE.Group();
    const planetGears = [];
    const planetOrbitRadius = 0.96;
    for (let i = 0; i < 3; i += 1) {
      const angle = (i * Math.PI * 2) / 3;
      const planet = createGearMesh(0.4, 0.14, 10, 0.26, steelMaterial, cyanWireMaterial);
      disposableGeometries.push(planet.geometry, planet.edges);
      solidMeshes.push(planet.solidMesh);
      wireSegments.push(planet.wireLines);

      planet.group.position.set(
        Math.cos(angle) * planetOrbitRadius,
        Math.sin(angle) * planetOrbitRadius,
        0
      );
      planet.group.rotation.z = angle + 0.16;
      planetCarrier.add(planet.group);
      planetGears.push(planet.group);
    }
    gearStage.add(planetCarrier);
    rootAssembly.add(gearStage);

    // 3. Drive Shaft & Bearing Hub (Front-Mid)
    const shaftStage = new THREE.Group();
    const shaftGeo = new THREE.CylinderGeometry(0.2, 0.2, 1.35, 24);
    shaftGeo.rotateX(Math.PI / 2);
    disposableGeometries.push(shaftGeo);
    const shaftMesh = new THREE.Mesh(shaftGeo, titaniumMaterial);
    const shaftEdges = new THREE.EdgesGeometry(shaftGeo, 25);
    disposableGeometries.push(shaftEdges);
    const shaftWire = new THREE.LineSegments(shaftEdges, cyanWireMaterial);
    shaftStage.add(shaftMesh, shaftWire);
    solidMeshes.push(shaftMesh);
    wireSegments.push(shaftWire);

    const hubRingGeo = new THREE.TorusGeometry(0.42, 0.06, 12, 32);
    disposableGeometries.push(hubRingGeo);
    const hubRing = new THREE.Mesh(hubRingGeo, accentMaterial);
    hubRing.position.z = 0.28;
    const hubEdges = new THREE.EdgesGeometry(hubRingGeo, 25);
    disposableGeometries.push(hubEdges);
    const hubWire = new THREE.LineSegments(hubEdges, cyanWireMaterial);
    hubWire.position.z = 0.28;
    shaftStage.add(hubRing, hubWire);
    solidMeshes.push(hubRing);
    wireSegments.push(hubWire);
    rootAssembly.add(shaftStage);

    // 4. Front Precision Retainer Ring
    const frontStage = new THREE.Group();
    const retainerShape = new THREE.Shape();
    retainerShape.absarc(0, 0, 1.48, 0, Math.PI * 2, false);
    const innerHole = new THREE.Path();
    innerHole.absarc(0, 0, 0.62, 0, Math.PI * 2, true);
    retainerShape.holes.push(innerHole);

    const retainerGeo = new THREE.ExtrudeGeometry(retainerShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
      curveSegments: 36,
    });
    retainerGeo.center();
    disposableGeometries.push(retainerGeo);
    const retainerMesh = new THREE.Mesh(retainerGeo, steelMaterial);
    const retainerEdges = new THREE.EdgesGeometry(retainerGeo, 24);
    disposableGeometries.push(retainerEdges);
    const retainerWire = new THREE.LineSegments(retainerEdges, cyanWireMaterial);
    frontStage.add(retainerMesh, retainerWire);
    solidMeshes.push(retainerMesh);
    wireSegments.push(retainerWire);
    rootAssembly.add(frontStage);

    // Pointer interaction state
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let targetRotX = 0.28;
    let targetRotY = -0.45;
    let hoverTiltX = 0;
    let hoverTiltY = 0;

    const dom = renderer.domElement;

    const handlePointerDown = (e) => {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e) => {
      const rect = dom.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      hoverTiltX = ny * 0.1;
      hoverTiltY = nx * 0.14;

      if (!isDragging) return;
      const dx = e.clientX - prevPointer.x;
      const dy = e.clientY - prevPointer.y;
      prevPointer = { x: e.clientX, y: e.clientY };
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-1.1, Math.min(1.1, targetRotX + dy * 0.008));
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    dom.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    // ResizeObserver for crisp responsiveness
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.position.z = w < 420 ? 7.1 : 6.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation loop
    let animId = 0;
    let currentExplosion = explosionRef.current;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const mode = modeRef.current;
      const reduced = reducedMotionRef.current;

      // Update material state based on CAD display mode
      if (mode === 'wireframe') {
        solidMeshes.forEach((m) => {
          m.visible = false;
        });
        cyanWireMaterial.opacity = 0.92;
        subtleWireMaterial.opacity = 0.72;
      } else if (mode === 'hybrid') {
        solidMeshes.forEach((m) => {
          m.visible = true;
        });
        steelMaterial.opacity = 0.52;
        titaniumMaterial.opacity = 0.62;
        accentMaterial.opacity = 0.78;
        cyanWireMaterial.opacity = 0.85;
        subtleWireMaterial.opacity = 0.55;
      } else {
        solidMeshes.forEach((m) => {
          m.visible = true;
        });
        steelMaterial.opacity = 1;
        titaniumMaterial.opacity = 1;
        accentMaterial.opacity = 1;
        cyanWireMaterial.opacity = 0.34;
        subtleWireMaterial.opacity = 0.22;
      }

      // Smoothly interpolate explosion factor (+ subtle scroll-driven expansion)
      const targetExplosion = Math.min(
        1,
        explosionRef.current + (reduced ? 0 : scrollRatioRef.current * 0.45)
      );
      currentExplosion += (targetExplosion - currentExplosion) * 0.1;
      const spread = currentExplosion * 1.35;

      rearStage.position.z = -0.35 - spread * 0.75;
      gearStage.position.z = 0;
      shaftStage.position.z = 0.2 + spread * 0.52;
      frontStage.position.z = 0.44 + spread * 1.1;

      if (!reduced) {
        if (!isDragging) {
          targetRotY += dt * 0.22;
        }
        sunGear.group.rotation.z += dt * 0.95;
        planetCarrier.rotation.z += dt * 0.24;
        planetGears.forEach((p) => {
          p.rotation.z -= dt * 1.35;
        });
        shaftStage.rotation.z += dt * 0.95;
      }

      const scrollTilt = reduced ? 0 : scrollRatioRef.current * 0.35;
      rootAssembly.rotation.x += (targetRotX + hoverTiltX + scrollTilt * 0.4 - rootAssembly.rotation.x) * 0.08;
      rootAssembly.rotation.y += (targetRotY + hoverTiltY + scrollTilt - rootAssembly.rotation.y) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      dom.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      disposableGeometries.forEach((g) => g.dispose());
      steelMaterial.dispose();
      titaniumMaterial.dispose();
      accentMaterial.dispose();
      cyanWireMaterial.dispose();
      subtleWireMaterial.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [onWebGLError]);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', minHeight: '360px' }}
      aria-label="Interactive 3D mechanical planetary gearbox assembly"
    />
  );
}

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let scene, camera, renderer, particles;
    let linesMesh, linePositions, lineColors;
    let particlePositions, particleVelocities, particleBaseVelocities, particleColorsArr;
    let particlePhases = [];
    let animationFrameId;

    const particleCount = 1200;
    const maxDistance = 65;
    const rSpace = 450;

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let windowHalfX = window.innerWidth / 2;
    let windowHalfY = window.innerHeight / 2;

    const clock = new THREE.Clock();

    // Radial gradient glow texture generator
    function createGlowTexture() {
      const textureCanvas = document.createElement("canvas");
      textureCanvas.width = 64;
      textureCanvas.height = 64;
      const ctx = textureCanvas.getContext("2d");

      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(0.2, "rgba(255, 255, 255, 0.85)");
      gradient.addColorStop(0.45, "rgba(255, 255, 255, 0.25)");
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);

      return new THREE.CanvasTexture(textureCanvas);
    }

    // Initialize WebGL scene
    function init() {
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x01030a, 0.0016);

      camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
      camera.position.z = 250;

      renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Buffer arrays
      const geometry = new THREE.BufferGeometry();
      particlePositions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      particleBaseVelocities = [];
      particleVelocities = [];
      particleColorsArr = [];
      particlePhases = [];

      // Color Palette
      const colorPalette = [
        new THREE.Color(0x22d3ee), // Cyber Cyan
        new THREE.Color(0x34d399), // Mint Green
        new THREE.Color(0xa78bfa), // Electric Purple
        new THREE.Color(0xf43f5e)  // Rose Pink
      ];

      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * rSpace - rSpace / 2;
        const y = Math.random() * rSpace - rSpace / 2;
        const z = Math.random() * rSpace - rSpace / 2;

        particlePositions[i * 3] = x;
        particlePositions[i * 3 + 1] = y;
        particlePositions[i * 3 + 2] = z;

        // Base soft speed
        const vx = (Math.random() - 0.5) * 0.35;
        const vy = (Math.random() - 0.5) * 0.35;
        const vz = (Math.random() - 0.5) * 0.35;

        particleBaseVelocities.push({ x: vx, y: vy, z: vz });
        particleVelocities.push({ x: vx, y: vy, z: vz });

        const col = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;

        particleColorsArr.push(col);
        particlePhases.push(Math.random() * Math.PI * 2);
      }

      geometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      // Material
      const pMaterial = new THREE.PointsMaterial({
        size: 4.8,
        map: createGlowTexture(),
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true
      });

      particles = new THREE.Points(geometry, pMaterial);
      scene.add(particles);

      // Connecting lines
      const lineGeometry = new THREE.BufferGeometry();
      const maxLines = 500;
      linePositions = new Float32Array(maxLines * 2 * 3);
      lineColors = new Float32Array(maxLines * 2 * 3);

      lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
      lineGeometry.setAttribute("color", new THREE.BufferAttribute(lineColors, 3));

      const lineMaterial = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        linewidth: 1
      });

      linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(linesMesh);

      // Event listeners
      window.addEventListener("resize", handleResize);
      document.addEventListener("mousemove", handleMouseMove);

      animate();
    }

    function handleResize() {
      windowHalfX = window.innerWidth / 2;
      windowHalfY = window.innerHeight / 2;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }

    function handleMouseMove(event) {
      mouseX = (event.clientX - windowHalfX) * 0.5;
      mouseY = (event.clientY - windowHalfY) * 0.5;
    }

    function animate() {
      animationFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Camera scroll updates
      const scrollY = window.scrollY;
      camera.position.y += (-scrollY * 0.08 - camera.position.y) * 0.05;
      camera.position.z += ((250 + scrollY * 0.05) - camera.position.z) * 0.05;

      // Mouse movements
      targetX += (mouseX - targetX) * 0.02;
      targetY += (mouseY - targetY) * 0.02;

      const rotY = time * 0.015 + targetX * 0.0012;
      const rotX = time * 0.01 + targetY * 0.0012;

      particles.rotation.y = rotY;
      particles.rotation.x = rotX;
      linesMesh.rotation.y = rotY;
      linesMesh.rotation.x = rotX;

      const mouse3D = new THREE.Vector3(mouseX * 0.95, -mouseY * 0.95, 0);

      // Update particle positions and colors (twinkle)
      const posArr = particles.geometry.attributes.position.array;
      const colArr = particles.geometry.attributes.color.array;
      let lineIdx = 0;
      const maxLines = 500;

      for (let i = 0; i < particleCount; i++) {
        const ax = posArr[i * 3];
        const ay = posArr[i * 3 + 1];
        const az = posArr[i * 3 + 2];

        // Restoring force
        particleVelocities[i].x += (particleBaseVelocities[i].x - particleVelocities[i].x) * 0.035;
        particleVelocities[i].y += (particleBaseVelocities[i].y - particleVelocities[i].y) * 0.035;
        particleVelocities[i].z += (particleBaseVelocities[i].z - particleVelocities[i].z) * 0.035;

        // Repulsion field
        const dx = ax - mouse3D.x;
        const dy = ay - mouse3D.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);

        if (distToMouse < 90) {
          const force = (90 - distToMouse) * 0.018;
          particleVelocities[i].x += (dx / distToMouse) * force;
          particleVelocities[i].y += (dy / distToMouse) * force;
        }

        // Apply velocity
        posArr[i * 3] += particleVelocities[i].x;
        posArr[i * 3 + 1] += particleVelocities[i].y;
        posArr[i * 3 + 2] += particleVelocities[i].z;

        // Boundaries wrap
        if (posArr[i * 3] < -rSpace / 2 || posArr[i * 3] > rSpace / 2) {
          particleVelocities[i].x *= -1.1;
          particleBaseVelocities[i].x *= -1;
        }
        if (posArr[i * 3 + 1] < -rSpace / 2 || posArr[i * 3 + 1] > rSpace / 2) {
          particleVelocities[i].y *= -1.1;
          particleBaseVelocities[i].y *= -1;
        }
        if (posArr[i * 3 + 2] < -rSpace / 2 || posArr[i * 3 + 2] > rSpace / 2) {
          particleVelocities[i].z *= -1.1;
          particleBaseVelocities[i].z *= -1;
        }

        // Twinkle pulsing
        const phase = particlePhases[i];
        const pulseFactor = 0.3 + Math.sin(time * 2.8 + phase) * 0.7;
        const baseColor = particleColorsArr[i];
        
        colArr[i * 3] = baseColor.r * (0.35 + pulseFactor * 0.65);
        colArr[i * 3 + 1] = baseColor.g * (0.35 + pulseFactor * 0.65);
        colArr[i * 3 + 2] = baseColor.b * (0.35 + pulseFactor * 0.65);
      }

      // Reconnect lines
      const lPosArr = linesMesh.geometry.attributes.position.array;
      const lColArr = linesMesh.geometry.attributes.color.array;

      for (let i = 0; i < particleCount; i++) {
        if (lineIdx >= maxLines) break;

        const ax = posArr[i * 3];
        const ay = posArr[i * 3 + 1];
        const az = posArr[i * 3 + 2];
        const colA = particleColorsArr[i];

        for (let j = i + 1; j < particleCount; j++) {
          if (lineIdx >= maxLines) break;

          const bx = posArr[j * 3];
          const by = posArr[j * 3 + 1];
          const bz = posArr[j * 3 + 2];

          const dx = ax - bx;
          const dy = ay - by;
          const dz = az - bz;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxDistance) {
            const colB = particleColorsArr[j];

            lPosArr[lineIdx * 6] = ax;
            lPosArr[lineIdx * 6 + 1] = ay;
            lPosArr[lineIdx * 6 + 2] = az;
            lPosArr[lineIdx * 6 + 3] = bx;
            lPosArr[lineIdx * 6 + 4] = by;
            lPosArr[lineIdx * 6 + 5] = bz;

            const alphaFactor = (1.0 - dist / maxDistance) * 0.9;
            
            lColArr[lineIdx * 6] = colA.r * alphaFactor;
            lColArr[lineIdx * 6 + 1] = colA.g * alphaFactor;
            lColArr[lineIdx * 6 + 2] = colA.b * alphaFactor;

            lColArr[lineIdx * 6 + 3] = colB.r * alphaFactor;
            lColArr[lineIdx * 6 + 4] = colB.g * alphaFactor;
            lColArr[lineIdx * 6 + 5] = colB.b * alphaFactor;

            lineIdx++;
          }
        }
      }

      // Clear rest of line buffer
      for (let k = lineIdx; k < maxLines; k++) {
        lPosArr[k * 6] = 0;
        lPosArr[k * 6 + 1] = 0;
        lPosArr[k * 6 + 2] = 0;
        lPosArr[k * 6 + 3] = 0;
        lPosArr[k * 6 + 4] = 0;
        lPosArr[k * 6 + 5] = 0;

        lColArr[k * 6] = 0;
        lColArr[k * 6 + 1] = 0;
        lColArr[k * 6 + 2] = 0;
        lColArr[k * 6 + 3] = 0;
        lColArr[k * 6 + 4] = 0;
        lColArr[k * 6 + 5] = 0;
      }

      particles.geometry.attributes.position.needsUpdate = true;
      particles.geometry.attributes.color.needsUpdate = true;
      linesMesh.geometry.attributes.position.needsUpdate = true;
      linesMesh.geometry.attributes.color.needsUpdate = true;

      renderer.render(scene, camera);
    }

    init();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousemove", handleMouseMove);
      
      // Dispose geometries & materials
      if (particles) {
        particles.geometry.dispose();
        particles.material.dispose();
      }
      if (linesMesh) {
        linesMesh.geometry.dispose();
        linesMesh.material.dispose();
      }
      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div id="canvas-container">
      <canvas ref={canvasRef} id="webgl-canvas"></canvas>
    </div>
  );
};

export default ThreeBackground;

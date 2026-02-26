import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const Scene3D = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const particlesCount = 1200;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 25;
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({ 
      size: 0.003, color: 0x4a90e2, transparent: true, opacity: 0.2 
    });
    const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleMesh);

    const orbs: { mesh: THREE.Mesh; speed: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const geo = new THREE.SphereGeometry(Math.random() * 0.5 + 0.2, 32, 32);
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x3b82f6 : 0x1e3a8a,
        transparent: true, opacity: 0.06,
      });
      const orb = new THREE.Mesh(geo, mat);
      orb.position.set(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 5
      );
      scene.add(orb);
      orbs.push({ mesh: orb, speed: Math.random() * 0.005 + 0.002 });
    }

    camera.position.z = 6;
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / width - 0.5);
      mouseY = (e.clientY / height - 0.5);
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      particleMesh.rotation.y += 0.0001;
      particleMesh.rotation.x += 0.00005;
      orbs.forEach(o => {
        o.mesh.position.y += Math.sin(Date.now() * 0.001 * o.speed) * 0.005;
        o.mesh.position.x += Math.cos(Date.now() * 0.001 * o.speed) * 0.005;
        o.mesh.position.x += (mouseX * 1.5 - o.mesh.position.x) * 0.01;
        o.mesh.position.y += (-mouseY * 1.5 - o.mesh.position.y) * 0.01;
      });
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 z-0 pointer-events-none opacity-50" />;
};

export default Scene3D;

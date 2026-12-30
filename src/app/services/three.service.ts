import { Injectable, NgZone, inject } from '@angular/core';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

@Injectable({ providedIn: 'root' })
export class ThreeService {
  private readonly ngZone = inject(NgZone);
  private scene?: THREE.Scene;
  private camera?: THREE.PerspectiveCamera;
  private renderer?: THREE.WebGLRenderer;
  private animationId?: number;
  private artwork?: THREE.Group;
  private particles?: THREE.Points;
  private resizeObserver?: ResizeObserver;
  private targetMouseX = 0;
  private targetMouseY = 0;
  private canvasEl?: HTMLCanvasElement;
  private pointerMoveHandler?: (e: PointerEvent) => void;

  init(canvas: HTMLCanvasElement): void {
    this.canvasEl = canvas;
    const width = canvas.clientWidth || 560;
    const height = canvas.clientHeight || 470;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    this.camera.position.set(0, 0.15, 5.4);

    try {
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.setSize(width, height, false);
      this.renderer.setClearColor(0x000000, 0);
    } catch (err) {
      console.warn('WebGL unavailable, using 2D 3D-projection fallback:', err);
      this.initFallback2D(canvas);
      return;
    }

    this.scene.add(new THREE.AmbientLight(0xffffff, 1.9));
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(2.5, 3.5, 4);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc8ef79, 1.4);
    rimLight.position.set(-3, -2, 2);
    this.scene.add(rimLight);

    this.artwork = new THREE.Group();

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.02, 0.31, 140, 28),
      new THREE.MeshStandardMaterial({
        color: 0xee5b3f,
        roughness: 0.22,
        metalness: 0.16,
      })
    );

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.018, 12, 96),
      new THREE.MeshBasicMaterial({
        color: 0x6d7772,
        transparent: true,
        opacity: 0.45,
      })
    );
    outerRing.rotation.x = Math.PI / 2.4;

    const accentRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.012, 12, 80),
      new THREE.MeshBasicMaterial({
        color: 0xc8ef79,
        transparent: true,
        opacity: 0.75,
      })
    );
    accentRing.rotation.x = -Math.PI / 3;
    accentRing.rotation.y = Math.PI / 5;

    this.artwork.add(knot, outerRing, accentRing);
    this.scene.add(this.artwork);

    // Subtle floating particles
    const particleCount = 48;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 5.2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.0;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xc8ef79,
      size: 0.055,
      transparent: true,
      opacity: 0.7,
    });
    this.particles = new THREE.Points(particleGeom, particleMat);
    this.scene.add(this.particles);

    this.pointerMoveHandler = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      this.targetMouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
      this.targetMouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.45;
    };
    canvas.addEventListener('pointermove', this.pointerMoveHandler);

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width: w, height: h } = entry.contentRect;
          if (w > 0 && h > 0 && this.camera && this.renderer && this.scene) {
            this.camera.aspect = w / h;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(w, h, false);
            this.renderer.render(this.scene, this.camera);
          }
        }
      });
      this.resizeObserver.observe(canvas);
    }

    this.renderer.render(this.scene, this.camera);
    this.ngZone.runOutsideAngular(() => this.animate());
  }

  private animate(): void {
    this.animationId = requestAnimationFrame(() => this.animate());
    if (this.artwork) {
      this.artwork.rotation.y += 0.005 + (this.targetMouseX - this.artwork.rotation.y * 0.1) * 0.02;
      const desiredX = Math.sin(Date.now() * 0.0007) * 0.08 + this.targetMouseY * 0.5;
      this.artwork.rotation.x += (desiredX - this.artwork.rotation.x) * 0.06;
    }
    if (this.particles) {
      this.particles.rotation.y -= 0.0012;
    }
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  loadModel(
    path: string,
    onLoad?: (gltf: unknown) => void,
    onError?: (error: unknown) => void
  ): void {
    new GLTFLoader().load(
      path,
      (gltf) => {
        this.scene?.add(gltf.scene);
        onLoad?.(gltf);
      },
      undefined,
      (error) => onError?.(error)
    );
  }

  private initFallback2D(canvas: HTMLCanvasElement): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 505;
    const h = canvas.clientHeight || 458;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.scale(dpr, dpr);

    let angle = 0;
    const draw = () => {
      this.animationId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.24;

      // Orbital ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.35);
      ctx.beginPath();
      ctx.ellipse(0, 0, scale * 1.55, scale * 0.52, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(200, 239, 121, 0.75)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // 3D-projected TorusKnot curve
      const steps = 180;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const p = 2;
        const q = 3;
        const r = 0.55 * (2 + Math.cos(q * t));
        const x3 = r * Math.cos(p * t);
        const y3 = r * Math.sin(p * t);
        const z3 = 0.55 * Math.sin(q * t);

        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const rx = x3 * cosA - z3 * sinA;
        const rz = x3 * sinA + z3 * cosA;
        const perspective = 3.2 / (3.2 - rz * 0.45);
        const px = cx + rx * scale * 0.65 * perspective;
        const py = cy + y3 * scale * 0.65 * perspective;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = '#ee5b3f';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();

      angle += 0.012;
    };

    this.ngZone.runOutsideAngular(draw);
  }

  cleanup(): void {
    if (this.animationId) cancelAnimationFrame(this.animationId);
    if (this.canvasEl && this.pointerMoveHandler) {
      this.canvasEl.removeEventListener('pointermove', this.pointerMoveHandler);
    }
    this.resizeObserver?.disconnect();
    this.scene?.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const material = mesh.material;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else material?.dispose();
    });
    this.renderer?.dispose();
  }
}

import * as THREE from 'three';
import { dotTexture } from './util.js';

// 카메라 주변 상자 안에서 끝없이 내리는 눈 (GPU 에서 위치 계산)
export function createSnow(count) {
  const BOX = 90, HEIGHT = 45;
  const geo = new THREE.BufferGeometry();
  const seed = new Float32Array(count * 4);
  for (let i = 0; i < count * 4; i++) seed[i] = Math.random();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geo.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
  const uniforms = {
    uTime: { value: 0 },
    uCenter: { value: new THREE.Vector3() },
    uMap: { value: dotTexture() },
    uScale: { value: 1 },
    uWind: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec4 seed;
      uniform float uTime, uScale, uWind;
      uniform vec3 uCenter;
      varying float vAlpha;
      const float B = ${BOX.toFixed(1)};
      const float H = ${HEIGHT.toFixed(1)};
      void main() {
        float speed = 1.1 + seed.w * 1.6;
        vec3 p = vec3(seed.x * B, seed.y * H, seed.z * B);
        p.y = mod(p.y - uTime * speed, H);
        float ph = seed.w * 40.0;
        p.x += sin(uTime * 0.7 + ph) * 1.2 + uTime * 0.9 * uWind;
        p.z += cos(uTime * 0.5 + ph * 1.3) * 1.0 + uTime * 0.35 * uWind;
        vec3 origin = uCenter - vec3(B * 0.5, 4.0, B * 0.5);
        vec3 w = origin + vec3(mod(p.x - origin.x, B), p.y, mod(p.z - origin.z, B));
        vec4 mv = viewMatrix * vec4(w, 1.0);
        gl_Position = projectionMatrix * mv;
        float size = (0.06 + seed.w * 0.1) * uScale;
        gl_PointSize = min(size * 900.0 / -mv.z, 7.0 * uScale);
        float dist = -mv.z;
        vAlpha = smoothstep(1.0, 4.0, dist) * (1.0 - smoothstep(30.0, 60.0, dist));
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      varying float vAlpha;
      void main() {
        float a = texture2D(uMap, gl_PointCoord).a;
        gl_FragColor = vec4(vec3(0.85, 0.9, 1.0) * 1.1, a * vAlpha * 0.9);
      }`,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  return {
    points: pts,
    update(t, camPos, pixelRatio) {
      uniforms.uTime.value = t;
      uniforms.uCenter.value.copy(camPos);
      uniforms.uScale.value = pixelRatio;
    },
  };
}

uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform float uOpacity;

varying vec2 vUv;
varying vec3 vPosition;

void main() {
  // Create gradient based on position
  vec3 color = mix(uColor1, uColor2, vUv.y);

  // Add pulsing effect
  float pulse = sin(uTime * 2.0) * 0.1 + 0.9;
  color *= pulse;

  // Soft edges
  float alpha = smoothstep(0.0, 0.3, vUv.x) * smoothstep(1.0, 0.7, vUv.x);
  alpha *= smoothstep(0.0, 0.3, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
  alpha *= uOpacity;

  gl_FragColor = vec4(color, alpha);
}

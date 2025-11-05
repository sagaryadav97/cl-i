uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uResolution;
uniform float uScrollProgress;

varying vec2 vUv;

// Noise function for organic movement
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m;
  m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = vUv;

  // Create liquid distortion
  float noise1 = snoise(uv * 3.0 + uTime * 0.3);
  float noise2 = snoise(uv * 5.0 - uTime * 0.2);
  float noise3 = snoise(uv * 7.0 + uTime * 0.1);

  // Mouse interaction
  vec2 mouseEffect = (uMouse - uv) * 0.5;
  float mouseDist = length(mouseEffect);
  float mouseInfluence = smoothstep(0.5, 0.0, mouseDist);

  // Combine noises for liquid effect
  vec2 distortion = vec2(noise1, noise2) * 0.1;
  distortion += mouseEffect * mouseInfluence * 0.3;
  distortion += vec2(noise3) * 0.05 * sin(uScrollProgress * 3.14159);

  vec2 distortedUv = uv + distortion;

  // Create vibrant gradient colors (2024-2025 trend)
  vec3 color1 = vec3(0.6, 0.2, 1.0); // Purple
  vec3 color2 = vec3(0.2, 0.6, 1.0); // Blue
  vec3 color3 = vec3(1.0, 0.3, 0.6); // Pink
  vec3 color4 = vec3(0.3, 1.0, 0.8); // Cyan

  // Mix colors based on distorted UV and noise
  vec3 color = mix(color1, color2, distortedUv.x);
  color = mix(color, color3, distortedUv.y);
  color = mix(color, color4, (noise1 + 1.0) * 0.5);

  // Add scroll-based color shift
  color += vec3(sin(uScrollProgress * 3.14159)) * 0.2;

  // Add glow effect
  float glow = noise1 * 0.3 + noise2 * 0.2;
  color += glow * 0.3;

  // Vignette effect
  float vignette = smoothstep(1.2, 0.3, length(uv - 0.5));
  color *= vignette;

  gl_FragColor = vec4(color, 1.0);
}

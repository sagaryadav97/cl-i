uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uResolution;
uniform float uScrollProgress;

varying vec2 vUv;
varying vec3 vPosition;

// Optimized 2D noise - much faster than 3D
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
  vec2 screenUv = gl_FragCoord.xy / uResolution;

  float time = uTime * 0.1;

  // Optimized - only 3 noise layers instead of 6+
  float noise1 = snoise(uv * 2.0 + time);
  float noise2 = snoise(uv * 3.0 - time * 0.7);
  float noise3 = snoise(uv * 4.0 + time * 0.5);

  // Simple mouse interaction
  vec2 mouseDir = uMouse - screenUv;
  float mouseDist = length(mouseDir);
  float mouseEffect = smoothstep(0.5, 0.0, mouseDist) * 0.3;

  // Optimized distortion
  vec2 distortion = vec2(noise1, noise2) * 0.08;
  distortion += mouseDir * mouseEffect;

  vec2 distortedUv = uv + distortion;

  // Vibrant colors with smooth gradients
  vec3 color1 = vec3(0.45, 0.15, 0.85); // Purple
  vec3 color2 = vec3(0.15, 0.45, 0.95); // Blue
  vec3 color3 = vec3(0.95, 0.25, 0.55); // Pink
  vec3 color4 = vec3(0.25, 0.85, 0.75); // Cyan

  // Color mixing
  vec3 color = mix(color1, color2, distortedUv.x);
  color = mix(color, color3, distortedUv.y);
  color = mix(color, color4, noise3 * 0.5 + 0.5);

  // Scroll color shift
  float scrollEffect = sin(uScrollProgress * 3.14159);
  color += vec3(scrollEffect * 0.15);

  // Mouse glow
  color += mouseEffect * vec3(0.3, 0.4, 0.5);

  // Brightness
  color *= 1.1 + noise1 * 0.15;

  // Soft vignette
  float vignette = smoothstep(1.0, 0.3, length(screenUv - 0.5));
  color *= vignette * 0.9 + 0.1;

  gl_FragColor = vec4(color, 1.0);
}

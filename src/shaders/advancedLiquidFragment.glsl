uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uResolution;
uniform float uScrollProgress;
uniform float uIntensity;

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;

// Enhanced noise functions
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

// Fractal Brownian Motion for more complex patterns
float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;

  for(int i = 0; i < 6; i++) {
    value += amplitude * snoise(p * frequency);
    frequency *= 2.0;
    amplitude *= 0.5;
  }
  return value;
}

// Voronoi noise for cellular patterns
vec2 voronoi(vec2 x) {
  vec2 n = floor(x);
  vec2 f = fract(x);

  float minDist = 1.0;
  vec2 minPoint;

  for(int j = -1; j <= 1; j++) {
    for(int i = -1; i <= 1; i++) {
      vec2 b = vec2(float(i), float(j));
      vec2 r = b + vec2(
        snoise(n + b + uTime * 0.1),
        snoise(n + b + 100.0 + uTime * 0.1)
      ) * 0.5 - f;
      float d = length(r);
      if(d < minDist) {
        minDist = d;
        minPoint = r;
      }
    }
  }
  return vec2(minDist, 0.0);
}

void main() {
  vec2 uv = vUv;
  vec2 screenUv = gl_FragCoord.xy / uResolution;

  // Create multiple distortion layers
  float time = uTime * 0.15;

  // Layer 1: Large wave distortion
  float noise1 = fbm(uv * 2.0 + time);
  float noise2 = fbm(uv * 3.0 - time * 0.8);

  // Layer 2: Medium frequency distortion
  float noise3 = snoise(uv * 5.0 + time * 2.0);
  float noise4 = snoise(uv * 7.0 - time * 1.5);

  // Layer 3: High frequency detail
  float noise5 = fbm(uv * 10.0 + time * 3.0) * 0.5;

  // Voronoi cellular pattern
  vec2 voronoiPattern = voronoi(uv * 4.0 + time);

  // Mouse interaction with stronger influence
  vec2 mouseInfluence = (uMouse - screenUv) * 2.0;
  float mouseDist = length(mouseInfluence);
  float mouseEffect = smoothstep(0.8, 0.0, mouseDist);

  // Combine all distortions
  vec2 distortion = vec2(noise1, noise2) * 0.15;
  distortion += vec2(noise3, noise4) * 0.1;
  distortion += vec2(noise5) * 0.05;
  distortion += mouseInfluence * mouseEffect * 0.4;
  distortion += voronoiPattern * 0.08;

  // Scroll-based distortion
  float scrollWave = sin(uv.y * 10.0 + uScrollProgress * 6.28318) * 0.05;
  distortion += vec2(scrollWave, scrollWave * 0.5) * uScrollProgress;

  vec2 distortedUv = uv + distortion * uIntensity;

  // Create vibrant, flowing colors
  vec3 color1 = vec3(0.4, 0.1, 0.9);  // Deep Purple
  vec3 color2 = vec3(0.1, 0.4, 1.0);  // Blue
  vec3 color3 = vec3(1.0, 0.2, 0.5);  // Pink
  vec3 color4 = vec3(0.2, 0.9, 0.8);  // Cyan
  vec3 color5 = vec3(0.9, 0.3, 0.9);  // Magenta

  // Color mixing based on multiple noise layers
  vec3 color = mix(color1, color2, distortedUv.x);
  color = mix(color, color3, distortedUv.y);
  color = mix(color, color4, noise1 * 0.5 + 0.5);
  color = mix(color, color5, noise3 * 0.5 + 0.5);

  // Add voronoi-based color variation
  color = mix(color, color5, voronoiPattern.x * 0.3);

  // Scroll-based color shift
  float scrollHue = uScrollProgress * 3.14159;
  vec3 scrollColor = vec3(
    sin(scrollHue) * 0.5 + 0.5,
    sin(scrollHue + 2.094) * 0.5 + 0.5,
    sin(scrollHue + 4.189) * 0.5 + 0.5
  );
  color = mix(color, scrollColor, uScrollProgress * 0.3);

  // Add dynamic brightness variations
  float brightness = (noise1 + noise2 + noise3) * 0.2 + 0.8;
  color *= brightness;

  // Mouse interaction glow
  vec3 glowColor = vec3(1.0, 0.8, 0.95);
  color = mix(color, glowColor, mouseEffect * 0.4);

  // Enhanced fresnel effect for depth
  vec3 viewDirection = normalize(cameraPosition - vPosition);
  float fresnel = pow(1.0 - abs(dot(viewDirection, vNormal)), 3.0);
  color += fresnel * vec3(0.3, 0.5, 0.8) * 0.5;

  // Vignette with liquid edge
  float vignette = smoothstep(1.5, 0.2, length(screenUv - 0.5));
  float liquidEdge = fbm(screenUv * 8.0 + time) * 0.3 + 0.7;
  vignette *= liquidEdge;
  color *= vignette;

  // Color grading for vibrancy
  color = pow(color, vec3(0.9));
  color = color * 1.2;

  gl_FragColor = vec4(color, 1.0);
}

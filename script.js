const projects = [
  {
    title: "长亭 AI 技术矩阵能力营销",
    meta: "2024.09 - 2026.03 / 营销负责人",
    summary: "0-1 搭建长亭 AI 安全技术品牌体系，将 AI 技术能力转化为可传播、可销售、可商业化的市场表达。",
    tags: ["AI Marketing", "AI 安全", "技术品牌", "GTM"],
    actions: [
      "输出公司完整 AI 能力图谱",
      "运营 AI 技术内容自媒体矩阵",
      "完成 AI 安全解决方案的商业化包装",
      "利用 AI 工具批量生成技术内容",
      "策划 10+ 场 AI 安全主题技术沙龙"
    ],
    results: ["0-1 搭建 AI 安全技术品牌体系", "相关技术内容累计曝光超 10 万次"]
  },
  {
    title: "长亭雷池社区版产品营销增长",
    meta: "2025.10 - 至今 / 运营负责人",
    summary: "围绕社区版产品搭建私域转化和数据考核体系，通过 AI Agent 提升社群响应与商机跟进效率。",
    tags: ["增长营销", "私域运营", "AI Agent", "SMB 转化"],
    actions: ["搭建私域全链路数据考核体系", "利用 AI Agent 完善社群问答知识库", "建立商机跟进流程", "统筹 2026 新年促销活动"],
    results: ["整体 SMB 数据同比增长 100%", "活动当月营收较 2025 年同月增长 168.64%", "实现社区版产品营收突破性增长"]
  },
  {
    title: "长亭下一代 WAF GTM 产品营销",
    meta: "2020.06 - 2025.06 / 产品营销负责人",
    summary: "负责核心战略产品雷池 WAF 的全生命周期 GTM，推动产品从技术能力走向行业头部品牌。",
    tags: ["GTM", "产品营销", "WAF", "安全产品商业化"],
    actions: ["迭代产品商业化物料", "落地技术发布会", "输出 50+ 篇技术稿件", "完成 10+ 项行业奖项与报告申报"],
    results: ["推动产品进入 IDC 中国硬件 WAF 市场份额报告", "2022 年 0 预算国内第四", "2025 年国内第一", "打造业内 TOP 级技术影响力品牌"]
  },
  {
    title: "公司级 HW 及攻防能力品牌传播",
    meta: "2020.10 - 2023.10 / 总负责人",
    summary: "将公司攻防技术能力沉淀为报告、内容和线索资产，强化技术品牌壁垒并获取高价值目标客户。",
    tags: ["品牌传播", "技术内容", "高价值线索", "安全攻防"],
    actions: ["主导 HW 核心技术能力报告编写", "负责全渠道传播和线下发放", "累计输出内容 15 万+ 字"],
    results: ["报告全平台累计传播量超 10 万+", "线下累计发放 3 万+ 册", "累计获取高价值 ML 线索 8000+"]
  },
  {
    title: "浙江一朵云 WAF 项目",
    meta: "2022.10 - 2023.02 / 方案内容负责人",
    summary: "通过专业技术方案和内容包装，支撑长亭 WAF 与浙江一朵云框架续签项目顺利推进。",
    tags: ["解决方案", "售前支持", "技术表达", "WAF"],
    actions: ["融合云平台架构与 WAF 技术架构", "完成技术方案解构表达", "进行数据可视化与内容包装", "输出 30+ 页项目交流 PPT"],
    results: ["为项目续签提供核心技术方案支撑", "保障客户交流和投标流程顺利推进"]
  }
];

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const flowImages = [
  "assets/flow-marble-blue-pink.png",
  "assets/flow-marble-blue-purple.png",
  "assets/flow-marble-pink-gold.png",
  "assets/flow-marble-purple-pink.png"
];

function hexToVec3(hex) {
  const normalized = hex.replace("#", "");
  return [
    parseInt(normalized.slice(0, 2), 16) / 255,
    parseInt(normalized.slice(2, 4), 16) / 255,
    parseInt(normalized.slice(4, 6), 16) / 255
  ];
}

function initSoftAurora(container, options = {}) {
  const settings = {
    speed: 0.36,
    scale: 1.35,
    brightness: 0.92,
    color1: "#9ff2fc",
    color2: "#8579ec",
    noiseFrequency: 2.1,
    noiseAmplitude: 0.85,
    bandHeight: 0.52,
    bandSpread: 0.95,
    octaveDecay: 0.18,
    layerOffset: 0.58,
    colorSpeed: 0.7,
    enableMouseInteraction: true,
    mouseInfluence: 0.12,
    ...options
  };

  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false
  });

  if (!gl) return;

  container.appendChild(canvas);
  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const vertexShader = `
    attribute vec2 uv;
    attribute vec2 position;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;

  const fragmentShader = `
    precision highp float;

    uniform float uTime;
    uniform vec3 uResolution;
    uniform float uSpeed;
    uniform float uScale;
    uniform float uBrightness;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    uniform float uNoiseFreq;
    uniform float uNoiseAmp;
    uniform float uBandHeight;
    uniform float uBandSpread;
    uniform float uOctaveDecay;
    uniform float uLayerOffset;
    uniform float uColorSpeed;
    uniform vec2 uMouse;
    uniform float uMouseInfluence;
    uniform bool uEnableMouse;

    #define TAU 6.28318

    vec3 gradientHash(vec3 p) {
      p = vec3(
        dot(p, vec3(127.1, 311.7, 234.6)),
        dot(p, vec3(269.5, 183.3, 198.3)),
        dot(p, vec3(169.5, 283.3, 156.9))
      );
      vec3 h = fract(sin(p) * 43758.5453123);
      float phi = acos(2.0 * h.x - 1.0);
      float theta = TAU * h.y;
      return vec3(cos(theta) * sin(phi), sin(theta) * cos(phi), cos(phi));
    }

    float quinticSmooth(float t) {
      float t2 = t * t;
      float t3 = t * t2;
      return 6.0 * t3 * t2 - 15.0 * t2 * t2 + 10.0 * t3;
    }

    vec3 cosineGradient(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
      return a + b * cos(TAU * (c * t + d));
    }

    float perlin3D(float amplitude, float frequency, float px, float py, float pz) {
      float x = px * frequency;
      float y = py * frequency;
      float fx = floor(x); float fy = floor(y); float fz = floor(pz);
      float cx = ceil(x);  float cy = ceil(y);  float cz = ceil(pz);
      vec3 g000 = gradientHash(vec3(fx, fy, fz));
      vec3 g100 = gradientHash(vec3(cx, fy, fz));
      vec3 g010 = gradientHash(vec3(fx, cy, fz));
      vec3 g110 = gradientHash(vec3(cx, cy, fz));
      vec3 g001 = gradientHash(vec3(fx, fy, cz));
      vec3 g101 = gradientHash(vec3(cx, fy, cz));
      vec3 g011 = gradientHash(vec3(fx, cy, cz));
      vec3 g111 = gradientHash(vec3(cx, cy, cz));
      float d000 = dot(g000, vec3(x - fx, y - fy, pz - fz));
      float d100 = dot(g100, vec3(x - cx, y - fy, pz - fz));
      float d010 = dot(g010, vec3(x - fx, y - cy, pz - fz));
      float d110 = dot(g110, vec3(x - cx, y - cy, pz - fz));
      float d001 = dot(g001, vec3(x - fx, y - fy, pz - cz));
      float d101 = dot(g101, vec3(x - cx, y - fy, pz - cz));
      float d011 = dot(g011, vec3(x - fx, y - cy, pz - cz));
      float d111 = dot(g111, vec3(x - cx, y - cy, pz - cz));
      float sx = quinticSmooth(x - fx);
      float sy = quinticSmooth(y - fy);
      float sz = quinticSmooth(pz - fz);
      float lx00 = mix(d000, d100, sx);
      float lx10 = mix(d010, d110, sx);
      float lx01 = mix(d001, d101, sx);
      float lx11 = mix(d011, d111, sx);
      float ly0 = mix(lx00, lx10, sy);
      float ly1 = mix(lx01, lx11, sy);
      return amplitude * mix(ly0, ly1, sz);
    }

    float auroraGlow(float t, vec2 shift) {
      vec2 uv = gl_FragCoord.xy / uResolution.y;
      uv += shift;
      float noiseVal = 0.0;
      float freq = uNoiseFreq;
      float amp = uNoiseAmp;
      vec2 samplePos = uv * uScale;
      for (float i = 0.0; i < 3.0; i += 1.0) {
        noiseVal += perlin3D(amp, freq, samplePos.x, samplePos.y, t);
        amp *= uOctaveDecay;
        freq *= 2.0;
      }
      float yBand = uv.y * 10.0 - uBandHeight * 10.0;
      return 0.3 * max(exp(uBandSpread * (1.0 - 1.1 * abs(noiseVal + yBand))), 0.0);
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / uResolution.xy;
      float t = uSpeed * 0.4 * uTime;
      vec2 shift = vec2(0.0);
      if (uEnableMouse) {
        shift = (uMouse - 0.5) * uMouseInfluence;
      }
      vec3 col = vec3(0.0);
      col += 0.99 * auroraGlow(t, shift) * cosineGradient(uv.x + uTime * uSpeed * 0.2 * uColorSpeed, vec3(0.5), vec3(0.5), vec3(1.0), vec3(0.3, 0.20, 0.20)) * uColor1;
      col += 0.99 * auroraGlow(t + uLayerOffset, shift) * cosineGradient(uv.x + uTime * uSpeed * 0.1 * uColorSpeed, vec3(0.5), vec3(0.5), vec3(2.0, 1.0, 0.0), vec3(0.5, 0.20, 0.25)) * uColor2;
      col *= uBrightness;
      float alpha = clamp(length(col), 0.0, 0.78);
      gl_FragColor = vec4(col, alpha);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader));
    }
    return shader;
  }

  const program = gl.createProgram();
  gl.attachShader(program, compileShader(gl.VERTEX_SHADER, vertexShader));
  gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, fragmentShader));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program));
  }
  gl.useProgram(program);

  const vertices = new Float32Array([
    -1, -1, 0, 0,
    3, -1, 2, 0,
    -1, 3, 0, 2
  ]);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

  const stride = 4 * Float32Array.BYTES_PER_ELEMENT;
  const positionLocation = gl.getAttribLocation(program, "position");
  const uvLocation = gl.getAttribLocation(program, "uv");
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, stride, 0);
  gl.enableVertexAttribArray(uvLocation);
  gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, stride, 2 * Float32Array.BYTES_PER_ELEMENT);

  const uniforms = Object.fromEntries(
    [
      "uTime",
      "uResolution",
      "uSpeed",
      "uScale",
      "uBrightness",
      "uColor1",
      "uColor2",
      "uNoiseFreq",
      "uNoiseAmp",
      "uBandHeight",
      "uBandSpread",
      "uOctaveDecay",
      "uLayerOffset",
      "uColorSpeed",
      "uMouse",
      "uMouseInfluence",
      "uEnableMouse"
    ].map((name) => [name, gl.getUniformLocation(program, name)])
  );

  let currentMouse = [0.5, 0.5];
  let targetMouse = [0.5, 0.5];
  let frameId = 0;
  let isVisible = true;

  function resize() {
    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform3f(uniforms.uResolution, canvas.width, canvas.height, canvas.width / canvas.height);
  }

  function handleMouseMove(event) {
    if (!settings.enableMouseInteraction) return;
    const rect = container.getBoundingClientRect();
    targetMouse = [
      (event.clientX - rect.left) / rect.width,
      1 - (event.clientY - rect.top) / rect.height
    ];
  }

  function handleMouseLeave() {
    targetMouse = [0.5, 0.5];
  }

  function render(time) {
    if (!isVisible) {
      frameId = 0;
      return;
    }
    frameId = requestAnimationFrame(render);
    gl.clear(gl.COLOR_BUFFER_BIT);
    currentMouse[0] += 0.05 * (targetMouse[0] - currentMouse[0]);
    currentMouse[1] += 0.05 * (targetMouse[1] - currentMouse[1]);
    gl.uniform1f(uniforms.uTime, time * 0.001);
    gl.uniform1f(uniforms.uSpeed, settings.speed);
    gl.uniform1f(uniforms.uScale, settings.scale);
    gl.uniform1f(uniforms.uBrightness, settings.brightness);
    gl.uniform3fv(uniforms.uColor1, hexToVec3(settings.color1));
    gl.uniform3fv(uniforms.uColor2, hexToVec3(settings.color2));
    gl.uniform1f(uniforms.uNoiseFreq, settings.noiseFrequency);
    gl.uniform1f(uniforms.uNoiseAmp, settings.noiseAmplitude);
    gl.uniform1f(uniforms.uBandHeight, settings.bandHeight);
    gl.uniform1f(uniforms.uBandSpread, settings.bandSpread);
    gl.uniform1f(uniforms.uOctaveDecay, settings.octaveDecay);
    gl.uniform1f(uniforms.uLayerOffset, settings.layerOffset);
    gl.uniform1f(uniforms.uColorSpeed, settings.colorSpeed);
    gl.uniform2f(uniforms.uMouse, currentMouse[0], currentMouse[1]);
    gl.uniform1f(uniforms.uMouseInfluence, settings.mouseInfluence);
    gl.uniform1i(uniforms.uEnableMouse, settings.enableMouseInteraction ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    isVisible = !document.hidden;
    if (isVisible && !frameId) render(performance.now());
  });
  container.addEventListener("mousemove", handleMouseMove);
  container.addEventListener("mouseleave", handleMouseLeave);
  resize();
  render(0);

  return () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
    window.removeEventListener("resize", resize);
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseLeave);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
}

function hexToRgb(hex) {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return match
    ? [parseInt(match[1], 16) / 255, parseInt(match[2], 16) / 255, parseInt(match[3], 16) / 255]
    : [1, 1, 1];
}

function originToFlip(origin) {
  switch (origin) {
    case "top-left":
      return [1, 0];
    case "bottom-right":
      return [0, 1];
    case "bottom-left":
      return [1, 1];
    default:
      return [0, 0];
  }
}

function getCenterOfElement(element) {
  const { width, height } = element.getBoundingClientRect();
  return [width / 2, height / 2];
}

function getEdgeProximity(element, x, y) {
  const [cx, cy] = getCenterOfElement(element);
  const dx = x - cx;
  const dy = y - cy;
  let kx = Infinity;
  let ky = Infinity;
  if (dx !== 0) kx = cx / Math.abs(dx);
  if (dy !== 0) ky = cy / Math.abs(dy);
  return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
}

function getCursorAngle(element, x, y) {
  const [cx, cy] = getCenterOfElement(element);
  const dx = x - cx;
  const dy = y - cy;
  if (dx === 0 && dy === 0) return 0;
  const radians = Math.atan2(dy, dx);
  let degrees = radians * (180 / Math.PI) + 90;
  if (degrees < 0) degrees += 360;
  return degrees;
}

function initBorderGlow(card) {
  function updateFromPointer(event) {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const edge = getEdgeProximity(card, x, y);
    const angle = getCursorAngle(card, x, y);
    card.style.setProperty("--edge-proximity", `${(edge * 100).toFixed(3)}`);
    card.style.setProperty("--cursor-angle", `${angle.toFixed(3)}deg`);
  }

  card.addEventListener("pointermove", updateFromPointer);
  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--edge-proximity", "0");
  });

  card.classList.add("sweep-active");
  card.style.setProperty("--edge-proximity", "62");
  card.style.setProperty("--cursor-angle", "145deg");
  window.setTimeout(() => {
    card.classList.remove("sweep-active");
    card.style.setProperty("--edge-proximity", "0");
  }, 1600);
}

function initSideRays(container, options = {}) {
  const settings = {
    speed: 1.35,
    rayColor1: "#9ff2fc",
    rayColor2: "#8579ec",
    intensity: 1.15,
    spread: 1.55,
    origin: "top-right",
    tilt: -8,
    saturation: 1.25,
    blend: 0.72,
    falloff: 1.85,
    opacity: 0.72,
    ...options
  };

  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false });
  if (!gl) return;

  container.appendChild(canvas);
  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const vertexShader = `
    attribute vec2 position;
    void main() {
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;

  const fragmentShader = `
    precision highp float;

    uniform float iTime;
    uniform vec2 iResolution;
    uniform float iSpeed;
    uniform vec3 iRayColor1;
    uniform vec3 iRayColor2;
    uniform float iIntensity;
    uniform float iSpread;
    uniform float iFlipX;
    uniform float iFlipY;
    uniform float iTilt;
    uniform float iSaturation;
    uniform float iBlend;
    uniform float iFalloff;
    uniform float iOpacity;

    float rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord, float seedA, float seedB, float speed) {
      vec2 sourceToCoord = coord - raySource;
      float cosAngle = dot(normalize(sourceToCoord), rayRefDirection);
      return clamp(
        (0.45 + 0.15 * sin(cosAngle * seedA + iTime * speed)) +
        (0.3 + 0.2 * cos(-cosAngle * seedB + iTime * speed)),
        0.0, 1.0) *
        clamp((iResolution.x - length(sourceToCoord)) / iResolution.x, 0.5, 1.0);
    }

    void main() {
      vec2 fragCoord = gl_FragCoord.xy;
      if (iFlipX > 0.5) fragCoord.x = iResolution.x - fragCoord.x;
      if (iFlipY > 0.5) fragCoord.y = iResolution.y - fragCoord.y;

      vec2 coord = vec2(fragCoord.x, iResolution.y - fragCoord.y);
      vec2 rayPos = vec2(iResolution.x * 1.1, -0.5 * iResolution.y);

      float tiltRad = iTilt * 3.14159265 / 180.0;
      float cs = cos(tiltRad);
      float sn = sin(tiltRad);
      vec2 rel = coord - rayPos;
      vec2 tiltedCoord = vec2(rel.x * cs - rel.y * sn, rel.x * sn + rel.y * cs) + rayPos;

      float halfSpread = iSpread * 0.275;
      vec2 rayRefDir1 = normalize(vec2(cos(0.785398 + halfSpread), sin(0.785398 + halfSpread)));
      vec2 rayRefDir2 = normalize(vec2(cos(0.785398 - halfSpread), sin(0.785398 - halfSpread)));

      vec4 rays1 = vec4(iRayColor1, 1.0) * rayStrength(rayPos, rayRefDir1, tiltedCoord, 36.2214, 21.11349, iSpeed);
      vec4 rays2 = vec4(iRayColor2, 1.0) * rayStrength(rayPos, rayRefDir2, tiltedCoord, 22.3991, 18.0234, iSpeed * 0.2);
      vec4 color = rays1 * (1.0 - iBlend) * 0.9 + rays2 * iBlend * 0.9;

      float distanceToLight = length(fragCoord.xy - vec2(rayPos.x, iResolution.y - rayPos.y)) / iResolution.y;
      float brightness = iIntensity * 0.4 / pow(max(distanceToLight, 0.001), iFalloff);
      color.rgb *= brightness;

      float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
      color.rgb = mix(vec3(gray), color.rgb, iSaturation);
      color.a = max(color.r, max(color.g, color.b)) * iOpacity;
      gl_FragColor = color;
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader));
    }
    return shader;
  }

  const program = gl.createProgram();
  gl.attachShader(program, compileShader(gl.VERTEX_SHADER, vertexShader));
  gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, fragmentShader));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program));
  }
  gl.useProgram(program);

  const vertices = new Float32Array([-1, -1, 3, -1, -1, 3]);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  const positionLocation = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  const uniforms = Object.fromEntries(
    [
      "iTime",
      "iResolution",
      "iSpeed",
      "iRayColor1",
      "iRayColor2",
      "iIntensity",
      "iSpread",
      "iFlipX",
      "iFlipY",
      "iTilt",
      "iSaturation",
      "iBlend",
      "iFalloff",
      "iOpacity"
    ].map((name) => [name, gl.getUniformLocation(program, name)])
  );
  const [flipX, flipY] = originToFlip(settings.origin);

  function resize() {
    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniforms.iResolution, canvas.width, canvas.height);
  }

  let frameId = 0;
  let isVisible = true;
  function render(time) {
    if (!isVisible) {
      frameId = 0;
      return;
    }
    frameId = requestAnimationFrame(render);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uniforms.iTime, time * 0.001);
    gl.uniform1f(uniforms.iSpeed, settings.speed);
    gl.uniform3fv(uniforms.iRayColor1, hexToRgb(settings.rayColor1));
    gl.uniform3fv(uniforms.iRayColor2, hexToRgb(settings.rayColor2));
    gl.uniform1f(uniforms.iIntensity, settings.intensity);
    gl.uniform1f(uniforms.iSpread, settings.spread);
    gl.uniform1f(uniforms.iFlipX, flipX);
    gl.uniform1f(uniforms.iFlipY, flipY);
    gl.uniform1f(uniforms.iTilt, settings.tilt);
    gl.uniform1f(uniforms.iSaturation, settings.saturation);
    gl.uniform1f(uniforms.iBlend, settings.blend);
    gl.uniform1f(uniforms.iFalloff, settings.falloff);
    gl.uniform1f(uniforms.iOpacity, settings.opacity);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    isVisible = !document.hidden;
    if (isVisible && !frameId) render(performance.now());
  });
  resize();
  render(0);

  return () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
    window.removeEventListener("resize", resize);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
}

const elements = {
  tabs: Array.from(document.querySelectorAll(".project-tab")),
  meta: document.querySelector("#projectMeta"),
  title: document.querySelector("#projectTitle"),
  summary: document.querySelector("#projectSummary"),
  tags: document.querySelector("#projectTags"),
  actions: document.querySelector("#projectActions"),
  results: document.querySelector("#projectResults")
};

function getClosestVerticalEdge(event, element) {
  const rect = element.getBoundingClientRect();
  const y = event.clientY - rect.top;
  return y < rect.height / 2 ? "top" : "bottom";
}

function createFlowPart(text, imageUrl) {
  const part = document.createElement("span");
  part.className = "project-flow-part";

  const textNode = document.createElement("span");
  textNode.className = "project-flow-text";
  textNode.textContent = text;

  const image = document.createElement("span");
  image.className = "project-flow-image";
  image.style.setProperty("--flow-image", `url("${imageUrl}")`);
  image.setAttribute("aria-hidden", "true");

  part.append(textNode, image);
  return part;
}

function initProjectFlow(tab) {
  const label = document.createElement("span");
  label.className = "project-tab-label";
  label.textContent = tab.textContent.trim();

  const flow = document.createElement("span");
  flow.className = "project-flow";
  flow.setAttribute("aria-hidden", "true");

  const inner = document.createElement("span");
  inner.className = "project-flow-inner";

  const project = projects[Number(tab.dataset.project)];
  const projectIndex = Number(tab.dataset.project) || 0;
  const marqueeText = project?.title || label.textContent;
  for (let index = 0; index < 6; index += 1) {
    const imageUrl = flowImages[(projectIndex + index) % flowImages.length];
    inner.appendChild(createFlowPart(marqueeText, imageUrl));
  }

  flow.appendChild(inner);
  tab.replaceChildren(label, flow);

  tab.addEventListener("pointerenter", (event) => {
    const edge = getClosestVerticalEdge(event, tab);
    tab.style.setProperty("--flow-enter-y", edge === "top" ? "-101%" : "101%");
    tab.style.setProperty("--flow-inner-y", edge === "top" ? "101%" : "-101%");
    tab.classList.add("flow-active");
  });

  tab.addEventListener("pointerleave", (event) => {
    const edge = getClosestVerticalEdge(event, tab);
    tab.style.setProperty("--flow-enter-y", edge === "top" ? "-101%" : "101%");
    tab.style.setProperty("--flow-inner-y", edge === "top" ? "101%" : "-101%");
    tab.classList.remove("flow-active");
  });
}

function renderProject(index) {
  const project = projects[index];
  if (!project) return;

  elements.meta.textContent = project.meta;
  elements.title.textContent = project.title;
  elements.summary.textContent = project.summary;
  elements.tags.replaceChildren(...project.tags.map((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    return span;
  }));
  elements.actions.replaceChildren(...project.actions.map((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));
  elements.results.replaceChildren(...project.results.map((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));

  elements.tabs.forEach((tab, tabIndex) => {
    const isActive = tabIndex === index;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.setAttribute("tabindex", isActive ? "0" : "-1");
    if (isActive) {
      document.querySelector("#projectPanel")?.setAttribute("aria-labelledby", tab.id);
    }
  });
}

elements.tabs.forEach(initProjectFlow);

elements.tabs.forEach((tab) => {
  tab.addEventListener("click", () => renderProject(Number(tab.dataset.project)));
  tab.addEventListener("keydown", (event) => {
    const currentIndex = elements.tabs.indexOf(tab);
    const lastIndex = elements.tabs.length - 1;
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    } else {
      return;
    }

    event.preventDefault();
    renderProject(nextIndex);
    elements.tabs[nextIndex].focus();
  });
});

renderProject(0);

function initPortfolioGallery() {
  const grid = document.querySelector("[data-portfolio-grid]");
  const lightbox = document.querySelector("[data-portfolio-lightbox]");
  if (!grid || !lightbox) return;

  const lightboxImage = lightbox.querySelector("img");
  const lightboxTitle = lightbox.querySelector("figcaption strong");
  const lightboxSubtitle = lightbox.querySelector("figcaption span");
  const closeButton = lightbox.querySelector(".portfolio-lightbox-close");
  let lastFocusedElement = null;

  grid.querySelectorAll(".portfolio-card").forEach((card) => {
    const accent = card.dataset.accent || "#8579ec";
    card.style.setProperty("--card-accent", accent);

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    });
  });

  grid.addEventListener("pointermove", (event) => {
    const rect = grid.getBoundingClientRect();
    grid.style.setProperty("--portfolio-x", `${event.clientX - rect.left}px`);
    grid.style.setProperty("--portfolio-y", `${event.clientY - rect.top}px`);
  });

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  function openLightbox(button) {
    const card = button.closest(".portfolio-card");
    const image = button.querySelector("img");
    if (!card || !image) return;

    lastFocusedElement = button;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxTitle.textContent = card.dataset.title || image.alt;
    lightboxSubtitle.textContent = card.dataset.subtitle || "";
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    closeButton.focus();
  }

  grid.querySelectorAll(".portfolio-open").forEach((button) => {
    button.addEventListener("click", () => openLightbox(button));
  });

  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

initPortfolioGallery();

if ("IntersectionObserver" in window && !reduceMotionQuery.matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
} else {
  document.querySelectorAll(".reveal").forEach((node) => node.classList.add("visible"));
}

const auroraContainer = document.querySelector("[data-soft-aurora]");
if (auroraContainer && !reduceMotionQuery.matches) {
  initSoftAurora(auroraContainer);
}

if (!reduceMotionQuery.matches) {
  document.querySelectorAll(".section-block").forEach((section, index) => {
    const container = document.createElement("div");
    container.className = "side-rays-container";
    container.setAttribute("aria-hidden", "true");
    section.prepend(container);
    initSideRays(container, {
      speed: 1.05 + index * 0.12,
      origin: index % 2 === 0 ? "top-right" : "top-left",
      tilt: index % 2 === 0 ? -8 : 8,
      blend: 0.68,
      opacity: 0.58,
      intensity: 0.95
    });
  });
}

if (!reduceMotionQuery.matches) {
  document.querySelectorAll(".capability-card.border-glow-card").forEach(initBorderGlow);
}

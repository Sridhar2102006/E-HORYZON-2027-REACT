import { useEffect } from 'react';

export function ParticleBackground({ heroRef, introRef, lightCanvasRef, sceneCanvasRef, paused }) {
  useEffect(() => {
    const canvas = sceneCanvasRef.current;
    const lights = lightCanvasRef.current;
    const hero = heroRef.current;
    const intro = introRef.current;
    if (!canvas || !lights || !hero || !intro) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isPaused = paused || reduced;
    let time = 0;
    let last = performance.now();
    let frame = 0;
    let pointer = [0.5, 0.5];
    let smoothed = [0.5, 0.5];
    let active = 0;
    let down = 0;
    let pulse = 0;

    function update(e) {
      const r = hero.getBoundingClientRect();
      pointer = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height];
      active = 1;
      if (!isPaused && !reduced) {
        intro.style.setProperty('--tiltx', (pointer[1] - 0.5) * 5 + 'deg');
        intro.style.setProperty('--tilty', (pointer[0] - 0.5) * 7 + 'deg');
      }
    }

    function onPointerDown(e) {
      if (e.target.closest('a,button')) return;
      update(e);
      down = 1;
      pulse = 1;
    }

    function release() {
      down = 0;
      active = 0;
      pointer = [0.5, 0.5];
      intro.style.setProperty('--tiltx', '0deg');
      intro.style.setProperty('--tilty', '0deg');
    }

    hero.addEventListener('pointermove', update, { passive: true });
    hero.addEventListener('pointerdown', onPointerDown, { passive: true });
    hero.addEventListener('pointerleave', release);
    hero.addEventListener('pointerup', release);
    hero.addEventListener('pointercancel', release);

    const lg = lights.getContext('2d');
    let W = 1;
    let H = 1;
    const soft = document.createElement('canvas');
    soft.width = 48;
    soft.height = 48;
    const sg = soft.getContext('2d');
    const sr = sg.createRadialGradient(24, 24, 0, 24, 24, 24);
    sr.addColorStop(0, 'rgba(255,244,195,1)');
    sr.addColorStop(0.13, 'rgba(255,201,83,.85)');
    sr.addColorStop(0.35, 'rgba(246,143,21,.27)');
    sr.addColorStop(1, 'rgba(235,124,9,0)');
    sg.fillStyle = sr;
    sg.fillRect(0, 0, 48, 48);

    const sparks = Array.from({ length: window.innerWidth < 700 ? 1450 : 3000 }, () => ({
      u: Math.random(),
      v: Math.random(),
      r: Math.random(),
      kind: Math.random() < 0.68 ? 0 : 1,
      dx: 0,
      dy: 0
    }));

    function lightDraw() {
      if (!lg) return;
      lg.clearRect(0, 0, W, H);
      lg.globalCompositeOperation = 'lighter';
      const phase = time * 0.3;
      function xy(u, k, v) {
        const x = (u * 1.52 - 0.26) * W;
        const base = k === 0 ? 0.82 : 0.12;
        const a = u * 7.0 + phase + k * 1.6;
        const z = 0.6 + 0.4 * Math.sin(a + v * 4);
        const y = H * (base + Math.sin(a) * (0.17 + 0.05 * v) + Math.sin(a * 1.7 + v * 3) * 0.065 + (v - 0.5) * (0.12 + 0.08 * z));
        return [x, y, z];
      }
      for (let k = 0; k < 2; k++) {
        for (let n = 0; n < 19; n++) {
          const v = n / 18;
          lg.beginPath();
          for (let i = 0; i <= 110; i++) {
            const [x, y] = xy(i / 110, k, v);
            if (i === 0) lg.moveTo(x, y);
            else lg.lineTo(x, y);
          }
          lg.strokeStyle = 'rgba(230,151,27,' + (n % 6 === 0 ? 0.15 : 0.055) + ')';
          lg.lineWidth = n % 6 === 0 ? 1.45 : 0.7;
          lg.stroke();
        }
      }
      for (const p of sparks) {
        const u = (p.u + time * (0.008 + p.r * 0.006)) % 1;
        let [x, y, z] = xy(u, p.kind, p.v);
        const dx = x - pointer[0] * W;
        const dy = y - (1 - pointer[1]) * H;
        const dist = Math.hypot(dx, dy);
        const rad = down ? Math.min(W, H) * 0.2 : Math.min(W, H) * 0.2 * 0.65;
        const f = active && dist < rad && dist > 0 ? (1 - dist / rad) * (down ? 70 : 32) : 0;
        p.dx += ((f * dx) / (dist || 1) - p.dx) * 0.08;
        p.dy += ((f * dy) / (dist || 1) - p.dy) * 0.08;
        x += p.dx;
        y += p.dy;
        const brightness = 0.22 + 0.78 * Math.pow(Math.abs(Math.sin(u * 12 + p.v * 3 + phase)), 3);
        const center = Math.exp(-Math.pow((x / W - 0.5) * 3.4, 2) - Math.pow((y / H - 0.48) * 4.5, 2));
        lg.globalAlpha = (0.4 + 0.6 * p.r) * brightness * (1 - center * 0.87);
        const r = (1.1 + p.r * p.r * 4.8) * (0.65 + 0.6 * z);
        lg.drawImage(soft, x - r * 2, y - r * 2, r * 4, r * 4);
      }
      lg.globalAlpha = 1;
      lg.globalCompositeOperation = 'source-over';
    }

    let gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
    let program;
    let buf;
    let loc;
    let count;
    let ratio = 1;

    const vs = `
precision highp float;
attribute vec4 seed;
uniform float clock;
uniform vec2 pointer;
uniform vec2 tilt;
uniform vec2 viewport;
uniform float force;
uniform float burst;
uniform float scale;
varying vec3 color;
varying float alpha;
varying float sheen;
void main(){
 float kind=floor(seed.w*4.0);
 float u=fract(seed.x+clock*(0.006+0.006*seed.z));
 float v=seed.y;
 float s=seed.z;
 float a=u*6.2831853+clock*0.55;
 vec3 p=vec3(0.0);
 float offset=(v-.5);
 if(kind<2.0){
  float phi=a*1.17+kind*2.7;
  float strand=sin(phi*1.6+offset*4.0);
  float ribbon=sin(phi+0.7*sin(phi*2.3))*0.22;
  p.x=(u-.5)*3.35 + .21*sin(phi*1.8+v*3.0);
  p.y=(kind<1.0?-.69:.78)+ribbon+(.16+.13*sin(phi*2.4))*offset+strand*.035;
  p.z=.54*cos(phi+offset*3.6)+.22*sin(u*10.0+clock)+offset*.33;
 }else if(kind<3.0){
  float theta=u*6.2831853+clock*.18;
  float r=sqrt(v)*.93;
  p.x=.92+r*cos(theta)+.12*sin(theta*3.0);
  p.y=-.63+r*sin(theta)*.54;
  p.z=.4*cos(theta+v*9.0)+(s-.5)*.95;
 }else{
  p.x=(u-.5)*3.1;
  p.y=(v-.5)*1.9;
  p.z=(s-.5)*1.2;
 }
 float aspect=viewport.x/viewport.y;
 float perspective=1.0/(1.75-p.z*.55);
 vec2 projected=vec2(p.x*perspective,p.y*perspective*1.9);
 if(aspect<1.0){projected.x*=1.15;projected.y*=.88;}
 projected+=tilt*p.z*.10;
 vec2 m=pointer*2.0-1.0;
 vec2 d=projected-m;
 d.x*=aspect;
 float dist=length(d);
 float ripple=exp(-abs(dist-(1.0-burst)*.8)*30.0)*burst;
 vec2 vortex=vec2(-d.y,d.x);
 vec2 impulse=(d*.11+vortex*.055)/(dist+.08);
 projected+=vec2(impulse.x/aspect,impulse.y)*exp(-dist*dist*11.0)*(force+2.0*ripple);
 float center=exp(-dot(projected*vec2(1.30,2.3),projected*vec2(1.30,2.3)));
 float light=.35+.65*pow(abs(sin(a*2.2+v*11.0)),5.0);
 sheen=light;
 float luminous=pow(seed.z,6.0);
 color=mix(vec3(.80,.32,.018),vec3(1.,.85,.36),.24+.76*light);
 color=mix(color,vec3(1.,.96,.76),luminous*.66);
 alpha=(kind<2.0?.46:kind<3.0?.26:.12)*(.38+light*.62)*(1.0-center*.84);
 alpha*=.65+.60*perspective;
 gl_Position=vec4(projected,p.z*.1,1.0);
 gl_PointSize=clamp((.65+2.7*luminous+0.85*perspective)*scale*(kind<3.0?1.1:.7),1.0,10.0);
}`;
    const fs = `
precision mediump float;
varying vec3 color;
varying float alpha;
varying float sheen;
void main(){
 vec2 d=gl_PointCoord-.5;
 float r=length(d);
 float core=exp(-r*r*30.0);
 float glow=exp(-r*r*12.0)*.20;
 float edge=1.0-smoothstep(.32,.5,r);
 gl_FragColor=vec4(color*(core*1.12+glow)*alpha*edge,1.0);
}`;

    function shader(type, source) {
      const s = gl.createShader(type);
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
      return s;
    }

    if (gl) {
      try {
        program = gl.createProgram();
        gl.attachShader(program, shader(gl.VERTEX_SHADER, vs));
        gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
        gl.useProgram(program);
        count = window.innerWidth < 700 ? 18500 : 42000;
        const data = new Float32Array(count * 4);
        for (let i = 0; i < data.length; i++) data[i] = Math.random();
        buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        const a = gl.getAttribLocation(program, 'seed');
        gl.enableVertexAttribArray(a);
        gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 0, 0);
        loc = Object.fromEntries(
          ['clock', 'pointer', 'tilt', 'viewport', 'force', 'burst', 'scale'].map((x) => [x, gl.getUniformLocation(program, x)])
        );
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.disable(gl.DEPTH_TEST);
        gl.clearColor(0, 0, 0, 0);
      } catch (e) {
        console.warn('WebGL initialization failed; static atmosphere remains available', e);
        gl = null;
      }
    }

    function draw() {
      lightDraw();
      if (!gl || !program) return;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(loc.clock, time);
      gl.uniform2f(loc.pointer, pointer[0], pointer[1]);
      gl.uniform2f(loc.tilt, (smoothed[0] - 0.5) * 2, (smoothed[1] - 0.5) * 2);
      gl.uniform2f(loc.viewport, canvas.width, canvas.height);
      gl.uniform1f(loc.force, active * (down ? 2.6 : 0.9));
      gl.uniform1f(loc.burst, pulse);
      gl.uniform1f(loc.scale, ratio);
      gl.drawArrays(gl.POINTS, 0, count);
    }

    function resize() {
      ratio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.6 : 1.75);
      canvas.width = Math.max(1, Math.round(hero.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(hero.clientHeight * ratio));
      W = hero.clientWidth;
      H = hero.clientHeight;
      lights.width = Math.round(W * ratio);
      lights.height = Math.round(H * ratio);
      if (lg) lg.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    }

    function tick(now) {
      if (isPaused) return;
      time += Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      smoothed[0] += (pointer[0] - smoothed[0]) * 0.045;
      smoothed[1] += (pointer[1] - smoothed[1]) * 0.045;
      pulse *= 0.974;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function onVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(frame);
      } else if (!isPaused) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    function onContextLost(e) {
      e.preventDefault();
      isPaused = true;
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    canvas.addEventListener('webglcontextlost', onContextLost);

    resize();
    if (!isPaused) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else {
      intro.style.setProperty('--tiltx', '0deg');
      intro.style.setProperty('--tilty', '0deg');
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      hero.removeEventListener('pointermove', update);
      hero.removeEventListener('pointerdown', onPointerDown);
      hero.removeEventListener('pointerleave', release);
      hero.removeEventListener('pointerup', release);
      hero.removeEventListener('pointercancel', release);
    };
  }, [heroRef, introRef, lightCanvasRef, sceneCanvasRef, paused]);

  return null;
}

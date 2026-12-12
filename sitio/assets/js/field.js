/* Field — a fragment shader as the ground of the site.
   A topographic material (strata) that the cursor disturbs: friction heats it
   (terracotta) and breaks it (glitch bands, chromatic split). Scrolling the home
   page descends the transect: páramo → Bogotá → Magdalena. */
(function () {
  var cv = document.getElementById('field');
  if (!cv) return;
  var gl = cv.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  if (!gl) { cv.style.display = 'none'; return; }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var fs = [
    'precision highp float;',
    'uniform vec2 R;uniform float T;uniform vec2 M;uniform float F;uniform float Z;uniform float S;uniform float C;',
    'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32+S);return fract(p.x*p.y);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);',
    ' return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}',
    'float fbm(vec2 p){float v=0.,a=.5;mat2 r=mat2(.8,.6,-.6,.8);for(int i=0;i<5;i++){v+=a*n(p);p=r*p*2.02;a*=.5;}return v;}',
    'vec3 pal(float z,int k){',
    ' vec3 b0=vec3(.957,.961,.969),i0=vec3(.66,.67,.70),a0=vec3(.83,.88,.21);',
    ' vec3 b1=vec3(.553,.580,.620),i1=vec3(.36,.38,.42),a1=vec3(.83,.88,.21);',
    ' vec3 b2=vec3(.659,.243,.157),i2=vec3(1.,.37,0.),a2=vec3(.10,.235,.204);',
    ' vec3 b=mix(mix(b0,b1,clamp(z,0.,1.)),b2,clamp(z-1.,0.,1.));',
    ' vec3 i=mix(mix(i0,i1,clamp(z,0.,1.)),i2,clamp(z-1.,0.,1.));',
    ' vec3 a=mix(mix(a0,a1,clamp(z,0.,1.)),a2,clamp(z-1.,0.,1.));',
    ' return k==0?b:(k==1?i:a);}',
    'float field(vec2 uv,vec2 m,float f){',
    ' vec2 p=uv*vec2(R.x/R.y,1.)*2.2;',
    ' float d=length((uv-m)*vec2(R.x/R.y,1.));',
    ' float push=exp(-d*d*18.)*(.25+f*1.6);',
    ' vec2 q=vec2(fbm(p+vec2(0.,T*.03)),fbm(p+vec2(5.2,1.3)-T*.02));',
    ' vec2 r=vec2(fbm(p+3.*q+vec2(1.7,9.2)+push),fbm(p+3.*q+vec2(8.3,2.8)-push));',
    ' float v=fbm(p+2.5*r);',
    ' return v+push*.35;}',
    'void main(){',
    ' vec2 uv=gl_FragCoord.xy/R;',
    ' vec2 m=M;',
    ' float f=F;',
    ' float band=floor(uv.y*48.+floor(T*6.)*.37);',
    ' float g=step(.985-f*.06,h(vec2(band,floor(T*8.))));',
    ' uv.x+=g*(h(vec2(band,1.))-.5)*(.04+f*.12);',
    ' float dm=length((uv-m)*vec2(R.x/R.y,1.));',
    ' float split=(.0006+f*.02*exp(-dm*dm*10.))*C;',
    ' float vr=field(uv+vec2(split,0.),m,f);',
    ' float vg=field(uv,m,f);',
    ' float vb=field(uv-vec2(split,0.),m,f);',
    ' vec3 base=pal(Z,0),ink=pal(Z,1),acc=pal(Z,2);',
    ' vec3 col=base;',
    ' for(int c=0;c<3;c++){',
    '  float v=c==0?vr:(c==1?vg:vb);',
    '  float lines=abs(fract(v*14.)-.5);',
    '  float l=1.-smoothstep(.0,.06,lines);',
    '  float vein=smoothstep(.62,.72,v)*(1.-smoothstep(.72,.8,v));',
    '  vec3 cc=mix(base,ink,l*.55*C);',
    '  cc=mix(cc,acc,vein*.45*C);',
    '  col[c]=cc[c];',
    ' }',
    ' float d=length((gl_FragCoord.xy/R-m)*vec2(R.x/R.y,1.));',
    ' vec3 heat=vec3(.80,.27,.13);',
    ' col=mix(col,heat,exp(-d*d*60.)*f*.55*C);',
    ' col+= (h(gl_FragCoord.xy+T)-.5)*.025;',
    ' gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');

  function sh(t, src) { var s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; }
  var v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) { cv.style.display = 'none'; return; }
  var pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr); gl.useProgram(pr);
  var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['R', 'T', 'M', 'F', 'Z', 'S', 'C'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });

  var body = document.body;
  var seed = parseFloat(body.getAttribute('data-seed')) || 0;
  var calm = body.classList.contains('home') ? 1 : 0.6;
  var mouse = [0.7, 0.6], target = [0.7, 0.6], fric = 0, zone = parseFloat(body.getAttribute('data-zone')) || 0, zoneT = zone;
  var scale = Math.min(window.devicePixelRatio || 1, 1.5) * (window.innerWidth < 700 ? 0.6 : 0.75);

  function size() { cv.width = Math.round(innerWidth * scale); cv.height = Math.round(innerHeight * scale); gl.viewport(0, 0, cv.width, cv.height); }
  size(); addEventListener('resize', size);

  var last = null;
  function move(x, y) {
    var nx = x / innerWidth, ny = 1 - y / innerHeight;
    if (last) { var dx = nx - last[0], dy = ny - last[1]; fric = Math.min(1, fric + Math.sqrt(dx * dx + dy * dy) * 6); }
    last = [nx, ny]; target = [nx, ny];
  }
  addEventListener('pointermove', function (e) { move(e.clientX, e.clientY); }, { passive: true });
  addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) move(t.clientX, t.clientY); }, { passive: true });

  window.FIELD = { setZone: function (z) { zoneT = z; }, friction: function () { return fric; } };

  var t0 = performance.now(), running = true;
  document.addEventListener('visibilitychange', function () { running = !document.hidden; if (running) loop(); });
  function frame() {
    var t = (performance.now() - t0) / 1000;
    mouse[0] += (target[0] - mouse[0]) * 0.08; mouse[1] += (target[1] - mouse[1]) * 0.08;
    fric *= 0.94; zone += (zoneT - zone) * 0.05;
    gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.T, reduce ? 0 : t);
    gl.uniform2f(U.M, mouse[0], mouse[1]); gl.uniform1f(U.F, fric); gl.uniform1f(U.Z, zone);
    gl.uniform1f(U.S, seed); gl.uniform1f(U.C, calm);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop() { if (!running) return; frame(); if (!reduce) requestAnimationFrame(loop); }
  loop();
  if (reduce) addEventListener('pointermove', frame, { passive: true });
})();

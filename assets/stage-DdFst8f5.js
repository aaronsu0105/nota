import{k as We,F as le,W as Ze,c as Ee,l as et,P as tt,a as ie,N as ot,G as at,M as ce,b as nt,h as He,m as Be,O as rt,n as ze,V as Ce,S as st,o as it,d as ct,p as Q,q as ut,r as Ne}from"./three.module-DxS3ANA0.js";import{H as lt}from"./App-lPnCV1Ne.js";import{l as vt,F as dt,a as ft,d as pt,b as mt}from"./Panes-DsutKFud.js";import"./jsx-runtime-CiPSJPhV.js";const C=4.5,q=3.24,Re=.13,W=.25,Te=.045;function xt(){const p=[];[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([s,c],y)=>{for(let w=0;w<=14;w++){const f=(y+w/14)*Math.PI/2;p.push({x:s*(C/2-W),y:c*(q/2-W),nx:Math.cos(f),ny:Math.sin(f)})}});const m=[];for(let s=0;s<=5;s++){const c=s/5*Math.PI/2;m.push([Te*(1-Math.sin(c)),Re/2-Te*(1-Math.cos(c)),Math.sin(c),Math.cos(c)])}for(let s=5;s>=0;s--){const[c,y,w,f]=m[s];m.push([c,-y,w,-f])}const o=[],A=[],N=[],x=p.length;for(const[s,c,y,w]of m)for(const f of p)o.push(f.x+f.nx*(W-s),f.y+f.ny*(W-s),c),A.push(f.nx*y,f.ny*y,w);for(let s=0;s<m.length-1;s++)for(let c=0;c<x;c++){const y=s*x+c,w=s*x+(c+1)%x,f=y+x,H=w+x;N.push(y,f,w,w,f,H)}const i=o.length/3;o.push(0,0,Re/2),A.push(0,0,1);for(let s=0;s<x;s++)N.push(i,s,(s+1)%x);const E=new We;return E.setAttribute("position",new le(o,3)),E.setAttribute("normal",new le(A,3)),E.setIndex(N),E}const ht="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",wt="precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D tMap; void main() { o = texture(tMap, vUv); }",_e="vec4 dither(vec4 c) { float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5; c = clamp(c + n / 255. * step(.002, c.a), 0., 1.); c.rgb = min(c.rgb, c.a); return c; }",gt=`
out vec3 vP, vN, vW, vNw; out vec4 vC;
void main() { vP = position; vN = normal; vNw = mat3(modelMatrix) * normal; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vC = gl_Position = projectionMatrix * viewMatrix * w; }`,bt=`
precision highp float;
in vec3 vP, vN, vW, vNw; in vec4 vC; out vec4 o;
uniform sampler2D tBack, tA, tB;
uniform float uBlur, uFrost, uInk, uAlpha, uSweep, uSwap, uClear; uniform vec3 uHue; uniform vec4 uNext;
const vec2 HALF = vec2(${(C/2).toFixed(4)}, ${(q/2).toFixed(4)});
${_e}
float sq(float x) { return x * x; }
float rr(vec2 p, vec2 h, float r) { vec2 q = abs(p) - h + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
vec4 cubic(vec2 uv, float lod) {
  vec2 s = vec2(textureSize(tBack, int(lod))), p = uv * s - .5, f = fract(p); p -= f;
  vec2 f2 = f * f, f3 = f2 * f, w0 = (1. - f) * (1. - f) * (1. - f) / 6., w1 = (4. - 6. * f2 + 3. * f3) / 6., w3 = f3 / 6., w2 = 1. - w0 - w1 - w3, a = w0 + w1, b = w2 + w3;
  vec2 u = (p - .5 + w1 / a) / s, v = (p + 1.5 + w3 / b) / s;
  return a.y * (a.x * textureLod(tBack, u, lod) + b.x * textureLod(tBack, vec2(v.x, u.y), lod)) + b.y * (a.x * textureLod(tBack, vec2(u.x, v.y), lod) + b.x * textureLod(tBack, v, lod));
}
vec4 frosted(vec2 uv, float lod) { float l = max(lod, 0.), k = floor(l); return mix(cubic(uv, k), cubic(uv, k + 1.), l - k); }
float softbox(vec3 r, vec3 c, vec3 u, vec2 h, float b) {
  float t = dot(r, c); if (t <= 0.) return 0.; vec3 v = cross(c, u); vec2 q = abs(vec2(dot(r, u), dot(r, v)) / t) - h;
  return (1. - smoothstep(-b, b, q.x)) * (1. - smoothstep(-b, b, q.y));
}
/* The studio: a big box above and to the left, a tall strip on the right, a dim floor. */
float studio(vec3 r) {
  float key = softbox(r, normalize(vec3(-.55, .62, .56)), normalize(vec3(.71, .0, .70)), vec2(.75, .5), .22);
  float strip = softbox(r, normalize(vec3(.93, .12, .34)), vec3(0., 1., 0.), vec2(1.5, .2), .1);
  float back = softbox(r, normalize(vec3(.2, .75, -.63)), vec3(1., 0., 0.), vec2(1.4, .28), .16);
  return .16 + .3 * smoothstep(-.3, .9, r.y) + key + .95 * strip + .6 * back;
}
vec4 over(vec4 d, vec3 c, float a) { a = clamp(a, 0., 1.); return vec4(mix(d.rgb, c, a), mix(d.a, 1., a)); }
void main() {
  vec3 N = normalize(vNw), V = normalize(cameraPosition - vW); float nv = clamp(dot(N, V), 0., 1.);
  float edge = 1. - smoothstep(.93, .9995, normalize(vN).z);
  vec2 uv = vC.xy / vC.w * .5 + .5, bend = -(viewMatrix * vec4(N, 0.)).xy * mix(.004, .05, edge);
  vec4 d;
  if (edge < .02) d = frosted(uv + bend, uBlur);
  else { float l = max(uBlur - 1.2 * edge, 0.); vec4 r = textureLod(tBack, uv + bend * .9, l), g = textureLod(tBack, uv + bend, l), b = textureLod(tBack, uv + bend * 1.12, l); d = vec4(r.r, g.g, b.b, max(r.a, max(g.a, b.a))); }
  float lum = dot(d.rgb, vec3(.3, .59, .11)); d.rgb = clamp(mix(vec3(lum), d.rgb, 1.3), 0., 1.) * vec3(.965, .982, 1.); d.rgb = min(d.rgb, d.a);

  vec2 p = vP.xy; float in0 = -rr(p, HALF, ${W.toFixed(3)});
  float lit = clamp(.5 + (p.y / HALF.y - p.x / HALF.x) * .28, 0., 1.);
  /* The body: milky, a little brighter toward the light and near its own edge. */
  d = over(d, vec3(.545, .62, .77), .055 * (1. - uClear));
  d = over(d, vec3(.975, .983, .997), uFrost * (.8 + .34 * lit) + .16 * exp(-in0 * 7.));
  /* Course light gathers in the far corner and along the edge. */
  d = over(d, uHue, .13 * exp(-in0 * 5.) * (1. - lit * .8) + .075 * smoothstep(1.9, 0., length(p - vec2(HALF.x, -HALF.y))));

  /* The next pane forward keeps some light off this one. */
  if (uNext.w > 0.) { float f = rr(p - uNext.xy, HALF, .3); d = over(d, vec3(.27, .33, .52), uNext.w * (1. - smoothstep(-.2, .3, f)) * exp(min(f, 0.) * 6.)); }

  if (vN.z > .9) {
    /* The back edge of the slab, seen through its thickness. */
    vec2 slip = -bend * 9.; float inner = rr(p + slip, HALF - .075, ${(W-.06).toFixed(3)});
    d = over(d, vec3(1.), .55 * exp(-sq(inner / .012)) * (.35 + .65 * lit)); d = over(d, mix(vec3(.3, .37, .56), uHue, .4), .14 * exp(-sq((inner - .028) / .016)));
    vec2 t = p / (2. * HALF) + .5; float s = t.x * .8 + (1. - t.y) * .2;
    float swap = uSwap * (1. - smoothstep(uSweep - .05, uSweep + .02, s));
    float ghost = mix(textureLod(tA, t + vec2(-.006, .009), 3.5).a, textureLod(tB, t + vec2(-.006, .009), 3.5).a, swap);
    d = over(d, vec3(.2, .25, .4), .1 * ghost * uInk * step(.02, in0));
    vec4 ink = mix(texture(tA, t), texture(tB, t), swap) * uInk; d = d * (1. - ink.a) + ink;
    float band = exp(-sq((s - uSweep) / .1)); d = over(d, mix(vec3(1.), uHue, .12), .62 * band);
  }

  vec3 r = reflect(-V, N); float light = studio(r), fres = .04 + .96 * pow(1. - nv, 5.);
  if (edge > .0) {
    float rim = smoothstep(0., .6, edge);
    d = over(d, mix(vec3(.36, .44, .64), uHue, .5), rim * .5 * (1. - smoothstep(.1, 1., light)));
    d = over(d, mix(vec3(.80, .86, .96), uHue, .22), rim * .34);
    d = over(d, vec3(1.), rim * smoothstep(.45, 1.25, light) * .95);
  }
  d = over(d, vec3(1.), clamp(fres * light * 1.5, 0., .5) * (1. - edge));
  o = dither(uAlpha < 1. ? mix(textureLod(tBack, uv, 0.), d, uAlpha) : d);
}`,yt="out vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",At=`
precision highp float; in vec3 vW; out vec4 o;
uniform vec4 uAt[6]; uniform vec3 uHues[6]; uniform float uHalf, uFade;
${_e}
void main() {
  float shade = 0.; vec3 tint = vec3(0.); float glow = 0.; const vec2 L = vec2(.62, -.78);
  for (int i = 0; i < 6; i++) {
    if (uAt[i].w <= 0.) continue; vec2 ax = vec2(cos(uAt[i].z), -sin(uAt[i].z)), nr = vec2(-ax.y, ax.x), q = vW.xz - uAt[i].xy;
    vec2 e = max(abs(vec2(dot(q, ax), dot(q, nr))) - vec2(uHalf - .15, .02), 0.); float d2 = dot(e, e);
    shade += uAt[i].w * (.55 * exp(-d2 / .02) + .45 * exp(-d2 / .32));
    float along = dot(q, nr) / dot(L, nr), side = dot(q - L * along, ax), w = .06 + .16 * max(along, 0.);
    float c = uAt[i].w * smoothstep(-.05, .25, along) * exp(-max(along, 0.) * .85) * (1. - smoothstep(uHalf - w - .1, uHalf + w - .1, abs(side)));
    glow += c; tint += c * uHues[i];
  }
  float s = (1. - exp(-shade * .3)) * .3, c = (1. - exp(-glow * .5)) * .3; vec3 hue = tint / max(glow, 1e-3);
  o = vec4(vec3(.2, .24, .4) * s, s); o = vec4(mix(o.rgb, mix(hue, vec3(1.), .25), c), mix(o.a, 1., c)) * uFade; o = dither(o);
}`,L=(h,b,p)=>h+(b-h)*p,O=(h,b=0,p=1)=>Math.min(p,Math.max(b,h)),Z=h=>{const b=O(h);return b*b*b*(b*(b*6-15)+10)},ue=Math.PI/180,Pe=.5,qe=.95;async function Lt(h,b,{reduced:p,small:m}){await vt();const o=new Ze({alpha:!0,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance"});o.autoClear=!1,o.setClearColor(0,0),o.debug.checkShaderErrors=!1;const A=o.domElement;A.className="panes-canvas",h.append(A);const N={type:et,depthBuffer:!1},x=new Ee(4,4,N),i=new tt(28,1,2,60),E={glslVersion:at,blending:ot},s=new We().setAttribute("position",new le([-1,-1,0,3,-1,0,-1,3,0],3)),c=e=>{e.frustumCulled=!1;const t=new st;return t.add(e),t},y=new ie({...E,depthTest:!1,vertexShader:ht,fragmentShader:wt,uniforms:{tMap:{value:x.texture}}}),w=c(new ce(s,y)),f=new nt(30,22).rotateX(-Math.PI/2),H=new ie({...E,vertexShader:yt,fragmentShader:At,uniforms:{uAt:{value:Array.from({length:6},()=>new Be(0,0,0,0))},uHues:{value:Array.from({length:6},()=>new He(1,1,1))},uHalf:{value:C/2},uFade:{value:1}}}),ve=new ce(f,H),U=c(ve),de=xt(),B=new rt,V=new Q,Ie=e=>new He().setStyle(e,it),Ge=o.capabilities.getMaxAnisotropy(),fe=(e,t)=>{const a=new ct(pt(pe[e],t,e===0?m?1280:1800:m?900:1280));return a.premultiplyAlpha=!0,a.anisotropy=Math.min(8,Ge),a.minFilter=ze,a},pe=m?dt:ft,v=pe.map((e,t)=>{const a=mt[e],n=Ie(a?lt[a]:"#7d8fc4"),u=fe(t,b),l=new Ee(4,4,{...N,generateMipmaps:!0,minFilter:ze}),r={tBack:{value:l.texture},tA:{value:u},tB:{value:u},uBlur:{value:3},uFrost:{value:.4},uInk:{value:1},uAlpha:{value:1},uSweep:{value:-1},uSwap:{value:0},uClear:{value:0},uHue:{value:n},uNext:{value:new Be(0,0,0,0)}},M=new ie({...E,vertexShader:gt,fragmentShader:bt,uniforms:r}),g=new ce(de,M);return g.matrixAutoUpdate=!1,H.uniforms.uHues.value[t].copy(n),{mesh:g,mat:M,u:r,back:l,scene:c(g),at:new Ce,out:0,next:null}});let z=0,R=0,j=6,D=!1,ee=1,me=!1,$=0,X=0,te=!1,oe=0,T=0,Y=p?1:0,P=p?-1:0,xe=0,_=0,ae=0;const J=new Q,I=new Q,he=new ut,we=new Ne,Oe=new Ne,Ue=new Ce,ge=m?.82:.78,Ve=.02,je=.15;function ne(){if(z=h.clientWidth,R=h.clientHeight,!z||!R)return;const e=Math.min(Math.max(devicePixelRatio||1,1.5),2,Math.sqrt(34e5/(z*R)))*ee;o.setPixelRatio(e),o.setSize(z,R,!1),o.getDrawingBufferSize(V);const t=Math.ceil(V.x/4),a=Math.ceil(V.y/4);x.setSize(t,a),v.forEach(n=>n.back.setSize(t,a)),i.aspect=z/R,D=z>innerWidth*.9,j=Math.max(m?5.9:7.4+Math.max(0,.95-i.aspect)*6,5.8*i.aspect),S()}function De(){const e=Z(T),t=1-(1-Y)**3,a=j/i.aspect,n=a/(2*Math.tan(i.fov/2*ue)),u=L(9.5,0,e)*ue;i.position.set(0,Math.sin(u)*n,Math.cos(u)*n),i.lookAt(0,0,0),i.updateMatrixWorld(),i.updateProjectionMatrix();const l=Math.min((m?.9:.8)*j/C,(D?.76:.56)*a/q),r=L(1,l,e),M=1-.65*e,g=L(m?-30:-34,0,e)*ue;B.rotation.set(I.y*.055*M,g+I.x*.075*M,0),B.scale.setScalar(r),B.position.set(L(m?-.62:-.5,D?0:.08*j,e),L(m?-.28:-.5,D?0:-.2*a,e),L(.6,0,e)),B.updateMatrixWorld();const Je=V.y/a*r,Ke=B.position.y-q/2*r-.42;v.forEach((d,k)=>{const F=Z(T*1.3-k*.055),K=(1-F)*L(.45,1,t);d.at.set(k*Ve*K+d.out*Pe*(1-F),k*je*K+d.out*qe*(1-F),-k*ge*K-k*.01),d.mesh.matrix.multiplyMatrices(B.matrixWorld,Oe.makeTranslation(d.at).scale(Ue.setScalar(1-k*.003))),d.mesh.matrixWorldNeedsUpdate=!0;const G=k===0;d.u.uAlpha.value=G?1:1-Z((F-.72)/.26),d.u.uInk.value=G?1:1-Z((F-.3)/.5),d.u.uFrost.value=G?L(.58,.7,e):.36+.02*k,d.u.uClear.value=G?1:0,d.u.uBlur.value=Math.max(0,Math.log2((G?.075:.05)*Je*L(.55,1,K))-1);const Qe=H.uniforms.uAt.value[k],Le=d.mesh.matrix.elements;Qe.set(Le[12],Le[14],B.rotation.y,d.u.uAlpha.value)}),v.forEach((d,k)=>{const F=v[k-1];F&&d.u.uNext.value.set(F.at.x-d.at.x+.12,F.at.y-d.at.y-.14,0,.15*F.u.uAlpha.value*O((F.at.z-d.at.z)/ge))}),ve.position.y=Ke,H.uniforms.uFade.value=1-.75*e,H.uniforms.uHalf.value=C/2*r}function re(){if(!z||!R)return;De();const e=v.filter(t=>t.u.uAlpha.value>.004);o.setRenderTarget(x),o.clear(),o.render(U,i);for(let t=e.length-1;t>=0;t--)o.setRenderTarget(e[t].back),o.render(w,i),t&&(o.setRenderTarget(x),o.render(e[t].scene,i));o.setRenderTarget(null),o.clear();for(const t of e)o.render(t.scene,i);o.render(U,i)}function $e(){if(T>.25||!se)return 0;he.setFromCamera(be,i),we.copy(B.matrixWorld).invert();const{origin:e,direction:t}=he.ray.clone().applyMatrix4(we);for(let a=0;a<v.length;a++){const n=v[a],u=(n.at.z-e.z)/t.z,l=e.x+t.x*u,r=e.y+t.y*u,M=n.at.x-n.out*Pe,g=n.at.y-n.out*qe;if(r>g-q/2&&r<n.at.y+q/2&&l>M-C/2&&l<n.at.x+C/2)return a}return 0}const be=new Q;let se=!1;function ye(){for(const e of v)e.next&&(e.u.tA.value.dispose(),e.u.tA.value=e.next,e.u.tB.value=e.next,e.u.uSwap.value=0,e.next=null)}function Xe(e){$=0;const t=e-X,a=O(t/1e3,0,.05);X=e,t<200&&(_=t>26?_+1:Math.max(0,_-.25),_>14&&ee>.6&&(ee*=.75,_=0,ne()));let n=!1;const u=(l,r,M,g=6e-4)=>Math.abs(r-l)<g?r:(n=!0,l+(r-l)*(1-Math.exp(-a*M)));if(T=u(T,oe,11),I.set(u(I.x,J.x,5),u(I.y,J.y,5)),Y<1&&(Y=Math.min(1,Y+a/1.5),n=!0),xe=$e(),v.forEach((l,r)=>{l.out=u(l.out,r>0&&r===xe?1:0,7)}),P>=0){P+=a/1.15,n=!0;const l=1.6+v.length*.05;v.forEach((r,M)=>{const g=-.3+P*1.6-M*.05;r.u.uSweep.value=g>1.4?-1:g,g>1.4&&r.next&&(r.u.tA.value.dispose(),r.u.tA.value=r.next,r.next=null,r.u.uSwap.value=0)}),P*1.6>l&&(P=-1,ye(),v.forEach(r=>{r.u.uSweep.value=-1}))}re(),n&&S()}function S(){!$&&!te&&me&&!document.hidden&&(performance.now()-X>200&&(X=performance.now()),$=requestAnimationFrame(Xe))}const Ae=e=>{if(e.pointerType==="touch")return;const t=A.getBoundingClientRect(),a=(e.clientX-t.left)/t.width,n=(e.clientY-t.top)/t.height;J.set(O(a*2-1,-1.4,1),O(n*2-1,-1,1)),be.set(a*2-1,1-n*2),se=a>0&&a<1&&n>0&&n<1&&h.parentElement.contains(e.target),S()},Me=()=>{J.set(0,0),se=!1,S()},ke=new ResizeObserver(()=>{ne(),z&&re()}),Fe=new IntersectionObserver(([e])=>{me=e.isIntersecting,S()}),Se=()=>S();o.setRenderTarget(x);const Ye=[o.compileAsync(U,i),o.compileAsync(v[0].scene,i),o.compileAsync(w,i)];return o.setRenderTarget(null),await Promise.all([...Ye,o.compileAsync(U,i),o.compileAsync(v[0].scene,i)]),ke.observe(h),Fe.observe(h),document.addEventListener("visibilitychange",S),A.addEventListener("webglcontextrestored",Se),p||(addEventListener("pointermove",Ae,{passive:!0}),document.documentElement.addEventListener("pointerleave",Me)),ne(),re(),A.classList.add("on"),{update(e){cancelAnimationFrame(ae),ye();let t=0;const a=()=>{if(te)return;const n=fe(t,e),u=v[t];if(p?(u.u.tA.value.dispose(),u.u.tA.value=u.u.tB.value=n):(u.next=n,u.u.tB.value=n,o.initTexture(n)),++t<v.length){p?a():ae=requestAnimationFrame(a);return}p||(P=0,v.forEach(l=>{l.u.uSwap.value=1,l.u.uSweep.value=-.3})),S()};a()},scrollTo(e){oe=p?0:e,oe!==T&&S()},dispose(){te=!0,cancelAnimationFrame($),cancelAnimationFrame(ae),ke.disconnect(),Fe.disconnect(),document.removeEventListener("visibilitychange",S),A.removeEventListener("webglcontextrestored",Se),removeEventListener("pointermove",Ae),document.documentElement.removeEventListener("pointerleave",Me);for(const e of v)e.next?.dispose(),e.u.tA.value.dispose(),e.mat.dispose(),e.back.dispose();[de,s,f,H,y,x].forEach(e=>e.dispose()),o.dispose(),o.forceContextLoss(),A.remove()}}}export{Lt as createStage};

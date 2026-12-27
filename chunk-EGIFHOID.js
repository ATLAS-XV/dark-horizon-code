/*! Dark Horizon Code. Created by ATLAS-XV. (c) 2026 ATLAS-XV. All rights reserved. */
import"./chunk-HP5DVB77.js";var W=`
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}`,K=`#version 300 es
precision highp float; uniform vec2 R,C; uniform float Z;
layout(location=0) out vec4 A; layout(location=1) out vec4 B; layout(location=2) out vec4 S; layout(location=3) out vec4 E;
void main(){
  vec2 u=(gl_FragCoord.xy-C*R)/R.y*Z; float ro=-.27; u=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*u;
  float el=.165, D=17.; vec3 o=vec3(0.,sin(el),-cos(el))*D, f=normalize(-o), s=normalize(cross(vec3(0,1,0),f)), up=cross(f,s);
  vec3 v=normalize(f*1.75+s*u.x+up*u.y), p=o; float h2=dot(cross(p,v),cross(p,v)), b=sqrt(h2), glow=0.; int n=0; float cap=0.;
  A=vec4(0.); B=vec4(0.); p+=v*(D-13.);
  for(int i=0;i<440;i++){
    float r2=dot(p,p), r=sqrt(r2);
    if(r<1.02){cap=1.;break;}
    if(r>14.5&&dot(p,v)>0.)break;
    float dt=clamp(.04*(r-.75),.01,.28);
    v+=-1.5*h2*p/(r2*r2*r)*dt; vec3 q=p+v*dt; float Q=length(p.xz);
    glow+=dt*exp(-abs(p.y)*2.6)*exp(-max(Q-2.4,0.)*.36)*smoothstep(1.7,3.,Q);
    if(p.y*q.y<0.){ vec3 x=mix(p,q,p.y/(p.y-q.y)); float d=length(x.xz);
      if(d>2.35&&d<13.){ vec3 orb=normalize(vec3(-x.z,0.,x.x)); vec4 h=vec4(d,atan(x.z,x.x),1./(1.+.62/sqrt(d*.42)*dot(orb,normalize(v))),1.); if(n==0)A=h; else if(n==1)B=h; n++; } }
    p=q;
  }
  S=vec4(normalize(v),glow); E=vec4(b,atan(u.y,u.x),cap,0.);
}`,Q=`#version 300 es
precision highp float; precision highp sampler2D; uniform vec2 R; uniform float T,F; uniform sampler2D a,b,s,e; out vec4 O;
${W}
float thread(float r,float an,float t){ // gas drawn out into long threads; the closer it is, the faster it goes round
  float w=an-t*7./pow(r,1.5)+2.2*log(r); vec3 c=vec3(cos(w),sin(w),0.);
  float broad=fb(vec3(c.xy*1.3,r*.9)), fine=fb(vec3(c.xy*2.1,r*5.5+3.)), hair=ns(vec3(c.xy*3.2,r*19.));
  return pow(broad,1.4)*1.5*smoothstep(.22,.86,fine)*(.55+.75*hair);
}
float gas(float r,float an){ // two copies of it, each gone before the spin winds it up too tight
  float P=22., x=fract(T/P), y=fract(x+.5);
  return mix(thread(r,an+4.,5.7+(y-.5)*P*.34),thread(r,an,5.7+(x-.5)*P*.34),1.-abs(2.*x-1.));
}
vec3 heat(float x){ // ember to white, deep red for most of the way
  vec3 c=mix(vec3(.055,.0,.006),vec3(.42,.006,.016),smoothstep(0.,.35,x));
  c=mix(c,vec3(1.,.045,.026),smoothstep(.3,.68,x)); c=mix(c,vec3(1.,.36,.17),smoothstep(.66,.9,x));
  return mix(c,vec3(1.,.86,.72),smoothstep(.9,1.25,x));
}
vec4 disk(vec4 h){
  if(h.w<.5)return vec4(0.);
  float d=h.x, fall=pow(2.75/d,1.05)*smoothstep(2.35,2.85,d)*smoothstep(13.,6.,d), x=fall*(.34+1.5*gas(d,h.y))*pow(h.z,2.4);
  return vec4(heat(x*1.02)*x*2.15,clamp(x*1.55,0.,.97));
}
void main(){
  ivec2 i=ivec2(gl_FragCoord.xy); vec4 h=texelFetch(a,i,0), g=texelFetch(b,i,0), d=texelFetch(s,i,0), m=texelFetch(e,i,0);
  vec4 p=disk(h), q=disk(g)*smoothstep(2.655,2.76,m.x); vec3 col=p.rgb+(1.-p.a)*q.rgb; float tr=(1.-p.a)*(1.-q.a);
  if(m.z<.5){
    vec3 x=d.xyz*150., f=fract(x)-.5; float st=h1(floor(x));
    float star=smoothstep(.9965,1.,st)*exp(-dot(f,f)*60.)*(.75+.25*sin(T*1.3+st*900.));
    col+=tr*(vec3(1.,.83,.77)*star*2.3+vec3(.2,.005,.016)*pow(fb(d.xyz*3.1+4.),2.6)*fb(d.xyz*7.+9.)*2.7);
  }
  // the last light that gets away: a thin ring at the edge of the hole, and it runs round with the gas
  float k=(m.x-2.625)/.03, w=m.y-T*.5, run=.14+1.2*pow(fb(vec3(cos(w)*1.4,sin(w)*1.4,T*.04)),1.8)+.9*pow(.5+.5*cos(m.y-2.7),3.)+.95*pow(.5+.5*cos(w),9.);
  col+=(1.-p.a)*vec3(1.,.2,.13)*exp(-k*k)*run;
  col+=vec3(.62,.02,.022)*d.w*.062*(m.z>.5?.35:1.);
  col=pow(1.-exp(-col*1.32),vec3(.93));
  float l=dot(col,vec3(.3,.5,.2))*F; col*=vec3(1.,1.-.72*l,1.-.78*l)/(1.+2.3*l); // behind a page: white gas becomes ember, so that text in front stays easy to read
  vec2 c=gl_FragCoord.xy/R-.5; col*=1.-dot(c,c)*.55; col+=(h1(vec3(gl_FragCoord.xy,fract(T)*90.))-.5)*.016;
  O=vec4(col,1.);
}`,E=14;function Z(o,c=!1){let A=()=>(o.classList.add("flat"),{stop(){},calm(){}}),e=o.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0}),_=e?.getExtension("EXT_color_buffer_float");if(!e||!(_||e.getExtension("EXT_color_buffer_half_float")))return A();let S=t=>{let r=e.createProgram();for(let[a,l]of[[e.VERTEX_SHADER,`#version 300 es
in vec2 z; void main() { gl_Position = vec4(z, 0, 1); }`],[e.FRAGMENT_SHADER,t]]){let y=e.createShader(a);e.shaderSource(y,l),e.compileShader(y),e.attachShader(r,y)}return e.bindAttribLocation(r,0,"z"),e.linkProgram(r),r},z=e.getExtension("KHR_parallel_shader_compile"),s=S(K),i=S(Q),n=(t,r)=>e.getUniformLocation(t,r);e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let k=matchMedia("(prefers-reduced-motion: reduce)").matches,M=e.createFramebuffer(),P,L,b=!1,u=!1,C=[],m=0,f=0,x=0,T=0,p=0,R=1,h=0,v=0,D=11,U=0,d=0,g=0,w=!1,B=k;function q(){x=o.clientWidth,T=o.clientHeight;let t=Math.min(1,Math.sqrt((c?45e4:11e5)*R/(x*T)));m=o.width=Math.max(1,Math.round(x*t)),f=o.height=Math.max(1,Math.round(T*t)),e.viewport(0,0,m,f),C.forEach(a=>e.deleteTexture(a)),e.bindFramebuffer(e.FRAMEBUFFER,M),C=[0,1,2,3].map(a=>{let l=e.createTexture();return e.activeTexture(e.TEXTURE0+a),e.bindTexture(e.TEXTURE_2D,l),e.texStorage2D(e.TEXTURE_2D,1,_?e.RGBA32F:e.RGBA16F,m,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,l,0),l}),e.drawBuffers([0,1,2,3].map(a=>e.COLOR_ATTACHMENT0+a));let r=x<820;e.useProgram(s),e.uniform2f(n(s,"R"),m,f),e.uniform2f(n(s,"C"),r?.5:.7,r?.72:.57),e.uniform1f(n(s,"Z"),r?1.55:1.12),e.useProgram(i),["a","b","s","e"].forEach((a,l)=>e.uniform1i(n(i,a),l)),e.uniform2f(n(i,"R"),m,f),p=0,U=0,d=0,w=!1}function H(){let t=Math.floor(f*p/E),r=Math.floor(f*(p+1)/E);e.bindFramebuffer(e.FRAMEBUFFER,M),e.useProgram(s),e.enable(e.SCISSOR_TEST),e.scissor(0,t,m,r-t),e.drawArrays(e.TRIANGLES,0,3),e.disable(e.SCISSOR_TEST),++p===E&&(e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(i))}function G(){e.uniform1f(P,D),e.uniform1f(L,c?1:0),e.drawArrays(e.TRIANGLES,0,3),o.classList.add("on"),w=!0}function I(t){if(h=requestAnimationFrame(I),p<E){H();return}if(!(t-v<(c?48:31)||c&&w&&!document.hasFocus())){if(U++>8&&t-v<1e3&&(d+=t-v>(c?95:58)?1:-.5),d=Math.max(0,d),D+=Math.min(t-v,100)/1e3,v=t,d>25){if(R>.3){R/=2,q();return}B=!0}G(),B&&cancelAnimationFrame(h)}}let F=()=>{cancelAnimationFrame(h),q(),h=requestAnimationFrame(I)},O=()=>{!b||Math.abs(o.clientWidth-x)<2&&Math.abs(o.clientHeight-T)<90||(clearTimeout(g),g=setTimeout(F,180))},N=t=>{t.preventDefault(),u=!0,cancelAnimationFrame(h),clearTimeout(g),o.classList.add("flat")};window.addEventListener("resize",O),o.addEventListener("webglcontextlost",N);function X(){if(!u){if(z&&![s,i].every(t=>e.getProgramParameter(t,z.COMPLETION_STATUS_KHR))){g=setTimeout(X,60);return}if(![s,i].every(t=>e.getProgramParameter(t,e.LINK_STATUS))){u=!0,A();return}P=n(i,"T"),L=n(i,"F"),b=!0,F()}}return X(),{calm(t){t!==c&&(c=t,b&&!u&&(o.classList.remove("on"),F()))},stop(){u=!0,cancelAnimationFrame(h),clearTimeout(g),window.removeEventListener("resize",O),o.removeEventListener("webglcontextlost",N),e.getExtension("WEBGL_lose_context")?.loseContext()}}}export{Z as startHole};

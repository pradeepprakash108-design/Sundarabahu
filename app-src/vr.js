/* sbVR engine: small self-contained WebGL2 renderer for classroom VR.
   Modes: std (orbit), 360 (gyro/touch look), vr (WebXR or Cardboard split-screen with per-eye cameras + lens correction).
   No external libraries. Units: metres. */
(function(){
'use strict';
var PI=Math.PI,D2R=PI/180;
/* ---------- math (column-major) ---------- */
function mid(){return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}
function mmul(a,b){var o=new Float32Array(16);for(var c=0;c<4;c++)for(var r=0;r<4;r++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o}
function mtr(x,y,z){var m=mid();m[12]=x;m[13]=y;m[14]=z;return m}
function msc(x,y,z){var m=mid();m[0]=x;m[5]=y;m[10]=z;return m}
function mrx(a){var c=Math.cos(a),s=Math.sin(a),m=mid();m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m}
function mry(a){var c=Math.cos(a),s=Math.sin(a),m=mid();m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m}
function mrz(a){var c=Math.cos(a),s=Math.sin(a),m=mid();m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m}
function mq(q){var x=q[0],y=q[1],z=q[2],w=q[3],m=mid();
  m[0]=1-2*(y*y+z*z);m[1]=2*(x*y+z*w);m[2]=2*(x*z-y*w);
  m[4]=2*(x*y-z*w);m[5]=1-2*(x*x+z*z);m[6]=2*(y*z+x*w);
  m[8]=2*(x*z+y*w);m[9]=2*(y*z-x*w);m[10]=1-2*(x*x+y*y);return m}
function minv(m){var a=m,o=new Float32Array(16);
  var a00=a[0],a01=a[1],a02=a[2],a03=a[3],a10=a[4],a11=a[5],a12=a[6],a13=a[7],a20=a[8],a21=a[9],a22=a[10],a23=a[11],a30=a[12],a31=a[13],a32=a[14],a33=a[15];
  var b00=a00*a11-a01*a10,b01=a00*a12-a02*a10,b02=a00*a13-a03*a10,b03=a01*a12-a02*a11,b04=a01*a13-a03*a11,b05=a02*a13-a03*a12,b06=a20*a31-a21*a30,b07=a20*a32-a22*a30,b08=a20*a33-a23*a30,b09=a21*a32-a22*a31,b10=a21*a33-a23*a31,b11=a22*a33-a23*a32;
  var d=b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06;if(!d)return mid();d=1/d;
  o[0]=(a11*b11-a12*b10+a13*b09)*d;o[1]=(a02*b10-a01*b11-a03*b09)*d;o[2]=(a31*b05-a32*b04+a33*b03)*d;o[3]=(a22*b04-a21*b05-a23*b03)*d;
  o[4]=(a12*b08-a10*b11-a13*b07)*d;o[5]=(a00*b11-a02*b08+a03*b07)*d;o[6]=(a32*b02-a30*b05-a33*b01)*d;o[7]=(a20*b05-a22*b02+a23*b01)*d;
  o[8]=(a10*b10-a11*b08+a13*b06)*d;o[9]=(a01*b08-a00*b10-a03*b06)*d;o[10]=(a30*b04-a31*b02+a33*b00)*d;o[11]=(a21*b02-a20*b04-a23*b00)*d;
  o[12]=(a11*b07-a10*b09-a12*b06)*d;o[13]=(a00*b09-a01*b07+a02*b06)*d;o[14]=(a31*b01-a30*b03-a32*b00)*d;o[15]=(a20*b03-a21*b01+a22*b00)*d;return o}
function mpersp(l,r,b,t,n,f){var o=new Float32Array(16);o[0]=2/(r-l);o[5]=2/(t-b);o[8]=(r+l)/(r-l);o[9]=(t+b)/(t-b);o[10]=-(f+n)/(f-n);o[11]=-1;o[14]=-2*f*n/(f-n);return o}
function mxv(m,v){return[m[0]*v[0]+m[4]*v[1]+m[8]*v[2]+m[12],m[1]*v[0]+m[5]*v[1]+m[9]*v[2]+m[13],m[2]*v[0]+m[6]*v[1]+m[10]*v[2]+m[14]]}
function qmul(a,b){return[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]]}
function qax(x,y,z,a){var s=Math.sin(a/2);return[x*s,y*s,z*s,Math.cos(a/2)]}
function qrot(q,v){var m=mq(q);return[m[0]*v[0]+m[4]*v[1]+m[8]*v[2],m[1]*v[0]+m[5]*v[1]+m[9]*v[2],m[2]*v[0]+m[6]*v[1]+m[10]*v[2]]}
function vsub(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]]}
function vadd(a,b){return[a[0]+b[0],a[1]+b[1],a[2]+b[2]]}
function vmul(a,s){return[a[0]*s,a[1]*s,a[2]*s]}
function vdot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function vcross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function vlen(a){return Math.sqrt(vdot(a,a))}
function vnorm(a){var l=vlen(a)||1;return[a[0]/l,a[1]/l,a[2]/l]}
function clamp(x,a,b){return x<a?a:x>b?b:x}
function smooth(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
/* orientation of an object whose +y axis is dir (returns rotation matrix) */
function mdir(dir){var y=vnorm(dir),ax=Math.abs(y[1])>0.99?[1,0,0]:[0,1,0],x=vnorm(vcross(ax,y)),z=vcross(x,y);
  var m=mid();m[0]=x[0];m[1]=x[1];m[2]=x[2];m[4]=y[0];m[5]=y[1];m[6]=y[2];m[8]=z[0];m[9]=z[1];m[10]=z[2];return m}
/* cylinder-like segment from a to b with radius r (unit cylinder along y, radius 1, height 1, centred) */
function mseg(a,b,r){var d=vsub(b,a),L=vlen(d)||1e-6,m=mdir(d),mid_=vmul(vadd(a,b),.5);
  var o=new Float32Array(m);for(var i=0;i<3;i++){o[i]*=r;o[8+i]*=r;o[4+i]*=L}o[12]=mid_[0];o[13]=mid_[1];o[14]=mid_[2];return o}

/* ---------- mesh builder: pos,normal,colour,material(metal,shine,emissive) ---------- */
function Mesh(){this.v=[];this.i=[]}
Mesh.prototype._n=function(M){/* normal matrix 3x3 (inverse transpose) */
  var a=M[0],b=M[4],c=M[8],d=M[1],e=M[5],f=M[9],g=M[2],h=M[6],i=M[10];
  var A=e*i-f*h,B=-(d*i-f*g),C=d*h-e*g,Dd=-(b*i-c*h),E=a*i-c*g,F=-(a*h-b*g),G=b*f-c*e,H=-(a*f-c*d),I=a*e-b*d;
  return[A,B,C,Dd,E,F,G,H,I]};
Mesh.prototype.push=function(M,P,N,col,mat){var base=this.v.length/12,nm=this._n(M);
  for(var k=0;k<P.length;k+=3){var p=mxv(M,[P[k],P[k+1],P[k+2]]);
    var nx=N[k],ny=N[k+1],nz=N[k+2];var n=[nm[0]*nx+nm[3]*ny+nm[6]*nz,nm[1]*nx+nm[4]*ny+nm[7]*nz,nm[2]*nx+nm[5]*ny+nm[8]*nz];n=vnorm(n);
    this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],col[0],col[1],col[2],mat[0],mat[1],mat[2])}
  return base};
Mesh.prototype.tri=function(a,b,c){this.i.push(a,b,c)};
Mesh.prototype.sphere=function(M,col,mat,seg){seg=seg||12;var P=[],idx=[],n=seg,m=seg*2;
  for(var y=0;y<=n;y++){var th=PI*y/n;for(var x=0;x<=m;x++){var ph=2*PI*x/m;P.push(Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph))}}
  var b=this.push(M,P,P,col,mat);
  for(y=0;y<n;y++)for(x=0;x<m;x++){var a=b+y*(m+1)+x,c=a+m+1;this.tri(a,c,a+1);this.tri(a+1,c,c+1)}};
/* cylinder along y from -0.5..0.5, radius 1 at bottom, rt*1 at top */
Mesh.prototype.cyl=function(M,col,mat,seg,rt,caps,inside){seg=seg||16;rt=rt==null?1:rt;var P=[],N=[],s=(1-rt);
  for(var k=0;k<=seg;k++){var a=2*PI*k/seg,c=Math.cos(a),sn=Math.sin(a);
    P.push(c,-.5,sn,c*rt,.5,sn*rt);var nn=vnorm([c,s,sn]);if(inside)nn=vmul(nn,-1);N.push(nn[0],nn[1],nn[2],nn[0],nn[1],nn[2])}
  var b=this.push(M,P,N,col,mat);
  for(k=0;k<seg;k++){var a0=b+k*2;if(inside){this.tri(a0,a0+1,a0+2);this.tri(a0+1,a0+3,a0+2)}else{this.tri(a0,a0+2,a0+1);this.tri(a0+1,a0+2,a0+3)}}
  if(caps!==false&&!inside){for(var e=0;e<2;e++){var y=e?.5:-.5,r=e?rt:1,Pc=[0,y,0],Nc=[0,e?1:-1,0];
    for(k=0;k<=seg;k++){var a=2*PI*k/seg;Pc.push(Math.cos(a)*r,y,Math.sin(a)*r);Nc.push(0,e?1:-1,0)}
    var bc=this.push(M,Pc,Nc,col,mat);for(k=0;k<seg;k++){if(e)this.tri(bc,bc+k+2,bc+k+1);else this.tri(bc,bc+k+1,bc+k+2)}}}};
Mesh.prototype.box=function(M,col,mat){var F=[[0,0,1,1,0,0,0,1,0],[0,0,-1,-1,0,0,0,1,0],[1,0,0,0,0,-1,0,1,0],[-1,0,0,0,0,1,0,1,0],[0,1,0,1,0,0,0,0,-1],[0,-1,0,1,0,0,0,0,1]];
  for(var f=0;f<6;f++){var n=[F[f][0],F[f][1],F[f][2]],u=[F[f][3],F[f][4],F[f][5]],v=[F[f][6],F[f][7],F[f][8]],P=[],N=[];
    [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(q){P.push(.5*(n[0]+q[0]*u[0]+q[1]*v[0]),.5*(n[1]+q[0]*u[1]+q[1]*v[1]),.5*(n[2]+q[0]*u[2]+q[1]*v[2]));N.push(n[0],n[1],n[2])});
    var b=this.push(M,P,N,col,mat);this.tri(b,b+1,b+2);this.tri(b,b+2,b+3)}};
Mesh.prototype.torus=function(M,R,r,col,mat,sa,sb){sa=sa||24;sb=sb||10;var P=[],N=[];
  for(var i=0;i<=sa;i++){var u=2*PI*i/sa;for(var j=0;j<=sb;j++){var v=2*PI*j/sb;
    P.push((R+r*Math.cos(v))*Math.cos(u),r*Math.sin(v),(R+r*Math.cos(v))*Math.sin(u));N.push(Math.cos(v)*Math.cos(u),Math.sin(v),Math.cos(v)*Math.sin(u))}}
  var b=this.push(M,P,N,col,mat);
  for(i=0;i<sa;i++)for(j=0;j<sb;j++){var a=b+i*(sb+1)+j,c=a+sb+1;this.tri(a,a+1,c);this.tri(a+1,c+1,c)}};
/* tube along polyline */
Mesh.prototype.tube=function(pts,r,col,mat,seg,M){seg=seg||6;M=M||mid();var P=[],N=[],prevN=null;
  for(var i=0;i<pts.length;i++){var t=i<pts.length-1?vsub(pts[i+1],pts[i]):vsub(pts[i],pts[i-1]);t=vnorm(t);
    var ref=Math.abs(t[1])>.9?[1,0,0]:[0,1,0],nn=vnorm(vcross(ref,t)),bb=vcross(t,nn);
    for(var k=0;k<=seg;k++){var a=2*PI*k/seg,c=Math.cos(a),s=Math.sin(a),n=[nn[0]*c+bb[0]*s,nn[1]*c+bb[1]*s,nn[2]*c+bb[2]*s];
      P.push(pts[i][0]+n[0]*r,pts[i][1]+n[1]*r,pts[i][2]+n[2]*r);N.push(n[0],n[1],n[2])}}
  var b=this.push(M,P,N,col,mat);
  for(i=0;i<pts.length-1;i++)for(k=0;k<seg;k++){var a0=b+i*(seg+1)+k,a1=a0+seg+1;this.tri(a0,a1,a0+1);this.tri(a0+1,a1,a1+1)}};
/* convex polygon extrusion in xz, y0..y1; poly = [[x,z],...] counter-clockwise seen from +y; openTop skips top cap */
Mesh.prototype.extrude=function(poly,y0,y1,col,mat,M,openTop,openBottom){M=M||mid();var n=poly.length,cx=0,cz=0;
  poly.forEach(function(p){cx+=p[0];cz+=p[1]});cx/=n;cz/=n;
  for(var i=0;i<n;i++){var a=poly[i],b=poly[(i+1)%n],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.sqrt(dx*dx+dz*dz)||1,nx=dz/L,nz=-dx/L;
    var P=[a[0],y0,a[1],b[0],y0,b[1],b[0],y1,b[1],a[0],y1,a[1]],N=[nx,0,nz,nx,0,nz,nx,0,nz,nx,0,nz];
    var bs=this.push(M,P,N,col,mat);this.tri(bs,bs+1,bs+2);this.tri(bs,bs+2,bs+3)}
  [[y1,1,!openTop],[y0,-1,!openBottom]].forEach(function(c){if(!c[2])return;var P=[cx,c[0],cz],N=[0,c[1],0];
    poly.forEach(function(p){P.push(p[0],c[0],p[1]);N.push(0,c[1],0)});var bs=this.push(M,P,N,col,mat);
    for(var k=0;k<n;k++){if(c[1]>0)this.tri(bs,bs+1+k,bs+1+(k+1)%n);else this.tri(bs,bs+1+(k+1)%n,bs+1+k)}},this)};
Mesh.prototype.cone=function(M,col,mat,seg){this.cyl(M,col,mat,seg||10,0,true)};
Mesh.prototype.arrow=function(a,b,r,col,mat,seg){/* shaft + head */var d=vsub(b,a),L=vlen(d),hl=Math.min(L*.35,r*5),hb=vadd(a,vmul(vnorm(d),L-hl));
  this.cyl(mseg(a,hb,r),col,mat,seg||8,1,false);this.cyl(mseg(hb,b,r*2.3),col,mat,seg||8,0,true)};

/* ---------- shaders ---------- */
var VS_MAIN='#version 300 es\nprecision highp float;layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in vec3 aM;layout(location=4)in vec4 i0;layout(location=5)in vec4 i1;layout(location=6)in vec4 i2;layout(location=7)in vec4 i3;layout(location=8)in vec4 iT;uniform mat4 uVP;out vec3 vN,vW,vC,vM;out float vA;void main(){mat4 m=mat4(i0,i1,i2,i3);vec4 w=m*vec4(aP,1.);vW=w.xyz;vN=mat3(m)*aN;vC=aC*iT.rgb;vM=aM;vA=iT.a;gl_Position=uVP*w;}';
var FS_MAIN='#version 300 es\nprecision mediump float;in vec3 vN,vW,vC,vM;in float vA;uniform vec3 uEye,uL1,uL2,uFogC;uniform float uFog,uAlpha;out vec4 o;'+
 'vec3 env(vec3 r){float h=r.y*.5+.5;vec3 c=mix(vec3(.30,.32,.35),vec3(.86,.9,.97),smoothstep(.15,.85,h));c+=vec3(1.,.97,.9)*pow(max(dot(r,uL1),0.),24.)*1.6;c+=vec3(.8,.9,1.)*pow(max(dot(r,uL2),0.),12.)*.5;c*=1.-.5*smoothstep(.0,-.6,r.y);return c;}'+
 'void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(uEye-vW);float d1=clamp(dot(N,uL1)*.85+.15,0.,1.),d2=max(dot(N,uL2),0.);vec3 amb=mix(vec3(.34,.33,.33),vec3(.66,.70,.78),N.y*.5+.5);'+
 'float ao=mix(.72,1.,smoothstep(.0,.55,vW.y));vec3 base=vC*(amb*ao+d1*vec3(.95,.92,.86)*.85+d2*vec3(.5,.58,.7)*.35);'+
 'vec3 H=normalize(uL1+V);float sp=pow(max(dot(N,H),0.),vM.y)*(.15+vM.x*.9);vec3 R=reflect(-V,N);float fr=pow(1.-max(dot(N,V),0.),3.);'+
 'vec3 metal=vC*env(R)*(.55+.45*fr)+sp*vec3(1.,.95,.88);vec3 col=mix(base+sp*vec3(1.,.95,.9)*.4,metal,vM.x);col+=vC*vM.z*1.4;col+=mix(vec3(.45,.6,.95),vec3(1.),vM.x)*fr*.07*(1.-vM.z);'+
 'float dist=length(uEye-vW);float f=1.-exp(-uFog*dist*uFog*dist);col=mix(col,uFogC,clamp(f,0.,1.));o=vec4(col,vA*uAlpha);}';
var VS_TEX='#version 300 es\nprecision highp float;layout(location=0)in vec2 aP;layout(location=1)in vec2 aU;uniform mat4 uVP,uM;uniform vec2 uRep;out vec2 vU;out vec3 vW;void main(){vec4 w=uM*vec4(aP,0.,1.);vW=w.xyz;vU=aU*uRep;gl_Position=uVP*w;}';
var FS_TEX='#version 300 es\nprecision mediump float;in vec2 vU;in vec3 vW;uniform sampler2D uT;uniform vec4 uTint;uniform vec3 uEye,uFogC;uniform float uFog,uMode,uProg,uLit;out vec4 o;'+
 'void main(){if(uMode>.5){vec2 p=vU-.5;float r=length(p)*2.;float a=atan(p.x,-p.y);float ring=smoothstep(.92,.88,r)*smoothstep(.62,.66,r);float prog=step((a/6.2832+.5),uProg)*ring;float dot_=smoothstep(.16,.12,r);float base=ring*.45;vec3 c=mix(vec3(1.),vec3(.2,1.,.45),step(.001,uProg));o=vec4(mix(vec3(1.),vec3(.2,.95,.4),prog)*(1.),max(max(base,prog),dot_*.9)*uTint.a);return;}'+
 'vec4 t=texture(uT,vU);vec3 c=t.rgb*uTint.rgb;float dist=length(uEye-vW);float f=1.-exp(-uFog*dist*uFog*dist);c=mix(c,uFogC,clamp(f,0.,1.)*uLit);o=vec4(c,t.a*uTint.a);}';
var VS_FS='#version 300 es\nprecision highp float;out vec2 vU;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);vU=p;gl_Position=vec4(p*2.-1.,0.,1.);}';
var FS_DIST='#version 300 es\nprecision highp float;in vec2 vU;uniform sampler2D uT;uniform vec2 uLens,uHalfMM,uTexU;uniform vec4 uTan;uniform float uDist,uK1,uK2;out vec4 o;vec3 bloomT(sampler2D t,vec2 u){vec2 px=1./vec2(textureSize(t,0));vec3 b=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 d=vec2(cos(a),sin(a));b+=max(texture(t,u+d*px*3.).rgb-.7,0.)+max(texture(t,u+d*px*9.).rgb-.7,0.)*.8;}return b/8.;}vec3 gradeC(vec3 c){c=mix(c,c*c*(3.-2.*c),.32);float l=dot(c,vec3(.299,.587,.114));return mix(vec3(l),c,1.05);}void main(){vec2 p=(vU-uLens)*uHalfMM/uDist;float r2=dot(p,p);vec2 q=p*(1.+uK1*r2+uK2*r2*r2);vec2 t=(q-uTan.xz)/(uTan.yw-uTan.xz);if(t.x<0.||t.x>1.||t.y<0.||t.y>1.){o=vec4(0.,0.,0.,1.);return;}vec2 tu=vec2(mix(uTexU.x,uTexU.y,t.x),t.y);vec3 c=texture(uT,tu).rgb;c+=bloomT(uT,tu)*.7;o=vec4(gradeC(c),1.);}';
var FS_BLIT='#version 300 es\nprecision highp float;in vec2 vU;uniform sampler2D uT;out vec4 o;vec3 bloomT(sampler2D t,vec2 u){vec2 px=1./vec2(textureSize(t,0));vec3 b=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 d=vec2(cos(a),sin(a));b+=max(texture(t,u+d*px*3.).rgb-.7,0.)+max(texture(t,u+d*px*9.).rgb-.7,0.)*.8;}return b/8.;}vec3 gradeC(vec3 c){c=mix(c,c*c*(3.-2.*c),.32);float l=dot(c,vec3(.299,.587,.114));return mix(vec3(l),c,1.05);}void main(){vec3 c=texture(uT,vU).rgb;c+=bloomT(uT,vU)*.85;c=gradeC(c);c*=1.-.3*pow(length(vU-.5)*1.25,2.4);o=vec4(c,1.);}';
var VS_SKY=VS_FS;
var FS_SKY='#version 300 es\nprecision highp float;in vec2 vU;uniform mat4 uIV;uniform vec4 uTan;out vec4 o;void main(){vec2 t=mix(uTan.xz,uTan.yw,vU);vec3 d=normalize((uIV*vec4(t,-1.,0.)).xyz);o=vec4(mix(vec3(.05,.06,.08),vec3(.22,.25,.3),smoothstep(-.3,.9,d.y)),1.);}';

function compile(gl,vs,fs){function sh(t,s){var h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error('shader: '+gl.getShaderInfoLog(h));return h}
  var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('link: '+gl.getProgramInfoLog(p));
  var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var inf=gl.getActiveUniform(p,i);u[inf.name]=gl.getUniformLocation(p,inf.name)}
  return{p:p,u:u}}

/* ---------- viewer profiles for Cardboard-class glasses ---------- */
var PROFILES={
  cb2:{name:{en:'Cardboard v2 type (default)',ta:'கார்ட்போர்டு v2 வகை (இயல்பு)'},ild:64,dist:42,k1:.34,k2:.55},
  box:{name:{en:'Generic plastic VR box',ta:'பொது பிளாஸ்டிக் VR பெட்டி'},ild:62,dist:45,k1:.22,k2:.24},
  flat:{name:{en:'No lens correction (test)',ta:'லென்ஸ் திருத்தம் இல்லை (சோதனை)'},ild:64,dist:42,k1:0,k2:0}
};

/* ---------- capability detection ---------- */
function detect(cb){
  var r={webgl2:false,xr:false,gyro:false,gyroPermission:false,touch:('ontouchstart' in window)||navigator.maxTouchPoints>0,mobile:/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent||'')||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform||'')),
    fullscreen:!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen),speech:!!window.speechSynthesis,
    mem:navigator.deviceMemory||0,cores:navigator.hardwareConcurrency||0,gamepad:!!navigator.getGamepads,sensorApi:!!window.RelativeOrientationSensor,wake:!!(navigator.wakeLock),audio:!!(window.AudioContext||window.webkitAudioContext)};
  try{var c=document.createElement('canvas');var g=c.getContext('webgl2');r.webgl2=!!g;if(g){var e=g.getExtension('WEBGL_lose_context');if(e)e.loseContext()}}catch(e){}
  r.gyroPermission=!!(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function');
  var pend=2;function done(){if(--pend===0){r.tier=(r.mem&&r.mem<=2)||(r.cores&&r.cores<=4)?'low':(r.mem>=6&&r.cores>=8?'high':'mid');
      r.mode=r.xr?'vr':(r.gyro||r.gyroPermission)&&r.mobile?'360':'std';cb(r)}}
  if(navigator.xr&&navigator.xr.isSessionSupported){navigator.xr.isSessionSupported('immersive-vr').then(function(s){r.xr=!!s;done()},function(){done()})}else done();
  if(window.DeviceOrientationEvent){var got=false,h=function(e){if(e.alpha!=null||e.beta!=null||e.gamma!=null)got=true};window.addEventListener('deviceorientation',h);
    setTimeout(function(){window.removeEventListener('deviceorientation',h);r.gyro=got;done()},700)}else done();
  return r}

/* ---------- speech ---------- */
var Speech={
  voices:[],init:function(){if(!window.speechSynthesis)return;var f=function(){Speech.voices=speechSynthesis.getVoices()||[]};f();try{speechSynthesis.addEventListener('voiceschanged',f)}catch(e){}},
  voice:function(lang){var p=lang==='ta'?'ta':'en',v=Speech.voices.filter(function(x){return(x.lang||'').toLowerCase().indexOf(p)===0});
    if(lang==='en'){var ind=v.filter(function(x){return/IN/i.test(x.lang)});if(ind.length)return ind[0]}return v[0]||null},
  has:function(lang){return!!Speech.voice(lang)},
  say:function(text,lang,rate,onEnd){if(!window.speechSynthesis){if(onEnd)setTimeout(onEnd,Math.max(2500,text.length*60));return false}
    try{speechSynthesis.cancel()}catch(e){}
    var v=Speech.voice(lang);if(!v){if(onEnd)setTimeout(onEnd,Math.max(2500,text.length*65));return false}
    var u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=rate||.95;var fin=false;u.onend=u.onerror=function(){if(!fin){fin=true;if(onEnd)onEnd()}};
    Speech._u=u;speechSynthesis.speak(u);return true},
  stop:function(){try{speechSynthesis.cancel()}catch(e){}},pause:function(){try{speechSynthesis.pause()}catch(e){}},resume:function(){try{speechSynthesis.resume()}catch(e){}}
};

/* ---------- the engine ---------- */
function Engine(host,opts){
  opts=opts||{};var E=this;E.host=host;E.opts=opts;
  var cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none';cv.tabIndex=0;host.appendChild(cv);E.cv=cv;
  var gl=cv.getContext('webgl2',{antialias:false,alpha:false,xrCompatible:true,powerPreference:'high-performance',preserveDrawingBuffer:!!opts.preserve});
  if(!gl)throw new Error('WebGL2 is not available');E.gl=gl;
  E.pMain=compile(gl,VS_MAIN,FS_MAIN);E.pTex=compile(gl,VS_TEX,FS_TEX);E.pDist=compile(gl,VS_FS,FS_DIST);E.pBlit=compile(gl,VS_FS,FS_BLIT);E.pSky=compile(gl,VS_SKY,FS_SKY);
  /* quad geometry for textured items */
  var qv=new Float32Array([-.5,-.5,0,0,.5,-.5,1,0,.5,.5,1,1,-.5,.5,0,1]);E.qvao=gl.createVertexArray();gl.bindVertexArray(E.qvao);
  var qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,qv,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,16,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,16,8);
  var qi=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,qi);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),gl.STATIC_DRAW);gl.bindVertexArray(null);
  E.emptyVao=gl.createVertexArray();
  E.insts=[];E.quads=[];E.hot=[];E.lights={l1:vnorm([.35,.85,.45]),l2:vnorm([-.6,.35,-.3])};
  E.fog={c:[.07,.08,.1],d:.045};
  /* state */
  E.mode='std';E.vrKind=null;E.profile='cb2';E.ipd=63;E.phoneInch=6.1;E.lensK=1;E.dwell=1.5;E.eyeH=1.2;E.speed=1;E.audioOn=true;
  E.renderScale=opts.scale||1;E.maxScale=E.renderScale;E.quality=2;E.aa=true;
  E.head={q:[0,0,0,1],sensor:false,haveSensor:false};E.rig={pos:[0,1.2,3],yaw:0,pitch:0,tYaw:0,tPitch:0};E.orbit={target:[0,1,0],dist:4,yaw:0,pitch:.25,min:1,max:12};
  E.panel={page:'main',alpha:0,yaw:0,dirty:true,btns:[]};E.sub={text:'',tag:'',t:0};E.gaze={id:null,t:0,cool:0,hit:null,dist:3,progress:0};
  E.fade=0;E.fadeT=0;E.time=0;E.dtAvg=.016;E.frames=0;E.paused=false;E.lang='en';E.pointer={x:0,y:0,has:false};
  E.mod=null;E.cbs={};E.tex={};E.fps=0;
  E._bindInput();E.resize();
  E._loop=E._loop.bind(E);
  window.addEventListener('resize',function(){E.resize()});
}
Engine.prototype.on=function(n,f){this.cbs[n]=f};Engine.prototype.emit=function(n,a){if(this.cbs[n])this.cbs[n](a)};
Engine.prototype.resize=function(){var cv=this.cv,dpr=Math.min(window.devicePixelRatio||1,2),w=Math.max(2,Math.floor(this.host.clientWidth*dpr)),h=Math.max(2,Math.floor(this.host.clientHeight*dpr));
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}if(this._fbo)this._fbo.w=-1};
/* geometry/inst */
Engine.prototype.geom=function(mesh){var gl=this.gl,v=new Float32Array(mesh.v),i=new Uint32Array(mesh.i),g={count:i.length};
  g.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,g.vb);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);g.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,i,gl.STATIC_DRAW);g.tris=i.length/3;return g};
Engine.prototype.inst=function(g,max,o){var gl=this.gl,I={g:g,max:max||1,n:0,data:new Float32Array((max||1)*20),vis:true,blend:false,alpha:1};if(o)for(var k in o)I[k]=o[k];
  I.vao=gl.createVertexArray();gl.bindVertexArray(I.vao);gl.bindBuffer(gl.ARRAY_BUFFER,g.vb);
  for(var a=0;a<4;a++){gl.enableVertexAttribArray(a);}
  gl.vertexAttribPointer(0,3,gl.FLOAT,false,48,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,48,12);gl.vertexAttribPointer(2,3,gl.FLOAT,false,48,24);gl.vertexAttribPointer(3,3,gl.FLOAT,false,48,36);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,g.ib);
  I.buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,I.buf);gl.bufferData(gl.ARRAY_BUFFER,I.data.byteLength,gl.DYNAMIC_DRAW);
  for(a=0;a<5;a++){gl.enableVertexAttribArray(4+a);gl.vertexAttribPointer(4+a,4,gl.FLOAT,false,80,a*16);gl.vertexAttribDivisor(4+a,1)}
  gl.bindVertexArray(null);I.dirty=true;I.eng=this;
  I.setOne=function(M,tint){I.data.set(M||mid(),0);I.data.set(tint||[1,1,1,1],16);I.n=1;I.dirty=true;return I};
  I.put=function(k,M,tint){var o=k*20;I.data.set(M,o);var t=tint||[1,1,1,1];I.data[o+16]=t[0];I.data[o+17]=t[1];I.data[o+18]=t[2];I.data[o+19]=t[3];};
  this.insts.push(I);return I};
Engine.prototype.staticMesh=function(mesh,o){return this.inst(this.geom(mesh),1,o).setOne()};
Engine.prototype.drop=function(I){var k=this.insts.indexOf(I);if(k>=0)this.insts.splice(k,1);var gl=this.gl;gl.deleteBuffer(I.buf);gl.deleteVertexArray(I.vao)};
/* textures */
Engine.prototype.texFromCanvas=function(c,repeat){var gl=this.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,repeat?gl.REPEAT:gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
  var an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);return t};
Engine.prototype.updTex=function(t,c){var gl=this.gl;gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D)};
/* wrapped text -> canvas */
var FONT="'Noto Sans Tamil','Nirmala UI','Latha',system-ui,'Segoe UI',Roboto,sans-serif";
function wrap(ctx,text,maxW){var out=[];String(text).split('\n').forEach(function(par){var words=par.split(' '),line='';words.forEach(function(w){var t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){out.push(line);line=w}else line=t});out.push(line)});return out}
Engine.prototype.textCanvas=function(text,o){o=o||{};var px=o.px||36,W=o.W||768,pad=o.pad==null?18:o.pad,c=document.createElement('canvas'),x=c.getContext('2d');x.font=(o.bold?'700 ':'500 ')+px+'px '+FONT;
  var lines=wrap(x,text,W-pad*2),H=Math.round(lines.length*px*1.28+pad*2);c.width=W;c.height=H;x=c.getContext('2d');x.font=(o.bold?'700 ':'500 ')+px+'px '+FONT;x.textBaseline='top';
  if(o.bg){x.fillStyle=o.bg;var r=o.r==null?18:o.r;x.beginPath();x.moveTo(r,0);x.arcTo(W,0,W,H,r);x.arcTo(W,H,0,H,r);x.arcTo(0,H,0,0,r);x.arcTo(0,0,W,0,r);x.closePath();x.fill()}
  x.fillStyle=o.color||'#fff';x.textAlign=o.center?'center':'left';lines.forEach(function(l,i){x.fillText(l,o.center?W/2:pad,pad+i*px*1.28)});return c};
/* textured quad item */
Engine.prototype.addQuad=function(q){q.vis=q.vis!==false;q.tint=q.tint||[1,1,1,1];q.rep=q.rep||[1,1];q.lit=q.lit==null?0:q.lit;this.quads.push(q);return q};
Engine.prototype.label=function(text,o){o=o||{};var E=this,c=E.textCanvas(text,o),q=E.addQuad({tex:E.texFromCanvas(c),billboard:o.billboard!==false,pos:o.pos||[0,0,0],w:o.w||1,h:0,order:o.order||5,blend:true,depthTest:o.depthTest!==false});
  q.h=q.w*c.height/c.width;q.text=text;q.o=o;q.set=function(t){if(t===q.text)return;q.text=t;var c2=E.textCanvas(t,o);E.updTex(q.tex,c2);q.h=q.w*c2.height/c2.width};return q};
Engine.prototype.clearScene=function(){var E=this;E.insts.slice().forEach(function(i){E.drop(i)});E.quads.forEach(function(q){if(q.tex&&!q.keep)E.gl.deleteTexture(q.tex)});E.quads=[];E.hot=[];E.panelQ=null;E.subQ=null;E.fadeQ=null;E.reticle=null};

/* ---------- input ---------- */
Engine.prototype._bindInput=function(){var E=this,cv=E.cv,down=null,moved=0;
  function pt(e){var r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}}
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);down={x:e.clientX,y:e.clientY,id:e.pointerId};moved=0;E.pointer=Object.assign(pt(e),{has:true})});
  cv.addEventListener('pointermove',function(e){var p=pt(e);E.pointer={x:p.x,y:p.y,has:true};if(!down)return;var dx=e.clientX-down.x,dy=e.clientY-down.y;down.x=e.clientX;down.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
    var k=.0055;if(E.mode==='std'){E.orbit.yaw-=dx*k;E.orbit.pitch=clamp(E.orbit.pitch+dy*k,-.2,1.55)}else if(E.head.haveSensor){E.rig.yaw-=dx*k*.8}else{E.rig.tYaw-=dx*k*.8;E.rig.tPitch=clamp(E.rig.tPitch+dy*k*.8,-1.4,1.4)}});
  function up(e){if(!down)return;var was=moved<8;down=null;if(was){if(E.mode==='vr'&&E.vrKind==='cardboard'){E.activateGaze()}else if(E.mode==='360'){E.activateGaze(true)}else E.pickPointer()}}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(){down=null});
  cv.addEventListener('wheel',function(e){if(E.mode==='std'){e.preventDefault();E.orbit.dist=clamp(E.orbit.dist*(1+Math.sign(e.deltaY)*.08),E.orbit.min,E.orbit.max)}},{passive:false});
  /* pinch zoom (touch, std mode) */
  var pts={};cv.addEventListener('touchstart',function(e){if(e.touches.length===2){pts.d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)}},{passive:true});
  cv.addEventListener('touchmove',function(e){if(e.touches.length===2&&pts.d&&E.mode==='std'){var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);E.orbit.dist=clamp(E.orbit.dist*pts.d/d,E.orbit.min,E.orbit.max);pts.d=d}},{passive:true});
  document.addEventListener('keydown',function(e){if(!E.active)return;var k=e.key;
    if(k===' '||k==='Enter'&&E.mode==='vr'){E.emit('key','play');e.preventDefault()}else if(k==='ArrowRight'||k==='PageDown'){E.emit('key','next');e.preventDefault()}else if(k==='ArrowLeft'||k==='PageUp'){E.emit('key','prev');e.preventDefault()}
    else if(k==='r'||k==='R'){E.recentre()}else if(k==='Escape'){E.emit('key','exit')}else if(k==='b'||k==='B'){E.emit('key','menu')}});
  /* orientation sensors */
  E._ori=function(ev){if(ev.alpha==null&&ev.beta==null)return;if(E.sensorKind==='sensor')return;E.sensorKind='orientation';E.head.haveSensor=true;
    var a=(ev.alpha||0)*D2R,b=(ev.beta||0)*D2R,g=(ev.gamma||0)*D2R;
    var qy=qax(0,1,0,a),qx=qax(1,0,0,b),qz=qax(0,0,1,-g);var q=qmul(qmul(qy,qx),qz);q=qmul(q,[-Math.SQRT1_2,0,0,Math.SQRT1_2]);
    var so=(screen.orientation&&screen.orientation.angle)||window.orientation||0;q=qmul(q,qax(0,0,1,-so*D2R));E.head.sq=q;E.head.t=performance.now()};
};
Engine.prototype.startSensors=function(){var E=this,p=Promise.resolve('granted');
  if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){p=DeviceOrientationEvent.requestPermission().catch(function(){return'denied'})}
  return p.then(function(st){if(st!=='granted')return false;
    var started=false;
    if(window.RelativeOrientationSensor){try{var s=new RelativeOrientationSensor({frequency:60,referenceFrame:'screen'});
      s.addEventListener('reading',function(){var d=s.quaternion;if(!d)return;E.sensorKind='sensor';E.head.haveSensor=true;E.head.sq=qmul([-Math.SQRT1_2,0,0,Math.SQRT1_2],[d[0],d[1],d[2],d[3]]);E.head.t=performance.now()});
      s.addEventListener('error',function(){E.sensorKind=null;window.addEventListener('deviceorientation',E._ori)});s.start();E._sensor=s;started=true}catch(e){}}
    window.addEventListener('deviceorientation',E._ori);E._sensorOn=true;return true})};
Engine.prototype.stopSensors=function(){window.removeEventListener('deviceorientation',this._ori);if(this._sensor){try{this._sensor.stop()}catch(e){}this._sensor=null}this._sensorOn=false;this.sensorKind=null;this.head.haveSensor=false};

/* ---------- head pose / cameras ---------- */
Engine.prototype.headQuat=function(){var E=this,r=E.rig,qs=E.head.haveSensor&&E.head.sq?E.head.sq:qmul(qax(0,1,0,0),qax(1,0,0,r.tPitch));
  if(E.head.haveSensor){return qmul(qax(0,1,0,r.yaw+r.tYaw+(E.yawBias||0)),qs)}
  return qmul(qax(0,1,0,r.yaw+r.tYaw),qax(1,0,0,r.tPitch))};
Engine.prototype.forward=function(q){return qrot(q,[0,0,-1])};
Engine.prototype.recentre=function(){var E=this;if(E.xrSession&&E.xrYaw!=null){E.xrRecentre=true;return}
  if(E.head.haveSensor&&E.head.sq){var f=qrot(E.head.sq,[0,0,-1]);var psi=Math.atan2(-f[0],-f[2]);E.rig.yaw=-psi+E.rig.baseYaw||0;E.rig.tYaw=0}else{E.rig.tYaw=0;E.rig.yaw=E.rig.baseYaw||0;E.rig.tPitch=0}};
Engine.prototype.setStation=function(st,instant){var E=this;E.rig.pos=st.pos.slice();var l=st.look||[0,st.pos[1],st.pos[2]-1],d=vsub(l,st.pos);E.rig.baseYaw=Math.atan2(-d[0],-d[2]);
  if(st.orbit){E.orbit.target=st.orbit.target.slice();E.orbit.dist=st.orbit.dist;E.orbit.min=st.orbit.min||1;E.orbit.max=st.orbit.max||14;if(st.orbit.yaw!=null)E.orbit.yaw=st.orbit.yaw;if(st.orbit.pitch!=null)E.orbit.pitch=st.orbit.pitch}
  E.rig.tPitch=0;E.rig.tYaw=0;E.recentre()};
/* blink teleport: fade out, apply, fade in */
Engine.prototype.teleport=function(st,cb){var E=this;if(E.mode==='std'){E.setStation(st);if(cb)cb();return}
  E.tp={st:st,cb:cb,phase:0,t:0}};

/* ---------- audio ---------- */
Engine.prototype.audioInit=function(){var E=this;if(E.ac||!(window.AudioContext||window.webkitAudioContext))return;try{E.ac=new(window.AudioContext||window.webkitAudioContext)();E.tones={}}catch(e){}};
Engine.prototype.tone=function(id,pos,freq,gain){var E=this;if(!E.ac)return;var t=E.tones[id];if(!t){var o=E.ac.createOscillator(),g=E.ac.createGain(),p=E.ac.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=1.5;o.type='sine';o.connect(g);g.connect(p);p.connect(E.ac.destination);g.gain.value=0;o.start();t={o:o,g:g,p:p};E.tones[id]=t}
  var now=E.ac.currentTime;t.o.frequency.setTargetAtTime(freq,now,.05);t.g.gain.setTargetAtTime(E.audioOn?gain:0,now,.08);
  if(t.p.positionX){t.p.positionX.value=pos[0];t.p.positionY.value=pos[1];t.p.positionZ.value=pos[2]}else t.p.setPosition(pos[0],pos[1],pos[2])};
Engine.prototype.audioListener=function(pos,q){var E=this;if(!E.ac)return;var L=E.ac.listener,f=qrot(q,[0,0,-1]),u=qrot(q,[0,1,0]);
  if(L.positionX){L.positionX.value=pos[0];L.positionY.value=pos[1];L.positionZ.value=pos[2];L.forwardX.value=f[0];L.forwardY.value=f[1];L.forwardZ.value=f[2];L.upX.value=u[0];L.upY.value=u[1];L.upZ.value=u[2]}else{L.setPosition(pos[0],pos[1],pos[2]);L.setOrientation(f[0],f[1],f[2],u[0],u[1],u[2])}};
Engine.prototype.audioStop=function(){var E=this;if(!E.ac)return;for(var k in E.tones){try{E.tones[k].o.stop()}catch(e){}}E.tones={};try{E.ac.close()}catch(e){}E.ac=null};

/* ---------- picking ---------- */
function rayQuad(o,d,M){var iM=minv(M),lo=mxv(iM,o),ld=[iM[0]*d[0]+iM[4]*d[1]+iM[8]*d[2],iM[1]*d[0]+iM[5]*d[1]+iM[9]*d[2],iM[2]*d[0]+iM[6]*d[1]+iM[10]*d[2]];
  if(Math.abs(ld[2])<1e-6)return null;var t=-lo[2]/ld[2];if(t<=0)return null;var x=lo[0]+ld[0]*t,y=lo[1]+ld[1]*t;if(Math.abs(x)>.5||Math.abs(y)>.5)return null;return{t:t,u:x+.5,v:y+.5}}
function raySphere(o,d,c,r){var oc=vsub(o,c),b=vdot(oc,d),cc=vdot(oc,oc)-r*r,h=b*b-cc;if(h<0)return null;var t=-b-Math.sqrt(h);if(t<0)t=-b+Math.sqrt(h);return t>0?{t:t}:null}
Engine.prototype.cast=function(o,d){var E=this,best=null;
  E.hot.forEach(function(h){if(h.vis===false)return;var r=raySphere(o,d,h.pos,h.r||.12);if(r&&(!best||r.t<best.t))best={t:r.t,h:h,id:h.id}});
  var pq=E.panelQ;if(pq&&pq.vis&&E.panel.alpha>.45){var M=E.quadModel(pq,null),r=rayQuad(o,d,M);if(r&&(!best||r.t<best.t+.05)){var b=E.panelHit(r.u,r.v);best={t:r.t,id:b?'ui:'+b.id:'ui:none',ui:b,u:r.u,v:r.v,panel:true}}}
  if(E.exitQ&&E.exitQ.vis){var M2=E.quadModel(E.exitQ,null),r2=rayQuad(o,d,M2);if(r2&&(!best||r2.t<best.t)){best={t:r2.t,id:'exit',exit:true}}}
  return best};
Engine.prototype.panelHit=function(u,v){var b=this.panel.btns,x=u*1024,y=(1-v)*this.panel.H;for(var i=0;i<b.length;i++){var q=b[i];if(x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h)return q}return null};
Engine.prototype.pointerRay=function(){var E=this;if(!E.cam||!E.pointer.has)return null;var p=E.pointer,ndc=[p.x*2-1,1-p.y*2],iv=minv(E.cam.vp);
  function un(m,v){var x=m[0]*v[0]+m[4]*v[1]+m[8]*v[2]+m[12]*v[3],y=m[1]*v[0]+m[5]*v[1]+m[9]*v[2]+m[13]*v[3],z=m[2]*v[0]+m[6]*v[1]+m[10]*v[2]+m[14]*v[3],w=m[3]*v[0]+m[7]*v[1]+m[11]*v[2]+m[15]*v[3];return[x/w,y/w,z/w]}
  var n=un(iv,[ndc[0],ndc[1],-1,1]),f=un(iv,[ndc[0],ndc[1],1,1]);return{o:E.cam.eye,d:vnorm(vsub(f,n))}};
Engine.prototype.pickPointer=function(){var E=this,r=E.pointerRay();if(!r)return;var hit=E.cast(r.o,r.d);if(hit&&hit.h)E.emit('hotspot',hit.h)};
Engine.prototype.activateGaze=function(fromTap){var E=this,h=E.gaze.hit;if(!h)return;E._activate(h)};
Engine.prototype._activate=function(h){var E=this;if(h.exit){E.emit('key','exit');return}if(h.ui){E.emit('ui',h.ui);return}if(h.h)E.emit('hotspot',h.h)};

/* ---------- panel (world-space gaze UI) ---------- */
Engine.prototype.setPanel=function(page,btns,title){var E=this;E.panel.page=page;E.panel.title=title||'';E.panel.btns=btns||[];E.panel.dirty=true};
Engine.prototype.drawPanel=function(){var E=this,P=E.panel;if(!E.panelQ||!P.dirty&&!P.hoverDirty)return;
  var W=1024,H=P.H=Math.max(300,P.btns.reduce(function(m,b){return Math.max(m,b.y+b.h+30)},300));
  if(!P.cv){P.cv=document.createElement('canvas')}if(P.cv.width!==W||P.cv.height!==H){P.cv.width=W;P.cv.height=H}
  var x=P.cv.getContext('2d');x.clearRect(0,0,W,H);x.fillStyle='rgba(12,18,28,.86)';x.beginPath();var r=34;x.moveTo(r,0);x.arcTo(W,0,W,H,r);x.arcTo(W,H,0,H,r);x.arcTo(0,H,0,0,r);x.arcTo(0,0,W,0,r);x.closePath();x.fill();
  x.strokeStyle='rgba(120,180,255,.5)';x.lineWidth=4;x.stroke();
  P.btns.forEach(function(b){var hov=E.gaze.id==='ui:'+b.id,pr=hov?E.gaze.progress:0;
    x.fillStyle=b.kind==='label'?'rgba(0,0,0,0)':(b.on?'rgba(30,120,90,.95)':b.kind==='danger'?'rgba(150,40,40,.95)':hov?'rgba(50,90,160,.98)':'rgba(34,48,72,.95)');
    if(b.kind!=='label'){x.beginPath();var rr=22;x.moveTo(b.x+rr,b.y);x.arcTo(b.x+b.w,b.y,b.x+b.w,b.y+b.h,rr);x.arcTo(b.x+b.w,b.y+b.h,b.x,b.y+b.h,rr);x.arcTo(b.x,b.y+b.h,b.x,b.y,rr);x.arcTo(b.x,b.y,b.x+b.w,b.y,rr);x.closePath();x.fill();
      if(hov){x.fillStyle='rgba(120,230,160,.55)';x.fillRect(b.x,b.y+b.h-12,b.w*pr,12)}x.strokeStyle='rgba(160,200,255,.35)';x.lineWidth=2;x.stroke()}
    x.fillStyle=b.disabled?'#7a8596':'#fff';x.font=(b.kind==='label'?'500 ':'700 ')+(b.px||34)+'px '+FONT;x.textBaseline='middle';x.textAlign=b.align||'center';
    var tx=b.align==='left'?b.x+16:b.x+b.w/2,lines=wrap(x,b.text,b.w-24),lh=(b.px||34)*1.2,y0=b.y+b.h/2-(lines.length-1)*lh/2;lines.forEach(function(l,i){x.fillText(l,tx,y0+i*lh)})});
  P.q=null;E.updTex(E.panelQ.tex,P.cv);E.panelQ.h=E.panelQ.w*H/W;P.dirty=false;P.hoverDirty=false};

/* ---------- start / stop ---------- */
Engine.prototype.start=function(mod,o){var E=this;o=o||{};E.stop(true);E.mod=mod;E.active=true;E.clearScene();E.time=0;E.fade=0;E.tp=null;
  /* generic HUD quads */
  var pc=document.createElement('canvas');pc.width=1024;pc.height=600;E.panelQ=E.addQuad({tex:E.texFromCanvas(pc),keep:false,pos:[0,0,0],w:1.5,h:.88,order:9,blend:true,depthTest:false,isPanel:true});E.panelQ.vis=false;
  var sc=document.createElement('canvas');sc.width=8;sc.height=8;E.subQ=E.label(' ',{w:1.3,px:34,W:900,bg:'rgba(8,12,20,.78)',billboard:false,order:10,depthTest:false});E.subQ.vis=false;E.subQ.headLocked=true;
  var ec=E.textCanvas('EXIT',{px:60,W:420,center:true,bg:'rgba(170,40,40,.92)',r:210,pad:40});E.exitQ=E.addQuad({tex:E.texFromCanvas(ec),keep:false,pos:[0,0,0],w:.55,h:.55*ec.height/ec.width,flat:true,order:2,blend:true,vis:false});E.exitQ.text='EXIT';
  var fc=document.createElement('canvas');fc.width=2;fc.height=2;var fx=fc.getContext('2d');fx.fillStyle='#000';fx.fillRect(0,0,2,2);E.fadeQ=E.addQuad({tex:E.texFromCanvas(fc),pos:[0,0,0],w:3,h:3,order:20,blend:true,depthTest:false,headLocked:true,vis:false,isFade:true});E.fadeQ.dist=.3;
  var rc=document.createElement('canvas');rc.width=2;rc.height=2;E.reticle=E.addQuad({tex:E.texFromCanvas(rc),pos:[0,0,0],w:.1,h:.1,order:15,blend:true,depthTest:false,mode:1,vis:false,isRet:true});
  mod.init(E,o);E.lastT=performance.now();
  if(!E.running){E.running=true;E.raf=requestAnimationFrame(E._loop)}};
Engine.prototype.stop=function(keep){var E=this;if(E.xrSession){try{E.xrSession.end()}catch(e){}}E.active=false;if(E.mod&&E.mod.dispose)try{E.mod.dispose(E)}catch(e){}E.mod=null;Speech.stop();E.audioStop();
  if(!keep){E.running=false;cancelAnimationFrame(E.raf);E.clearScene();E.stopSensors();E._releaseWake()}};
Engine.prototype._releaseWake=function(){if(this._wake){try{this._wake.release()}catch(e){}this._wake=null}};

/* ---------- mode control ---------- */
Engine.prototype.setMode=function(mode,kind){var E=this;E.mode=mode;E.vrKind=kind||null;E.gaze.id=null;E.gaze.t=0;E.panel.alpha=0;E.panel.dirty=true;E.emit('mode',mode);
  if(mode==='std'){E.stopSensors()}
  if(mode==='vr'||mode==='360'){E.recentre()}};
Engine.prototype.enterCardboard=function(){var E=this;
  var tasks=[E.startSensors()];
  if(navigator.wakeLock&&navigator.wakeLock.request)tasks.push(navigator.wakeLock.request('screen').then(function(w){E._wake=w}).catch(function(){}));
  var fs=E.host.requestFullscreen||E.host.webkitRequestFullscreen,p=fs?Promise.resolve(fs.call(E.host)).catch(function(){}):Promise.resolve();
  tasks.push(p.then(function(){if(screen.orientation&&screen.orientation.lock)return screen.orientation.lock('landscape').catch(function(){})}));
  E.audioInit();
  return Promise.all(tasks).then(function(r){E.setMode('vr','cardboard');E.resize();return r[0]})};
Engine.prototype.enter360=function(){var E=this;return E.startSensors().then(function(ok){E.audioInit();E.setMode('360');return ok})};
Engine.prototype.enterXR=function(){var E=this;if(!navigator.xr)return Promise.reject(new Error('WebXR not available'));
  E.audioInit();return navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor']}).then(function(s){
    E.xrSession=s;var gl=E.gl;return gl.makeXRCompatible().then(function(){
      s.updateRenderState({baseLayer:new XRWebGLLayer(s,gl,{antialias:true,alpha:false})});return s.requestReferenceSpace('local')}).then(function(ref){
      E.xrRef=ref;E.xrYaw=0;E.setMode('vr','xr');
      s.addEventListener('select',function(ev){var h=E._xrHit;if(h)E._activate(h)});
      s.addEventListener('end',function(){E.xrSession=null;E.xrRef=null;E.xrYaw=null;E.setMode('360');E.raf=requestAnimationFrame(E._loop)});
      cancelAnimationFrame(E.raf);s.requestAnimationFrame(function f(t,fr){E._xrFrame(t,fr);if(E.xrSession)E.xrSession.requestAnimationFrame(f)});return true})})};
Engine.prototype.exitVR=function(){var E=this;if(E.xrSession){try{E.xrSession.end()}catch(e){}}
  if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(function(){});if(screen.orientation&&screen.orientation.unlock)try{screen.orientation.unlock()}catch(e){}
  E._releaseWake();E.setMode('360')};

/* ---------- frame ---------- */
Engine.prototype._loop=function(){var E=this;if(!E.running)return;E.raf=requestAnimationFrame(E._loop);E.frame()};
Engine.prototype.frame=function(ov){var E=this,now=performance.now(),dt=Math.min(.1,(now-(E.lastT||now))/1000);E.lastT=now;if(!E.mod)return;E.emit('tick',dt);
  E.dtAvg+= (dt-E.dtAvg)*.05;E.frames++;E.time+=dt;E.fps=1/E.dtAvg;
  E._adapt(dt);
  var pdt=E.paused?0:dt;
  /* teleport blink */
  var tp=E.tp;if(tp){tp.t+=dt;if(tp.phase===0){E.fade=clamp(tp.t/.22,0,1);if(tp.t>=.22){E.setStation(tp.st);if(tp.cb)tp.cb();tp.phase=1;tp.t=0}}else{E.fade=1-clamp(tp.t/.3,0,1);if(tp.t>=.3){E.fade=0;E.tp=null}}}
  E.mod.update(pdt,E,dt);
  /* head and cameras */
  var hq=ov?ov.q:E.headQuat(),pos=ov?ov.pos:E.rig.pos;
  if(!ov&&E.mode==='std'){var o=E.orbit;pos=[o.target[0]+o.dist*Math.sin(o.yaw)*Math.cos(o.pitch),o.target[1]+o.dist*Math.sin(o.pitch),o.target[2]+o.dist*Math.cos(o.yaw)*Math.cos(o.pitch)];
    var f=vnorm(vsub(o.target,pos));E._headFwd=f}else E._headFwd=qrot(hq,[0,0,-1]);
  E.headPos=pos;E.headQ=hq;
  E.audioListener(pos,E.mode==='std'?qmul(qax(0,1,0,E.orbit.yaw),qax(1,0,0,-E.orbit.pitch)):hq);
  E._updateGaze(dt,pos,E._headFwd,hq,ov&&ov.ray);
  E._applyHud(dt,pos,hq);
  if(!ov)E._render(pos,hq);
  E.cam=E._lastCam;
  E.hoverHot=null;if(E.mode==='std'){var pr=E.pointerRay();if(pr){var hh=E.cast(pr.o,pr.d);if(hh&&hh.h)E.hoverHot=hh.h}}
  if(E.mode!=='vr')E.panel.alpha=0};
Engine.prototype._adapt=function(dt){var E=this;if(E.frames%45!==0)return;var tgt=E.mode==='vr'?1/50:1/40,a=E.dtAvg;
  if(a>tgt*1.25&&E.renderScale>.5){E.renderScale=Math.max(.5,E.renderScale-.1);if(E._fbo)E._fbo.w=-1;if(E.quality>0)E.quality--;E.emit('quality',{scale:E.renderScale,q:E.quality});if(E.mod&&E.mod.setQuality)E.mod.setQuality(E.quality)}
  else if(a<tgt*.62&&E.frames>600&&E.renderScale<E.maxScale){E.renderScale=Math.min(E.maxScale,E.renderScale+.05);if(E._fbo)E._fbo.w=-1}};
Engine.prototype._updateGaze=function(dt,pos,fwd,hq,ray){var E=this,G=E.gaze,useGaze=(E.mode==='vr'||E.mode==='360');
  if(E.reticle)E.reticle.vis=false;
  if(!useGaze){G.hit=null;G.id=null;G.t=0;return}
  var hit=ray?E.cast(ray.o,ray.d):E.cast(pos,fwd);G.hit=hit;var id=hit?hit.id:null;
  if(id!==G.id){G.id=id;G.t=0;G.progress=0;E.panel.hoverDirty=true}
  G.cool=Math.max(0,G.cool-dt);
  if(hit&&id!=='ui:none'&&G.cool<=0){var needs=hit.exit?E.dwell*1.4:E.dwell;G.t+=dt;G.progress=clamp(G.t/needs,0,1);E.panel.hoverDirty=true;
    if(G.t>=needs){var rep=hit.ui&&hit.ui.repeat;G.t=0;G.progress=0;G.cool=rep?.45:.8;E._activate(hit)}}
  else if(!hit||id==='ui:none'){G.t=0;G.progress=0}
  G.dist=hit?clamp(hit.t,.8,8):3;
  E._ret={pos:vadd(pos,vmul(fwd,G.dist)),prog:G.progress,on:!!(hit&&id!=='ui:none')}};
Engine.prototype._applyHud=function(dt,pos,hq){var E=this,vr=E.mode==='vr';var Pn=E.panel;
  /* panel placement: low in the view, follows heading lazily; visible when looking down */
  if(E.panelQ){var f=qrot(hq,[0,0,-1]),yaw=Math.atan2(-f[0],-f[2]),pitch=Math.asin(clamp(f[1],-1,1));
    if(!Pn.init){Pn.yaw=yaw;Pn.init=true}var dy=Math.atan2(Math.sin(yaw-Pn.yaw),Math.cos(yaw-Pn.yaw));if(Math.abs(dy)>1.3)Pn.yaw+=dy*Math.min(1,dt*1.6);
    var want=vr&&!E.exitHidden?smooth(-.18,-.42,pitch):0;Pn.alpha+=(want-Pn.alpha)*Math.min(1,dt*8);
    E.panelQ.vis=vr&&Pn.alpha>.02;E.panelQ.tint=[1,1,1,Pn.alpha];
    var dist=1.35,cy=pos[1]-.62;E.panelQ.pos=[pos[0]-Math.sin(Pn.yaw)*dist,cy,pos[2]-Math.cos(Pn.yaw)*dist];E.panelQ.yaw=Pn.yaw;E.panelQ.tilt=-.62;
    /* exit disc on the floor below the viewer (look straight down) */
    E.exitQ.vis=vr;E.exitQ.pos=[pos[0]-Math.sin(Pn.yaw)*.12,Math.max(.02,pos[1]-1.15),pos[2]-Math.cos(Pn.yaw)*.12];E.exitQ.yaw=Pn.yaw;E.exitQ.tint=[1,1,1,smooth(-.6,-1.0,pitch)*.0+1];
    E.drawPanel()}
  /* subtitle: head-locked at ~1.5 m, slightly below centre */
  if(E.subQ){var s=E.sub;E.subQ.vis=vr&&!!s.text&&(s.t>0||s.hold);if(s.t>0&&!s.hold)s.t-=dt;if(E.subQ.text!==(s.text||' '))E.subQ.set(s.text||' ');E.subQ.pos=[0,-.40-E.subQ.h/2,-1.5];E.subQ.w=1.1}
  if(E.reticle&&E._ret&&(vr||E.mode==='360')){var r=E._ret;E.reticle.vis=true;E.reticle.pos=r.pos;var s2=r.on?.05:.036;E.reticle.w=E.reticle.h=Math.max(.05,Math.hypot(r.pos[0]-pos[0],r.pos[1]-pos[1],r.pos[2]-pos[2]))*.052*(r.on?1.3:1);E.reticle.prog=r.prog;E.reticle.tint=[1,1,1,r.on?1:.75]}
  if(E.fadeQ){E.fadeQ.vis=E.fade>.01;E.fadeQ.tint=[1,1,1,E.fade]}};

/* ---------- rendering ---------- */
Engine.prototype._ensureFbo=function(w,h){var E=this,gl=E.gl;if(E._fbo&&E._fbo.w===w&&E._fbo.h===h)return E._fbo;
  if(E._fbo){gl.deleteFramebuffer(E._fbo.msFb);gl.deleteFramebuffer(E._fbo.rsFb);gl.deleteTexture(E._fbo.tex);gl.deleteRenderbuffer(E._fbo.cr);gl.deleteRenderbuffer(E._fbo.dr)}
  var f={w:w,h:h};f.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,f.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  f.rsFb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f.rsFb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,f.tex,0);
  var samples=E.aa&&E.quality>0?Math.min(4,gl.getParameter(gl.MAX_SAMPLES)):0;f.samples=samples;
  f.cr=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,f.cr);if(samples)gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,gl.RGBA8,w,h);else gl.renderbufferStorage(gl.RENDERBUFFER,gl.RGBA8,w,h);
  f.dr=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,f.dr);if(samples)gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,gl.DEPTH_COMPONENT24,w,h);else gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);
  f.msFb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f.msFb);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,f.cr);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,f.dr);
  E._fbo=f;return f};
Engine.prototype.profileData=function(){var E=this,p=PROFILES[E.profile]||PROFILES.cb2;return{ild:E.ild2||p.ild,dist:p.dist,k1:p.k1*E.lensK,k2:p.k2*E.lensK}};
/* per-eye geometry for Cardboard fallback: returns {cx,cy,tan:[l,r,b,t],halfMM:[w,h]} for eye 0/1 */
Engine.prototype.eyeGeom=function(e,Wpx,Hpx){var E=this,pr=E.profileData(),a=Wpx/Hpx,Wmm=E.phoneInch*25.4*a/Math.sqrt(1+a*a),Hmm=Wmm/a,hw=Wmm/2;
  var cx=e===0?1-pr.ild/Wmm:pr.ild/Wmm,cy=.5;
  var xs=[-cx*hw,(1-cx)*hw],ys=[-Hmm/2,Hmm/2],l=1e9,r=-1e9,b=1e9,t=-1e9;
  for(var i=0;i<=16;i++){for(var j=0;j<=16;j++){var x=xs[0]+(xs[1]-xs[0])*i/16,y=ys[0]+(ys[1]-ys[0])*j/16;if(i>0&&i<16&&j>0&&j<16)continue;
    var px=x/pr.dist,py=y/pr.dist,r2=px*px+py*py,f=1+pr.k1*r2+pr.k2*r2*r2,qx=px*f,qy=py*f;l=Math.min(l,qx);r=Math.max(r,qx);b=Math.min(b,qy);t=Math.max(t,qy)}}
  /* clamp very wide frustums for performance/quality */
  var lim=2.2;l=Math.max(l,-lim);r=Math.min(r,lim);b=Math.max(b,-lim);t=Math.min(t,lim);
  return{cx:cx,cy:cy,tan:[l,r,b,t],halfMM:[hw,Hmm],dist:pr.dist,k1:pr.k1,k2:pr.k2,Wmm:Wmm,Hmm:Hmm}};
Engine.prototype._render=function(pos,hq){var E=this,gl=E.gl,W=E.cv.width,H=E.cv.height;
  var sc=E.renderScale,fw=Math.max(16,Math.floor(W*sc)),fh=Math.max(16,Math.floor(H*sc)),f=E._ensureFbo(fw,fh);
  gl.bindFramebuffer(gl.FRAMEBUFFER,f.msFb);gl.disable(gl.SCISSOR_TEST);gl.clearColor(.05,.06,.08,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  var views=[];
  if(E.mode==='vr'&&E.vrKind==='cardboard'){var hw=Math.floor(fw/2);
    for(var e=0;e<2;e++){var g=E.eyeGeom(e,W,H),off=(e===0?-1:1)*E.ipd/2000,right=qrot(hq,[1,0,0]),eye=vadd(pos,vmul(right,off));
      var cam=vmul(1,1);var cm=mmul(mtr(eye[0],eye[1],eye[2]),mq(hq));var view=minv(cm);var proj=mpersp(g.tan[0],g.tan[1],g.tan[2],g.tan[3],.05,120);
      views.push({vp:[e*hw,0,hw,fh],view:view,proj:proj,eye:eye,cm:cm,g:g,tan:g.tan})}}
  else{var asp=W/H,tf=Math.tan((E.mode==='std'?62:E.mode==='360'?75:60)*D2R/2),tn=[-tf*asp,tf*asp,-tf,tf];
    var cm2;if(E.mode==='std'){var t=E.orbit.target,fw2=vnorm(vsub(t,pos)),yaw=Math.atan2(-fw2[0],-fw2[2]),pit=Math.asin(fw2[1]);cm2=mmul(mtr(pos[0],pos[1],pos[2]),mmul(mry(yaw),mrx(pit)))}else cm2=mmul(mtr(pos[0],pos[1],pos[2]),mq(hq));
    views.push({vp:[0,0,fw,fh],view:minv(cm2),proj:mpersp(tn[0],tn[1],tn[2],tn[3],.05,120),eye:pos,cm:cm2,tan:tn})}
  E._views=views;  views.forEach(function(v){E._drawEye(v)});
  E._lastCam={vp:mmul(views[0].proj,views[0].view),eye:views[0].eye};
  /* resolve and present */
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,f.msFb);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,f.rsFb);gl.blitFramebuffer(0,0,fw,fh,0,0,fw,fh,gl.COLOR_BUFFER_BIT,gl.NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindVertexArray(E.emptyVao);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,f.tex);
  if(E.mode==='vr'&&E.vrKind==='cardboard'){var hwp=Math.floor(W/2);gl.useProgram(E.pDist.p);var U=E.pDist.u;gl.uniform1i(U.uT,0);
    for(var e2=0;e2<2;e2++){var g2=views[e2].g;gl.viewport(e2*hwp,0,hwp,H);gl.uniform2f(U.uLens,g2.cx,g2.cy);gl.uniform2f(U.uHalfMM,g2.halfMM[0],g2.halfMM[1]);gl.uniform1f(U.uDist,g2.dist);gl.uniform1f(U.uK1,g2.k1);gl.uniform1f(U.uK2,g2.k2);
      gl.uniform4f(U.uTan,g2.tan[0],g2.tan[1],g2.tan[2],g2.tan[3]);gl.uniform2f(U.uTexU,views[e2].vp[0]/fw,(views[e2].vp[0]+views[e2].vp[2])/fw);gl.drawArrays(gl.TRIANGLES,0,3)}
    /* thin divider between eyes */
    gl.enable(gl.SCISSOR_TEST);gl.scissor(hwp-1,0,2,H);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.SCISSOR_TEST)}
  else{gl.viewport(0,0,W,H);gl.useProgram(E.pBlit.p);gl.uniform1i(E.pBlit.u.uT,0);gl.drawArrays(gl.TRIANGLES,0,3)}};
Engine.prototype.quadModel=function(q,right_up,eye){var E=this,w=q.w,h=q.h;
  if(q.headLocked){/* placed in head space: pos is offset relative to head (x right,y up,-z forward) */
    var hm=mmul(mtr(E.headPos[0],E.headPos[1],E.headPos[2]),mq(E.headQ)),base=E.mode==='std'?null:hm;
    if(q.isFade){return mmul(base||hm,mmul(mtr(0,0,-q.dist),msc(w*2,h*2,1)))}
    return mmul(base||hm,mmul(mtr(q.pos[0],q.pos[1],q.pos[2]),msc(w,h,1)))}
  if(q.billboard){var r=right_up?right_up.r:[1,0,0],u=right_up?right_up.u:[0,1,0],f=vcross(r,u);var m=mid();m[0]=r[0]*w;m[1]=r[1]*w;m[2]=r[2]*w;m[4]=u[0]*h;m[5]=u[1]*h;m[6]=u[2]*h;m[8]=f[0];m[9]=f[1];m[10]=f[2];m[12]=q.pos[0];m[13]=q.pos[1];m[14]=q.pos[2];return m}
  if(q.flat){return mmul(mtr(q.pos[0],q.pos[1],q.pos[2]),mmul(mry(q.yaw||0),mmul(mrx(-PI/2),msc(w,h,1))))}
  if(q.model){return q.model}
  var M=mtr(q.pos[0],q.pos[1],q.pos[2]);M=mmul(M,mry(q.yaw||0));if(q.tilt)M=mmul(M,mrx(q.tilt));return mmul(M,msc(w,h,1))};
Engine.prototype._drawEye=function(v){var E=this,gl=E.gl,vp=v.vp;gl.viewport(vp[0],vp[1],vp[2],vp[3]);gl.enable(gl.SCISSOR_TEST);gl.scissor(vp[0],vp[1],vp[2],vp[3]);gl.clearColor(.05,.06,.08,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.SCISSOR_TEST);
  var VP=mmul(v.proj,v.view);E._drawScene(v,VP)};
Engine.prototype._drawScene=function(v,VP){var E=this,gl=E.gl,eye=v.eye,L=E.lights;var pm_=v.proj;v={proj:v.proj,view:v.view,eye:v.eye,cm:v.cm,tan:[(pm_[8]-1)/pm_[0],(pm_[8]+1)/pm_[0],(pm_[9]-1)/pm_[5],(pm_[9]+1)/pm_[5]]};
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.disable(gl.BLEND);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);
  /* sky */
  gl.disable(gl.DEPTH_TEST);gl.useProgram(E.pSky.p);gl.uniformMatrix4fv(E.pSky.u.uIV,false,v.cm);gl.uniform4f(E.pSky.u.uTan,v.tan[0],v.tan[1],v.tan[2],v.tan[3]);gl.bindVertexArray(E.emptyVao);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST);
  /* opaque lit meshes */
  gl.useProgram(E.pMain.p);var U=E.pMain.u;gl.uniformMatrix4fv(U.uVP,false,VP);gl.uniform3f(U.uEye,eye[0],eye[1],eye[2]);gl.uniform3fv(U.uL1,L.l1);gl.uniform3fv(U.uL2,L.l2);gl.uniform3fv(U.uFogC,E.fog.c);gl.uniform1f(U.uFog,E.fog.d);gl.uniform1f(U.uAlpha,1);
  gl.disable(gl.CULL_FACE);
  var pass=function(blend){for(var i=0;i<E.insts.length;i++){var I=E.insts[i];if(!I.vis||!I.n||!!I.blend!==blend)continue;
    if(I.dirty){gl.bindBuffer(gl.ARRAY_BUFFER,I.buf);gl.bufferSubData(gl.ARRAY_BUFFER,0,I.data,0,I.n*20);I.dirty=false}
    if(blend)gl.uniform1f(U.uAlpha,I.alpha);gl.bindVertexArray(I.vao);gl.drawElementsInstanced(gl.TRIANGLES,I.g.count,gl.UNSIGNED_INT,0,I.n)}};
  pass(false);
  /* textured quads: opaque first then blended, sorted back to front by order then distance */
  var T=E.pTex.u,qs=E.quads.filter(function(q){return q.vis&&q.tint[3]>.01}),ru={r:qrot(E.headQ&&E.mode!=='std'?E.headQ:[0,0,0,1],[1,0,0]),u:[0,1,0]};
  if(E.mode==='std'){ru={r:[v.cm[0],v.cm[1],v.cm[2]],u:[v.cm[4],v.cm[5],v.cm[6]]}}else{var hq=E.headQ;ru={r:qrot(hq,[1,0,0]),u:qrot(hq,[0,1,0])}}
  qs.forEach(function(q){var p=q.headLocked?E.headPos:q.pos;q._d=Math.hypot(p[0]-eye[0],p[1]-eye[1],p[2]-eye[2])});
  qs.sort(function(a,b){return(a.order||0)-(b.order||0)||b._d-a._d});
  gl.useProgram(E.pTex.p);gl.uniformMatrix4fv(T.uVP,false,VP);gl.uniform3f(T.uEye,eye[0],eye[1],eye[2]);gl.uniform3fv(T.uFogC,E.fog.c);gl.uniform1f(T.uFog,E.fog.d);gl.uniform1i(T.uT,0);gl.bindVertexArray(E.qvao);gl.activeTexture(gl.TEXTURE0);
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  var doBlendInst=false;
  qs.forEach(function(q){if(q.order>=3&&!doBlendInst){/* transparent lit meshes before UI */doBlendInst=true;gl.useProgram(E.pMain.p);gl.depthMask(false);pass(true);gl.depthMask(true);gl.useProgram(E.pTex.p);gl.bindVertexArray(E.qvao)}
    var M=E.quadModel(q,ru,eye);gl.uniformMatrix4fv(T.uM,false,M);gl.uniform2f(T.uRep,q.rep[0],q.rep[1]);gl.uniform4fv(T.uTint,q.tint);gl.uniform1f(T.uLit,q.lit);gl.uniform1f(T.uMode,q.mode||0);gl.uniform1f(T.uProg,q.prog||0);
    gl.bindTexture(gl.TEXTURE_2D,q.tex);if(q.depthTest===false)gl.disable(gl.DEPTH_TEST);else gl.enable(gl.DEPTH_TEST);gl.depthMask(!q.blend&&q.depthTest!==false);
    gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)});
  if(!doBlendInst){gl.useProgram(E.pMain.p);gl.depthMask(false);pass(true)}
  gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND)};

/* ---------- WebXR frame ---------- */
Engine.prototype._xrFrame=function(t,fr){var E=this,s=E.xrSession;if(!s||!E.mod)return;var gl=E.gl;var pose=fr.getViewerPose(E.xrRef);if(!pose)return;
  var o=pose.transform.orientation,qh=[o.x,o.y,o.z,o.w],fw=qrot(qh,[0,0,-1]);
  if(E.xrRecentre||E.xrYawInit==null){E.xrYawInit=1;E.xrYaw=-Math.atan2(-fw[0],-fw[2])+(E.rig.baseYaw||0);E.xrRecentre=false}
  var rig=mmul(mtr(E.rig.pos[0],E.rig.pos[1],E.rig.pos[2]),mry(E.xrYaw)),rigInv=minv(rig),hp=pose.transform.position;
  var hm=mmul(rig,mmul(mtr(hp.x,hp.y,hp.z),mq(qh))),wq=qmul(qax(0,1,0,E.xrYaw),qh),wpos=[hm[12],hm[13],hm[14]];
  var ray=null;s.inputSources.forEach(function(src){if(!src.targetRaySpace)return;var p=fr.getPose(src.targetRaySpace,E.xrRef);if(!p)return;var tq=p.transform.orientation,tp=p.transform.position,
    pm=mmul(rig,mmul(mtr(tp.x,tp.y,tp.z),mq([tq.x,tq.y,tq.z,tq.w])));var ro=[pm[12],pm[13],pm[14]],rd=vnorm([-pm[8],-pm[9],-pm[10]]);if(E.cast(ro,rd))ray={o:ro,d:rd}});
  E.frame({pos:wpos,q:wq,ray:ray});E._xrHit=E.gaze.hit;
  var layer=s.renderState.baseLayer;gl.bindFramebuffer(gl.FRAMEBUFFER,layer.framebuffer);gl.clearColor(.05,.06,.08,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  pose.views.forEach(function(view){var vp=layer.getViewport(view),vm=mmul(new Float32Array(view.transform.inverse.matrix),rigInv),pm=new Float32Array(view.projectionMatrix),ip=minv(vm);
    E._drawEye({vp:[vp.x,vp.y,vp.width,vp.height],view:vm,proj:pm,eye:[ip[12],ip[13],ip[14]],cm:ip,tan:[-1,1,-1,1]})})};

/* ---------- public API ---------- */
window.SBVR={Engine:Engine,Mesh:Mesh,Speech:Speech,detect:detect,PROFILES:PROFILES,modules:[],
  math:{mid:mid,mmul:mmul,mul:mmul,mtr:mtr,msc:msc,mrx:mrx,mry:mry,mrz:mrz,mq:mq,minv:minv,mseg:mseg,mdir:mdir,qmul:qmul,qax:qax,qrot:qrot,vsub:vsub,vadd:vadd,vmul:vmul,vdot:vdot,vcross:vcross,vlen:vlen,vnorm:vnorm,clamp:clamp,smooth:smooth,mxv:mxv,mpersp:mpersp},
  register:function(m){this.modules.push(m)}};
Speech.init();
})();

/* Physics for VR module 8: charged particle in B, E x B, cyclotron.
   Pure functions, SI units. Constants as used in the textbook (e = 1.60e-19 C, m_p = 1.67e-27 kg, m_e = 9.11e-31 kg). */
(function(root){
'use strict';
var E_=1.60e-19;
var SPECIES={
  p:{id:'p',m:1.67e-27,q:E_,en:'proton',ta:'புரோட்டான்',col:[1,.38,.2]},
  d:{id:'d',m:3.34e-27,q:E_,en:'deuteron',ta:'டியூட்ரான்',col:[1,.72,.2]},
  a:{id:'a',m:6.68e-27,q:2*E_,en:'alpha particle',ta:'ஆல்பா துகள்',col:[1,.9,.5]},
  e:{id:'e',m:9.11e-31,q:-E_,en:'electron',ta:'எலக்ட்ரான்',col:[.3,.85,1]}
};
/* textbook relations (eq. 3.57, 3.58-3.61, 3.62, 3.64) */
function radius(sp,vperp,B){return sp.m*vperp/(Math.abs(sp.q)*B)}
function period(sp,B){return 2*Math.PI*sp.m/(Math.abs(sp.q)*B)}
function freq(sp,B){return Math.abs(sp.q)*B/(2*Math.PI*sp.m)}
function pitch(sp,vpar,B){return vpar*period(sp,B)}
function ke(sp,v){return .5*sp.m*v*v}
function kemax(sp,B,R){return sp.q*sp.q*B*B*R*R/(2*sp.m)}
function speedFromV(sp,V){return Math.sqrt(2*Math.abs(sp.q)*V/sp.m)}
/* RK4 for a = (q/m)(E + v x B) with B along +y, E along +x function of (t,x,y,z) */
function accel(sp,B,Ex,vx,vy,vz){var k=sp.q/sp.m;/* v x B with B=(0,B,0): (-vz B, 0, vx B) */return[k*(Ex-vz*B),0,k*(vx*B)]}
function rk4(sp,B,Efun,S,h){/* S = {t,x:[3],v:[3]} */
  var q=sp.q/sp.m;
  function f(t,x,v){var ex=Efun?Efun(t,x):0;return{dx:v,dv:[q*(ex-v[2]*B),0,q*(v[0]*B)]}}
  function add(a,b,s){return[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s]}
  var k1=f(S.t,S.x,S.v),k2=f(S.t+h/2,add(S.x,k1.dx,h/2),add(S.v,k1.dv,h/2)),k3=f(S.t+h/2,add(S.x,k2.dx,h/2),add(S.v,k2.dv,h/2)),k4=f(S.t+h,add(S.x,k3.dx,h),add(S.v,k3.dv,h));
  for(var i=0;i<3;i++){S.x[i]+=h/6*(k1.dx[i]+2*k2.dx[i]+2*k3.dx[i]+k4.dx[i]);S.v[i]+=h/6*(k1.dv[i]+2*k2.dv[i]+2*k3.dv[i]+k4.dv[i])}
  S.t+=h;return S}
/* Cyclotron: dees radius R, gap g, dee voltage amplitude V0, oscillator frequency fo, start phase phi */
function cycNew(sp,B,V0,detunePct,o){o=o||{};var R=o.R||.41,g=o.g||.008,fc=freq(sp,B),fo=fc*(1+detunePct/100);
  var C={sp:sp,B:B,V0:V0,R:R,g:g,fc:fc,fo:fo,T:period(sp,B),phi:0,S:{t:0,x:[0,0,0],v:[0,0,0]},n:0,exited:false,exit:null,lastSign:0,trail:[],path:0};
  C.phi=bestPhase(C);return C}
function cycEx(C){return function(t,x){return(Math.abs(x[0])<C.g/2&&Math.abs(x[2])<C.R)?C.V0/C.g*Math.cos(2*Math.PI*C.fo*t+C.phi):0}}
function cycStep(C,h){if(C.exited)return;var S=C.S,px=S.x[0];rk4(C.sp,C.B,cycEx(C),S,h);
  if((px<0)!==(S.x[0]<0)&&(px!==0))C.n++;
  var r=Math.hypot(S.x[0],S.x[2]);
  if(r>=C.R){/* leaves through the deflector: straight tangent flight (no field beyond the dees: simplification) */
    var v=Math.hypot(S.v[0],S.v[2]);C.exited=true;C.exit={x:S.x.slice(),v:S.v.slice(),KE:ke(C.sp,v),speed:v,t:S.t}}}
function bestPhase(C){var best=-1,bp=0,h=C.T/240;
  for(var k=0;k<32;k++){var phi=-Math.PI+2*Math.PI*k/32,D={sp:C.sp,B:C.B,V0:C.V0,R:C.R,g:C.g,fo:C.fo,phi:phi},S={t:0,x:[0,0,0],v:[0,0,0]},E=cycEx(D);
    var end=C.T*8,maxr=0;while(S.t<end){rk4(C.sp,C.B,E,S,h);var r=Math.hypot(S.x[0],S.x[2]);if(r>maxr)maxr=r;if(r>=C.R)break}
    var K=ke(C.sp,Math.hypot(S.v[0],S.v[2]));if(K>best){best=K;bp=phi}}
  return bp}
/* helpers: unit formatting */
function fmt(v,u,d){d=d==null?3:d;if(v===0||!isFinite(v))return'0 '+u;var a=Math.abs(v),P=[[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p']];
  for(var i=0;i<P.length;i++){if(a>=P[i][0]*.9995){return String(+(v/P[i][0]).toPrecision(d))+' '+P[i][1]+u}}return v.toExponential(2)+' '+u}
var api={SPECIES:SPECIES,E:E_,radius:radius,period:period,freq:freq,pitch:pitch,ke:ke,kemax:kemax,speedFromV:speedFromV,rk4:rk4,cycNew:cycNew,cycStep:cycStep,cycEx:cycEx,bestPhase:bestPhase,fmt:fmt};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SBP8=api;
})(typeof window!=='undefined'?window:this);

/* VR module 8 (Unit 3, textbook pp. 170-176): charged particle in magnetic and electric fields, and the cyclotron. */
(function(){
var V=SBVR.math,P=SBP8,Mesh=SBVR.Mesh,PI=Math.PI;
var ZA=[-4.2,0,-1.2],CC=[-4.2,1.75,-1.2],ZB=[3.4,0,-1.2],PY=1.11;
function L(en,ta){return{en:en,ta:ta}}
function ser(t){/* largest 1-2-5 value not above t */var e=Math.floor(Math.log10(t)),m=t/Math.pow(10,e),c=m>=5?5:m>=2?2:1;return c*Math.pow(10,e)}
function serUp(t){var e=Math.floor(Math.log10(t)),m=t/Math.pow(10,e),c=m<=1?1:m<=2?2:m<=5?5:10;return c*Math.pow(10,e)}
function fmtLen(m){return P.fmt(m,'m',2)}
var M8={
 id:'m8',unit:3,pages:'pp. 170–176',
 title:L('Charged particle in magnetic and electric fields, and the cyclotron','காந்த, மின்புலங்களில் மின்துகள் மற்றும் சைக்ளோட்ரான்'),
 sections:'3.10.2 – 3.10.4',
 stations:[
  {id:'lab',name:L('Laboratory overview','ஆய்வக மேலோட்டம்'),pos:[0.4,1.45,3.7],look:[0.2,1.3,-1.2],orbit:{target:[-0.4,1.3,-1.2],dist:5.6,min:2.5,max:5.8,yaw:0,pitch:.16},params:[]},
  {id:'circ',name:L('Circular path in a magnetic field','காந்தப்புலத்தில் வட்டப்பாதை'),pos:[-4.2,1.5,1.8],look:CC,orbit:{target:CC,dist:3.6,min:1.8,max:5,yaw:.35,pitch:.22},params:['sp','B','v']},
  {id:'helix',name:L('Helical path','சுருள் பாதை'),pos:[-4.2,1.5,1.8],look:CC,orbit:{target:CC,dist:3.6,min:1.8,max:5,yaw:.5,pitch:.2},params:['sp','B','vperp','vpar']},
  {id:'exb',name:L('Crossed E and B: velocity selector','குறுக்கு E, B: திசைவேகத் தேர்வி'),pos:[-4.2,1.5,1.8],look:CC,orbit:{target:CC,dist:3.6,min:1.8,max:5,yaw:.55,pitch:.2},params:['sp','B','E','vsel']},
  {id:'cyc',name:L('Cyclotron: side view','சைக்ளோட்ரான்: பக்கக் காட்சி'),pos:[3.4,1.55,1.5],look:[3.4,1.1,-1.2],orbit:{target:[3.4,1.1,-1.2],dist:2.9,min:1.2,max:4.5,yaw:.25,pitch:.42},params:['csp','cB','cV','cdet','cspd']},
  {id:'cyctop',name:L('Cyclotron: view from above','சைக்ளோட்ரான்: மேலிருந்து காட்சி'),pos:[3.4,2.55,-1.0],look:[3.4,1.1,-1.2],orbit:{target:[3.4,1.1,-1.2],dist:2.4,min:1.0,max:3.5,yaw:.0,pitch:1.3},params:['csp','cB','cV','cdet','cspd']}
 ],
 params:[
  {id:'sp',kind:'choice',choices:['p','d','a','e'],def:'p',label:L('Particle','துகள்')},
  {id:'B',min:.005,max:.5,step:.005,def:.1,unit:'T',label:L('Magnetic field B','காந்தப்புலம் B'),fmt:function(v){return v.toFixed(3)+' T'}},
  {id:'v',min:1e5,max:3e7,step:1e5,def:1e6,unit:'m/s',label:L('Speed v (perpendicular to B)','வேகம் v (B க்கு செங்குத்து)'),fmt:function(v){return(v/1e6).toFixed(1)+' ×10⁶ m/s'}},
  {id:'vperp',min:1e4,max:1e6,step:1e4,def:2.0e5,unit:'m/s',label:L('Perpendicular speed v⊥','செங்குத்து வேகம் v⊥'),fmt:function(v){return(v/1e5).toFixed(2)+' ×10⁵ m/s'}},
  {id:'vpar',min:0,max:1e6,step:1e4,def:1.95e5,unit:'m/s',label:L('Parallel speed v∥ (along B)','இணை வேகம் v∥ (B வழி)'),fmt:function(v){return(v/1e5).toFixed(2)+' ×10⁵ m/s'}},
  {id:'E',min:1e5,max:1e7,step:1e5,def:6e6,unit:'N/C',label:L('Electric field E','மின்புலம் E'),fmt:function(v){return(v/1e6).toFixed(1)+' ×10⁶ N/C'}},
  {id:'vsel',min:1e6,max:1.2e7,step:1e5,def:8.39e6,unit:'m/s',label:L('Particle speed v','துகளின் வேகம் v'),fmt:function(v){return(v/1e6).toFixed(2)+' ×10⁶ m/s'}},
  {id:'csp',kind:'choice',choices:['p','d','a'],def:'p',label:L('Ion','அயனி')},
  {id:'cB',min:.5,max:1.5,step:.1,def:1,unit:'T',label:L('Magnetic field B','காந்தப்புலம் B'),fmt:function(v){return v.toFixed(1)+' T'}},
  {id:'cV',min:20e3,max:100e3,step:10e3,def:100e3,unit:'V',label:L('Dee voltage (peak)','டீ மின்னழுத்தம் (உச்சம்)'),fmt:function(v){return(v/1e3).toFixed(0)+' kV'}},
  {id:'cdet',min:-5,max:5,step:.1,def:0,unit:'%',label:L('Oscillator detuning from resonance','அதிர்வு நிலையிலிருந்து அலைவி விலகல்'),fmt:function(v){return(v>0?'+':'')+v.toFixed(1)+' %'}},
  {id:'cspd',min:.4,max:3,step:.2,def:1.2,unit:'s',label:L('Slow-motion: seconds per turn','மெதுவசைவு: ஒரு சுற்றுக்கு வினாடி'),fmt:function(v){return v.toFixed(1)+' s/turn'}}
 ],
 presets:{
  ex321:{sp:'p',B:.5,vperp:2.00e5,vpar:1.95e5},
  ex322:{sp:'e',B:.83,E:6.0e6,vsel:8.39e6}
 },
 legend:[
  {k:'real',t:L('REAL physics: all paths are computed from the Lorentz force F = q(E + v × B) with the textbook constants; radius, period, pitch and energy come out of the simulation, not from drawn circles.','உண்மை இயற்பியல்: எல்லாப் பாதைகளும் லாரன்ஸ் விசை F = q(E + v × B) யிலிருந்து பாடநூல் மாறிலிகளுடன் கணக்கிடப்படுகின்றன; ஆரம், காலம், ஏற்றம், ஆற்றல் ஆகியவை உருவகப்படுத்தலில் இருந்தே வருகின்றன.')},
  {k:'illus',t:L('ILLUSTRATIVE: the particle (glowing ball) is hugely enlarged; a proton is about 10⁻¹⁵ m across. Arrows show direction only, not length.','விளக்கத்திற்காக: துகள் (ஒளிரும் பந்து) மிகப் பெரிதாக்கப்பட்டுள்ளது; புரோட்டான் சுமார் 10⁻¹⁵ m அளவுடையது. அம்புகள் திசையை மட்டுமே காட்டுகின்றன.')},
  {k:'illus',t:L('SCALE: in the demonstration chamber the picture is magnified by the factor shown (1 m on screen = the real length shown). Time is slowed by the factor shown. The apparatus on the right is drawn at real size (dee radius 0.41 m).','அளவு: செயல்விளக்க அறையில் காட்டப்படும் காரணியால் படம் பெரிதாக்கப்பட்டுள்ளது (திரையில் 1 m = காட்டப்படும் உண்மை நீளம்). நேரம் காட்டப்படும் காரணியால் மெதுவாக்கப்பட்டுள்ளது. வலப்புறக் கருவி உண்மை அளவில் (டீ ஆரம் 0.41 m) வரையப்பட்டுள்ளது.')},
  {k:'illus',t:L('SIMPLIFIED: field is uniform and ends sharply; relativistic mass change is ignored (valid below about 0.1c, error under 1 %); in the cyclotron the beam leaves tangentially with no stray field.','எளிமைப்படுத்தல்: புலம் சீரானது, திடீரென முடிகிறது; சார்பியல் நிறை மாற்றம் புறக்கணிக்கப்படுகிறது (0.1c க்குள் செல்லும், பிழை 1 % க்குள்); சைக்ளோட்ரானில் கற்றை புறப்புலம் இன்றித் தொடுகோட்டில் வெளியேறுகிறது.')}
 ],
 hotspots:[
  {id:'h_pole',st:['lab','cyc','cyctop'],pos:[ZB[0],0.99,ZB[2]+.5],name:L('Electromagnet pole','மின்காந்தத் துருவம்'),text:L('Electromagnet pole piece. Together with its twin above it makes the uniform magnetic field that points straight up through the dees, normal to their plane (textbook p.175).','மின்காந்தத் துருவ முனை. மேலேயுள்ள இணைத் துருவத்துடன் சேர்ந்து, டீகளின் தளத்திற்கு செங்குத்தாக நேராக மேல்நோக்கிச் செல்லும் சீரான காந்தப்புலத்தை உருவாக்குகிறது (பாடநூல் ப.175).')},
  {id:'h_dee',st:['lab','cyc','cyctop'],pos:[ZB[0]+.33,PY+.07,ZB[2]+.25],name:L('Dee','டீ'),text:L('A dee: a hollow D-shaped metal box. Inside it there is no electric field, so the ion simply moves in a semicircle. The top lid is hidden here so you can see inside.','டீ: உள்ளீடற்ற D வடிவ உலோகப் பெட்டி. உள்ளே மின்புலம் இல்லை; எனவே அயனி அரைவட்டத்தில் மட்டுமே இயங்குகிறது. உள்ளே பார்க்கும்படி மேல் மூடி மறைக்கப்பட்டுள்ளது.')},
  {id:'h_gap',st:['lab','cyc','cyctop'],pos:[ZB[0],PY+.1,ZB[2]-.2],name:L('Gap between the dees','டீகளுக்கிடையே இடைவெளி'),text:L('The narrow gap. The electric field exists only here, and it reverses every half turn so the ion is pushed forward each time it crosses (textbook p.175).','குறுகிய இடைவெளி. மின்புலம் இங்கு மட்டுமே உள்ளது; ஒவ்வொரு அரைச்சுற்றிலும் திசை மாறி, அயனி கடக்கும் ஒவ்வொரு முறையும் முன்னோக்கித் தள்ளுகிறது (பாடநூல் ப.175).')},
  {id:'h_src',st:['lab','cyc','cyctop'],pos:[ZB[0],PY+.12,ZB[2]],name:L('Ion source S','அயனி மூலம் S'),text:L('Source S at the centre. It releases the ions, which begin almost at rest.','மையத்தில் மூலம் S. அயனிகளை விடுவிக்கிறது; அவை ஏறக்குறைய ஓய்விலிருந்து தொடங்குகின்றன.')},
  {id:'h_rf',st:['lab','cyc'],pos:[ZB[0]+1.55,1.55,ZB[2]],name:L('High-frequency oscillator','உயர் அதிர்வெண் அலைவி'),text:L('The oscillator connected to the dees. For resonance its frequency must equal the ion’s circulation frequency f = qB / 2πm (equation 3.60 and p.175).','டீகளுடன் இணைந்த அலைவி. அதிர்வு நிகழ, அதன் அதிர்வெண் அயனியின் சுழற்சி அதிர்வெண் f = qB / 2πm க்குச் சமமாக இருக்க வேண்டும் (சமன்பாடு 3.60, ப.175).')},
  {id:'h_tank',st:['lab','cyc'],pos:[ZB[0]-.6,1.15,ZB[2]+.35],name:L('Vacuum chamber','வெற்றிடக் கலன்'),text:L('The dees sit in an evacuated chamber, so ions do not collide with air molecules (textbook p.175). The pump is at the left.','டீகள் வெற்றிடக் கலனுள் உள்ளன; எனவே அயனிகள் காற்று மூலக்கூறுகளுடன் மோதுவதில்லை (பாடநூல் ப.175). பம்ப் இடப்புறம் உள்ளது.')},
  {id:'h_tgt',st:['cyc','cyctop'],pos:[ZB[0]+.57,PY+.05,ZB[2]-.3],name:L('Deflector and target T','விலக்கித் தகடு மற்றும் இலக்கு T'),text:L('Near the edge a deflector plate takes the beam out to the target T (textbook p.175). Here the beam leaves along the tangent and strikes the target ring.','விளிம்பருகே விலக்கித் தகடு கற்றையை இலக்கு T க்கு வெளியே எடுக்கிறது (பாடநூல் ப.175). இங்கு கற்றை தொடுகோட்டில் வெளியேறி இலக்கு வளையத்தைத் தாக்குகிறது.')},
  {id:'h_B',st:['circ','helix','exb'],pos:[CC[0]+.65,CC[1]+.55,CC[2]+.65],name:L('Magnetic field B','காந்தப்புலம் B'),text:L('The blue arrows are the uniform magnetic field, pointing up. The magnetic force is always perpendicular to the velocity, so it changes the direction of motion but never the speed.','நீல அம்புகள் மேல்நோக்கிய சீரான காந்தப்புலம். காந்த விசை எப்போதும் வேகத்திற்குச் செங்குத்து; எனவே இயக்கத் திசையை மாற்றும், வேகத்தை மாற்றாது.')},
  {id:'h_part',st:['circ','helix','exb'],pos:null,name:L('The particle','துகள்'),text:L('The glowing ball is the particle (enlarged). Green arrow: velocity. Red arrow: force on it. See how the force always points to the centre of the circle.','ஒளிரும் பந்து துகள் (பெரிதாக்கப்பட்டது). பச்சை அம்பு: திசைவேகம். சிவப்பு அம்பு: அதன் மீதான விசை. விசை எப்போதும் வட்ட மையத்தை நோக்கியே இருப்பதைக் காணுங்கள்.')},
  {id:'h_E',st:['exb'],pos:[CC[0]-.7,CC[1]+.5,CC[2]],name:L('Electric field E','மின்புலம் E'),text:L('The green arrows are the electric field. The electric force on the charge is along E (for a positive charge) or opposite to E (for an electron); the magnetic force must oppose it for the path to stay straight.','பச்சை அம்புகள் மின்புலம். மின்விசை மின்னூட்டத்தின் மீது E வழியே (நேர் மின்னூட்டம்) அல்லது E க்கு எதிராக (எலக்ட்ரான்) செயல்படும்; பாதை நேராக இருக்க காந்த விசை அதை எதிர்க்க வேண்டும்.')}
 ],
 objectives:[
  L('Explain why the magnetic force does no work and only changes the direction of a moving charge.','காந்த விசை ஏன் வேலை செய்வதில்லை என்றும் இயங்கும் மின்னூட்டத்தின் திசையை மட்டுமே மாற்றுகிறது என்றும் விளக்குதல்.'),
  L('Use r = mv/qB, T = 2πm/qB and f = qB/2πm, and see that T does not depend on speed.','r = mv/qB, T = 2πm/qB, f = qB/2πm ஐப் பயன்படுத்துதல்; T வேகத்தைச் சார்ந்ததல்ல என்பதைக் காணுதல்.'),
  L('Describe the helical path when v has a component along B, and calculate its pitch.','v க்கு B வழிக் கூறு இருக்கும்போது சுருள் பாதையை விவரித்து அதன் ஏற்றத்தைக் கணக்கிடுதல்.'),
  L('Show that only particles with v = E/B pass undeflected through crossed fields.','குறுக்குப் புலங்களில் v = E/B உள்ள துகள்கள் மட்டுமே விலகாமல் செல்லும் என்பதைக் காட்டுதல்.'),
  L('Explain the working, the resonance condition and the limitations of the cyclotron, and use KE = q²B²r²/2m.','சைக்ளோட்ரானின் செயல்பாடு, அதிர்வு நிபந்தனை, வரம்புகளை விளக்கி KE = q²B²r²/2m ஐப் பயன்படுத்துதல்.')
 ],
 quiz:[
  {q:L('A proton and an electron enter the same uniform magnetic field with the same speed, perpendicular to it. Which statement is correct?','ஒரு புரோட்டானும் எலக்ட்ரானும் ஒரே வேகத்தில், ஒரே சீரான காந்தப்புலத்திற்குச் செங்குத்தாக நுழைகின்றன. எது சரி?'),o:[L('Both move on circles; the proton’s circle is larger and they turn in opposite senses','இரண்டும் வட்டத்தில் இயங்கும்; புரோட்டான் வட்டம் பெரியது; எதிர்த் திசைகளில் திரும்பும்'),L('Both move on circles of the same radius','இரண்டும் சம ஆரமுள்ள வட்டங்களில் இயங்கும்'),L('The electron’s circle is larger','எலக்ட்ரான் வட்டம் பெரியது'),L('Both move in straight lines','இரண்டும் நேர்கோட்டில் இயங்கும்')],a:0,why:L('r = mv/qB, so the larger mass gives the larger radius; opposite charges turn in opposite senses.','r = mv/qB; நிறை அதிகம் எனில் ஆரம் அதிகம்; எதிர் மின்னூட்டங்கள் எதிர்த் திசையில் திரும்பும்.')},
  {q:L('The speed of a proton in a cyclotron is doubled. The time for one circle in the dee becomes:','சைக்ளோட்ரானில் புரோட்டானின் வேகம் இருமடங்கானால், டீயில் ஒரு சுற்றுக்கான காலம்:'),o:[L('unchanged','மாறாது'),L('doubled','இருமடங்கு'),L('halved','பாதி'),L('four times','நான்கு மடங்கு')],a:0,why:L('T = 2πm/qB does not contain v. The radius doubles instead.','T = 2πm/qB இல் v இல்லை; அதற்குப் பதிலாக ஆரம் இருமடங்காகும்.')},
  {q:L('For a proton in B = 1 T, the frequency of the cyclotron oscillator should be about:','B = 1 T இல் புரோட்டானுக்கான சைக்ளோட்ரான் அலைவியின் அதிர்வெண் ஏறத்தாழ:'),o:[L('15 MHz','15 MHz'),L('15 kHz','15 kHz'),L('1.5 GHz','1.5 GHz'),L('150 Hz','150 Hz')],a:0,why:L('f = qB/2πm = (1.6×10⁻¹⁹ × 1)/(2π × 1.67×10⁻²⁷) ≈ 1.5×10⁷ Hz (textbook Example 3.23).','f = qB/2πm ≈ 1.5×10⁷ Hz (பாடநூல் எடுத்துக்காட்டு 3.23).')},
  {q:L('Electric field 6.0×10⁶ N/C and magnetic field 0.83 T are perpendicular. Which speed passes undeflected?','மின்புலம் 6.0×10⁶ N/C, காந்தப்புலம் 0.83 T செங்குத்தானவை. எந்த வேகம் விலகாமல் செல்லும்?'),o:[L('7.2×10⁶ m/s','7.2×10⁶ m/s'),L('5.0×10⁶ m/s','5.0×10⁶ m/s'),L('8.4×10⁶ m/s','8.4×10⁶ m/s'),L('Depends on the charge','மின்னூட்டத்தைப் பொறுத்தது')],a:0,why:L('v = E/B = 6.0×10⁶/0.83 = 7.23×10⁶ m/s, independent of mass and charge (Example 3.22).','v = E/B = 7.23×10⁶ m/s; நிறை, மின்னூட்டத்தைச் சாராதது (எடுத்துக்காட்டு 3.22).')},
  {q:L('Why can an ordinary cyclotron not accelerate electrons to high energy?','சாதாரண சைக்ளோட்ரானால் எலக்ட்ரான்களை உயர் ஆற்றலுக்கு ஏன் முடுக்க இயலாது?'),o:[L('Electrons quickly reach speeds where their mass changes, so they fall out of resonance','எலக்ட்ரான்கள் விரைவில் நிறை மாறும் வேகங்களை அடைந்து அதிர்வு நிலையை இழக்கின்றன'),L('Electrons have no charge','எலக்ட்ரான்களுக்கு மின்னூட்டம் இல்லை'),L('Electrons are heavier than protons','எலக்ட்ரான்கள் புரோட்டானை விடக் கனமானவை'),L('The magnetic force does not act on electrons','காந்த விசை எலக்ட்ரான்கள் மீது செயல்படாது')],a:0,why:L('The textbook lists this as a limitation (p.175): the electron’s small mass makes it relativistic at modest energies.','பாடநூல் இதை வரம்பாகக் குறிப்பிடுகிறது (ப.175): எலக்ட்ரானின் சிறிய நிறையால் சிறிய ஆற்றலிலேயே சார்பியல் விளைவு தோன்றுகிறது.')},
  {q:L('A particle moves with velocity components 2.0×10⁵ m/s perpendicular and 1.95×10⁵ m/s parallel to B = 0.5 T (a proton). The pitch of its helix is about:','ஒரு புரோட்டான் B = 0.5 T க்குச் செங்குத்தாக 2.0×10⁵ m/s, இணையாக 1.95×10⁵ m/s கூறுகளுடன் இயங்குகிறது. அதன் சுருளின் ஏற்றம் ஏறத்தாழ:'),o:[L('25.5 mm','25.5 mm'),L('4.2 mm','4.2 mm'),L('2.6 mm','2.6 mm'),L('255 mm','255 mm')],a:0,why:L('Pitch = v∥ T = 1.95×10⁵ × 1.31×10⁻⁷ = 25.5 mm (Example 3.21).','ஏற்றம் = v∥ T = 25.5 mm (எடுத்துக்காட்டு 3.21).')}
 ]
};
/* ---------------- tour ---------------- */
M8.tour=[
 {st:'lab',tag:'mix',dur:9,set:null,reset:true,
  t:L('Welcome to the laboratory. On your left is a demonstration chamber where we can watch a single charged particle. On your right is a cyclotron drawn at its real size. Look around. Glowing dots are hotspots; look at one to read about it.','ஆய்வகத்திற்கு வரவேற்கிறோம். இடப்புறம் ஒரு மின்துகளை நாம் கவனிக்கக்கூடிய செயல்விளக்க அறை உள்ளது. வலப்புறம் உண்மை அளவில் வரையப்பட்ட சைக்ளோட்ரான் உள்ளது. சுற்றிப் பாருங்கள். ஒளிரும் புள்ளிகள் தொடு இடங்கள்; ஒன்றைப் பார்த்தால் அதைப் பற்றிப் படிக்கலாம்.')},
 {st:'circ',tag:'real',dur:13,set:{sp:'p',B:.1,v:1e6},reset:true,
  t:L('A proton moves at one million metres per second into a magnetic field of 0.1 tesla pointing up. The magnetic force F = q v × B is always at right angles to the velocity, so the proton turns in a circle at constant speed. The magnetic force does no work.','ஒரு புரோட்டான் வினாடிக்கு பத்து இலட்சம் மீட்டர் வேகத்தில், மேல்நோக்கிய 0.1 டெஸ்லா காந்தப்புலத்தில் நுழைகிறது. காந்த விசை F = q v × B எப்போதும் திசைவேகத்திற்குச் செங்குத்து; எனவே புரோட்டான் மாறா வேகத்தில் வட்டத்தில் திரும்புகிறது. காந்த விசை வேலை செய்வதில்லை.')},
 {st:'circ',tag:'real',dur:16,set:{sp:'p',B:.1,v:2e6},reset:true,
  t:L('Now the speed is doubled. The radius r = m v / q B doubles, but the time for one circle, T = 2π m / q B, stays the same. Check the readout: the period has not changed. This is why the cyclotron works.','இப்போது வேகம் இருமடங்காகிறது. ஆரம் r = m v / q B இருமடங்காகிறது; ஆனால் ஒரு சுற்றுக்கான காலம் T = 2π m / q B மாறாமல் இருக்கிறது. அளவீட்டைப் பாருங்கள்: காலம் மாறவில்லை. இதனால்தான் சைக்ளோட்ரான் வேலை செய்கிறது.')},
 {st:'circ',tag:'real',dur:14,set:{sp:'e',B:.005,v:1e7},reset:true,
  t:L('Replace the proton with an electron. It turns the opposite way because its charge is negative, and for the same speed and field the circle is far smaller because the electron is about 1800 times lighter.','புரோட்டானுக்குப் பதிலாக எலக்ட்ரானை வையுங்கள். அதன் மின்னூட்டம் எதிர்மம் என்பதால் எதிர்த்திசையில் திரும்புகிறது; அதே வேகம், புலத்திற்கு எலக்ட்ரான் சுமார் 1800 மடங்கு இலேசானது என்பதால் வட்டம் மிகச் சிறியது.')},
 {st:'helix',tag:'real',dur:16,set:'ex321',reset:true,
  t:L('When the velocity has a part along the field as well, the particle moves in a helix. This is the textbook example 3.21: a proton in 0.5 tesla with 2.00 and 1.95 times ten to the five metres per second. The radius is 4.18 millimetres and the pitch is 25.5 millimetres; read them in the panel.','திசைவேகத்திற்கு புலத்தின் வழியே ஒரு கூறும் இருந்தால் துகள் சுருள் பாதையில் இயங்கும். இது பாடநூல் எடுத்துக்காட்டு 3.21: 0.5 டெஸ்லாவில் புரோட்டான், கூறுகள் 2.00 மற்றும் 1.95 × 10⁵ மீ/வி. ஆரம் 4.18 மில்லிமீட்டர், ஏற்றம் 25.5 மில்லிமீட்டர்; அளவீட்டுப் பலகையில் காணலாம்.')},
 {st:'exb',tag:'real',dur:16,set:'ex322',reset:true,
  t:L('Now add an electric field at right angles to the magnetic field. This is the velocity selector of textbook example 3.22, with E equal to 6 million newtons per coulomb and B equal to 0.83 tesla. An electron accelerated through 200 volts moves faster than E over B, so the magnetic force wins and it bends.','இப்போது காந்தப்புலத்திற்குச் செங்குத்தாக மின்புலத்தைச் சேர்ப்போம். இது பாடநூல் எடுத்துக்காட்டு 3.22 இன் திசைவேகத் தேர்வி; E = 60 இலட்சம் நியூட்டன்/கூலூம், B = 0.83 டெஸ்லா. 200 வோல்ட்டில் முடுக்கப்பட்ட எலக்ட்ரான் E/B ஐ விட வேகமாக இயங்குவதால் காந்த விசை வென்று அது வளைகிறது.')},
 {st:'exb',tag:'real',dur:14,set:{vsel:7.23e6},reset:true,
  t:L('Reduce the speed to E over B, which is 7.23 million metres per second. The two forces cancel and the electron goes straight. Only this speed passes, whatever the charge or mass. That is the condition v equals E over B, equation 3.62.','வேகத்தை E/B ஆகக், அதாவது 72.3 இலட்சம் மீ/வி ஆகக் குறையுங்கள். இரு விசைகளும் சமமாகி எலக்ட்ரான் நேராகச் செல்கிறது. மின்னூட்டம், நிறை எதுவானாலும் இந்த வேகம் மட்டுமே செல்லும். இதுவே v = E/B நிபந்தனை, சமன்பாடு 3.62.')},
 {st:'lab',tag:'mix',dur:8,set:null,reset:true,
  t:L('Now the cyclotron. Two D-shaped hollow metal dees sit in a vacuum between the poles of an electromagnet. The magnetic field is vertical. An oscillating voltage is applied across the narrow gap. Look at the hotspots to meet each part.','இப்போது சைக்ளோட்ரான். மின்காந்தத்தின் துருவங்களுக்கிடையே வெற்றிடத்தில் இரு D வடிவ உள்ளீடற்ற உலோக டீகள் உள்ளன. காந்தப்புலம் செங்குத்தானது. குறுகிய இடைவெளியின் குறுக்கே அலையும் மின்னழுத்தம் தரப்படுகிறது. ஒவ்வொரு பகுதியையும் அறிய தொடு இடங்களைப் பாருங்கள்.')},
 {st:'cyc',tag:'real',dur:30,set:{csp:'p',cB:1,cV:100e3,cdet:0,cspd:1.2},reset:true,
  t:L('Protons start at the centre. In the gap the electric field pushes them. Inside a dee they follow a semicircle. By the time they return to the gap, the oscillator has reversed the field, so they are pushed again. Every crossing adds energy, the speed rises, and the radius grows, so the path is a spiral. The oscillator frequency matches f equals q B over 2 pi m, which is 15.2 megahertz here.','புரோட்டான்கள் மையத்தில் தொடங்குகின்றன. இடைவெளியில் மின்புலம் அவற்றைத் தள்ளுகிறது. டீக்குள் அவை அரைவட்டத்தில் செல்கின்றன. இடைவெளிக்குத் திரும்பும்போது அலைவி புலத்தை மாற்றியிருக்கும்; எனவே மீண்டும் தள்ளப்படுகின்றன. ஒவ்வொரு கடப்பிலும் ஆற்றல் கூடுகிறது, வேகம் உயர்கிறது, ஆரம் வளர்கிறது; எனவே பாதை சுருளாகிறது. அலைவியின் அதிர்வெண் f = q B / 2π m க்குச் சமம்; இங்கு அது 15.2 மெகாஹெர்ட்ஸ்.')},
 {st:'cyctop',tag:'real',dur:30,set:{csp:'p',cB:1,cV:100e3,cdet:0,cspd:.8},reset:true,
  t:L('From above you can see the spiral clearly. The kinetic energy is q squared B squared r squared over 2 m, equation 3.64. At the edge the beam leaves along a tangent and hits the target. Read the final energy in the panel and compare it with the limit set by the dee radius.','மேலிருந்து சுருளைத் தெளிவாகக் காணலாம். இயக்க ஆற்றல் q² B² r² / 2m, சமன்பாடு 3.64. விளிம்பில் கற்றை தொடுகோட்டில் வெளியேறி இலக்கைத் தாக்குகிறது. இறுதி ஆற்றலை அளவீட்டுப் பலகையில் படித்து, டீ ஆரம் தரும் உச்ச வரம்புடன் ஒப்பிடுங்கள்.')},
 {st:'cyctop',tag:'real',dur:40,set:{csp:'p',cB:1,cV:100e3,cdet:2,cspd:.5},reset:true,
  t:L('Now detune the oscillator by two percent. The ions arrive at the gap a little late each turn, and soon the field pushes them backwards. The energy rises and then falls, and the beam never reaches the edge. Resonance is essential.','இப்போது அலைவியை இரண்டு சதவீதம் விலகச் செய்வோம். அயனிகள் ஒவ்வொரு சுற்றிலும் சற்றுத் தாமதமாக இடைவெளியை அடைகின்றன; விரைவில் புலம் அவற்றைப் பின்னோக்கித் தள்ளுகிறது. ஆற்றல் உயர்ந்து பின் குறைகிறது; கற்றை விளிம்பை அடைவதே இல்லை. அதிர்வு நிலை அவசியம்.')},
 {st:'cyc',tag:'real',dur:30,set:{csp:'d',cB:1,cV:100e3,cdet:0,cspd:1.2},reset:true,
  t:L('Choose the deuteron, which has the same charge as a proton but twice the mass. The required frequency is halved to 7.6 megahertz and the final energy is half as large for the same dee radius. Neutral particles cannot be accelerated, and electrons are unsuitable because their mass changes at high speed. These are the limitations on page 175.','டியூட்ரானைத் தேர்ந்தெடுங்கள்; அதற்குப் புரோட்டான் மின்னூட்டமே, நிறை இருமடங்கு. தேவையான அதிர்வெண் பாதியாகி 7.6 மெகாஹெர்ட்ஸ் ஆகிறது; அதே டீ ஆரத்திற்கு இறுதி ஆற்றலும் பாதி. நடுநிலைத் துகள்களை முடுக்க இயலாது; எலக்ட்ரான்கள் அதிக வேகத்தில் நிறை மாறுவதால் ஏற்றவை அல்ல. இவை பக்கம் 175 இல் உள்ள வரம்புகள்.')},
 {st:'lab',tag:'mix',dur:7,set:null,reset:false,
  t:L('That is the end of the guided tour. Use the menu below you to explore freely, change the parameters, or take the quiz. Remove the headset and rest your eyes for a few minutes.','வழிகாட்டிப் பயணம் முடிந்தது. கீழேயுள்ள பட்டியலைக் கொண்டு சுதந்திரமாக ஆராயலாம், அளவுருக்களை மாற்றலாம் அல்லது வினாடி வினாவை எடுக்கலாம். கண்ணாடியை அகற்றி சில நிமிடங்கள் கண்களுக்கு ஓய்வு கொடுங்கள்.')}
];
/* ---------------- scene ---------------- */
M8.init=function(E,o){
  var self=M8,S=self.S={station:0,vals:{},cyc:null,demo:null,t:0,speedMul:1,quality:E.quality};self.E=E;
  self.params.forEach(function(p){S.vals[p.id]=p.def});
  var geo={sph:E.geom(function(){var m=new Mesh();m.sphere(V.mid(),[1,1,1],[0,30,1],12);return m}()),
    sphHi:E.geom(function(){var m=new Mesh();m.sphere(V.mid(),[1,1,1],[0,30,1],18);return m}()),
    cyl:E.geom(function(){var m=new Mesh();m.cyl(V.mid(),[1,1,1],[0,30,0],10,1,true);return m}()),
    tube:E.geom(function(){var m=new Mesh();m.cyl(V.mid(),[1,1,1],[0,30,1],5,1,false);return m}()),
    cone:E.geom(function(){var m=new Mesh();m.cyl(V.mid(),[1,1,1],[0,30,0],10,0,true);return m}())};
  self.geo=geo;E.fog.d=.028;
  buildRoom(E,self);buildDemo(E,self,geo);buildCyclotron(E,self,geo);
  /* hotspots */
  self.hot=[];self.hotInst=E.inst(geo.sph,24);self.hotInst.blend=true;self.hotInst.alpha=.9;
  self.hotLabels={};
  self.hotspots.forEach(function(h,i){var o2={id:'hot:'+h.id,pos:h.pos?h.pos.slice():CC.slice(),r:.16,vis:false,def:h};E.hot.push(o2);h._o=o2;
    var lab=E.label(h.name.en,{w:.55,px:34,W:520,bg:'rgba(10,20,34,.82)',pad:14,r:14,order:6});lab.vis=false;lab._en=h.name.en;h._lab=lab});
  self.setStationVis();
  self.recomputeDemo();
};
function mat(m,s,e){return[m,s,e||0]}
function buildRoom(E,self){
  /* floor / walls textures */
  function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
  var f=cv(256,256),x=f.getContext('2d');x.fillStyle='#8d949a';x.fillRect(0,0,256,256);x.fillStyle='#7d858c';x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);
  for(var i=0;i<900;i++){x.fillStyle='rgba(255,255,255,'+Math.random()*.05+')';x.fillRect(Math.random()*256,Math.random()*256,2,2)}x.strokeStyle='#3d4247';x.lineWidth=3;x.strokeRect(0,0,256,256);x.beginPath();x.moveTo(128,0);x.lineTo(128,256);x.moveTo(0,128);x.lineTo(256,128);x.stroke();
  E.addQuad({tex:E.texFromCanvas(f,true),flat:true,pos:[-0.5,0,0],w:14,h:10,rep:[14/1.0,10/1.0],yaw:0,order:0,lit:1});
  var w=cv(512,512),y=w.getContext('2d');y.fillStyle='#c9cfc9';y.fillRect(0,0,512,512);y.fillStyle='#6f8a86';y.fillRect(0,256,512,256);y.fillStyle='#d8dcd6';y.fillRect(0,250,512,8);
  for(i=0;i<2500;i++){y.fillStyle='rgba(0,0,0,'+Math.random()*.04+')';y.fillRect(Math.random()*512,Math.random()*512,2,2)}
  var wt=E.texFromCanvas(w,true);
  E.addQuad({tex:wt,pos:[-0.5,1.8,-5],w:14,h:3.6,rep:[5,1.2],order:0,lit:1});
  E.addQuad({tex:wt,pos:[-7.5,1.8,0],w:10,h:3.6,rep:[3.5,1.2],yaw:PI/2,order:0,lit:1});
  E.addQuad({tex:wt,pos:[6.5,1.8,0],w:10,h:3.6,rep:[3.5,1.2],yaw:-PI/2,order:0,lit:1});
  E.addQuad({tex:wt,pos:[-0.5,1.8,5],w:14,h:3.6,rep:[5,1.2],yaw:PI,order:0,lit:1});
  /* blackboard with chalk notes */
  var b=cv(1024,512),z=b.getContext('2d');z.fillStyle='#233b34';z.fillRect(0,0,1024,512);z.strokeStyle='#8b6b43';z.lineWidth=16;z.strokeRect(8,8,1008,496);
  z.fillStyle='rgba(255,255,255,.9)';z.font='600 46px "Segoe UI",sans-serif';var L1=['F = q (E + v × B)','r = m v / q B          T = 2π m / q B','f = q B / 2π m          v = E / B','KE = q² B² r² / 2m'];
  L1.forEach(function(s,i){z.fillText(s,60,100+i*95)});z.font='500 30px "Segoe UI",sans-serif';z.fillStyle='rgba(255,230,150,.9)';z.fillText('Class 12 Physics · Unit 3 · pp. 170–176',60,470);
  E.addQuad({tex:E.texFromCanvas(b),pos:[-0.5,1.75,-4.97],w:4.4,h:2.2,order:1,lit:1});
  /* ceiling, light panels, door frame */
  var m=new Mesh();/* open-top room: no ceiling so the eagle-eye view is unobstructed */
  /* bench for demo pedestal and for cyclotron */
  var wood=[.62,.45,.3],steel=[.62,.64,.68];
  m.box(V.mul(V.mtr(ZB[0],.77,ZB[2]),V.msc(2.2,.06,1.7)),wood,mat(0,20));
  [[-1,-.75],[1,-.75],[-1,.75],[1,.75]].forEach(function(l){m.box(V.mul(V.mtr(ZB[0]+l[0]*1.0,.37,ZB[2]+l[1]),V.msc(.07,.74,.07)),steel,mat(.8,60))});
  m.cyl(V.mul(V.mtr(ZA[0],.45,ZA[2]),V.msc(.5,.9,.5)),[.5,.52,.56],mat(.6,40),24,.92,true);
  m.cyl(V.mul(V.mtr(ZA[0],.93,ZA[2]),V.msc(.78,.06,.78)),[.7,.72,.76],mat(.85,70),32,1,true);
  /* cube frame */
  var h=.8,cr=[.8,.86,.95];var C=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
  [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(function(e){var a=V.vadd(CC,V.vmul(C[e[0]],h)),c=V.vadd(CC,V.vmul(C[e[1]],h));m.cyl(V.mseg(a,c,.012),cr,mat(.9,80,.25),6,1,false)});
  /* floor lines under cube */
  m.cyl(V.mul(V.mtr(CC[0],.965,CC[2]),V.msc(.8,.006,.8)),[.1,.25,.4],mat(0,10,.3),32,1,true);
  self.room=E.staticMesh(m);
}
function buildDemo(E,self,geo){
  var D=self.demo={};
  D.part=E.inst(geo.sphHi,1);D.halo=E.inst(geo.sph,1);D.halo.blend=true;D.halo.alpha=.28;
  D.trail=E.inst(geo.tube,360);
  D.bArrows=arrowSet(E,self,64);D.vArrow=arrowSet(E,self,1);D.fArrow=arrowSet(E,self,1);D.eArrows=arrowSet(E,self,18);
  D.stBar=null;
  /* plates for E field (not to scale) */
  var m=new Mesh();m.box(V.mul(V.mtr(CC[0],CC[1]+.8,CC[2]),V.msc(1.5,.03,1.5)),[.8,.2,.2],mat(.7,60,.25));m.box(V.mul(V.mtr(CC[0],CC[1]-.8,CC[2]),V.msc(1.5,.03,1.5)),[.2,.3,.8],mat(.7,60,.25));
  /* plates are drawn vertical for the E field along x: left (+) and right (-) */
  var m2=new Mesh();m2.box(V.mul(V.mtr(CC[0]-.8,CC[1],CC[2]),V.msc(.03,1.5,1.5)),[.85,.25,.25],mat(.7,60,.3));m2.box(V.mul(V.mtr(CC[0]+.8,CC[1],CC[2]),V.msc(.03,1.5,1.5)),[.25,.35,.85],mat(.7,60,.3));
  D.plates=E.staticMesh(m2);D.plates.vis=false;
  D.scaleLab=E.label('',{w:1.5,px:34,W:900,bg:'rgba(10,20,34,.85)',pad:14,r:14,order:6,billboard:true});D.scaleLab.pos=[CC[0],CC[1]+1.2,CC[2]];
  D.pLabels=[E.label('+  +  +  +',{w:.5,px:44,W:400,bg:null,color:'#ff8a80',order:6}),E.label('−  −  −  −',{w:.5,px:44,W:400,bg:null,color:'#8ab4ff',order:6})];
  D.pLabels[0].pos=[CC[0]-.8,CC[1]+.88,CC[2]];D.pLabels[1].pos=[CC[0]+.8,CC[1]+.88,CC[2]];D.pLabels[0].vis=D.pLabels[1].vis=false;
  D.tick=0;D.ring=[];D.rn=0;D.Z=1;D.F=1;D.hold=0;
  D.cf=E.label('B ↑',{w:.28,px:56,W:200,bg:null,color:'#8fc7ff',order:6});D.cf.pos=[CC[0]+.7,CC[1]+.82,CC[2]+.7];
}
/* arrow set: shaft+head instanced */
function arrowSet(E,self,max){var A={max:max,n:0,shaft:E.inst(self.geo.cyl,max),head:E.inst(self.geo.cone,max),col:[1,1,1,1]};A.shaft.vis=A.head.vis=false;return A}
function arrowPut(A,k,a,b,r,col){var d=V.vsub(b,a),L=V.vlen(d);if(L<1e-6){A.shaft.put(k,V.msc(0,0,0),[0,0,0,0]);A.head.put(k,V.msc(0,0,0),[0,0,0,0]);return}
  var hl=Math.min(L*.4,r*5),hb=V.vadd(a,V.vmul(V.vnorm(d),L-hl));A.shaft.put(k,V.mseg(a,hb,r),col);A.head.put(k,V.mseg(hb,b,r*2.4),col)}
function arrowEnd(A,n,vis){A.n=n;A.shaft.n=A.head.n=n;A.shaft.dirty=A.head.dirty=true;A.shaft.vis=A.head.vis=vis}
function buildCyclotron(E,self,geo){
  var m=new Mesh(),cu=[.78,.46,.28],iron=[.28,.3,.34],brass=[.8,.65,.3],white=[.9,.9,.88],R=.41,g=.008;
  var X=ZB[0],Z=ZB[2];function T(x,y,z){return V.mtr(X+x,y,Z+z)}
  /* iron yoke + lower pole */
  m.box(V.mul(T(0,.88,0),V.msc(1.7,.14,1.5)),iron,mat(.55,30));
  m.box(V.mul(T(0,.88+.34,-.74),V.msc(1.7,.8,.1)),iron,mat(.55,30));/* back plate of the yoke */
  m.cyl(V.mul(T(0,.94,0),V.msc(.55,.12,.55)),[.5,.52,.56],mat(.85,80),48,1,true);/* lower pole piece */
  /* lower coil: stacked copper rings around pole */
  for(var li=0;li<3;li++)for(var ri=0;ri<5;ri++)m.torus(V.mul(T(0,.9+li*.032,0),V.mrx(0)),.62+ri*.034,.016,cu,mat(.9,80),48,6);
  /* vacuum tank wall (metal flanges; the wall itself is a ghost) */
  m.torus(V.mul(T(0,1.0,0),V.mrx(0)),.64,.018,[.7,.72,.76],mat(.95,90),48,8);m.torus(V.mul(T(0,1.22,0),V.mrx(0)),.64,.018,[.7,.72,.76],mat(.95,90),48,8);
  /* dees: D-shaped hollow boxes, open top (lid shown as ghost) */
  var th0=Math.acos((g/2)/R),N=32,poly=[],polyL=[];
  for(var k=0;k<=N;k++){var a=-th0+2*th0*k/N;poly.push([R*Math.cos(a),R*Math.sin(a)])}
  for(k=0;k<=N;k++){var a2=PI-th0+2*th0*k/N;polyL.push([R*Math.cos(a2),R*Math.sin(a2)])}
  /* right dee uses x>=g/2: clip origin side flat edge at x=g/2 */
  var polyR=poly.map(function(p){return[p[0],p[1]]}),y0=PY-.03,y1=PY+.03;
  /* extrude() draws closed shells; use two dee instances for polarity tint: build them as separate meshes */
  var dmL=new Mesh(),dmR=new Mesh();
  dmR.extrude(polyR,y0,y1,cu,mat(.9,90,.12),V.mtr(X,0,Z),true,false);dmL.extrude(polyL,y0,y1,cu,mat(.9,90,.12),V.mtr(X,0,Z),true,false);
  self.deeR=E.staticMesh(dmR);self.deeL=E.staticMesh(dmL);
  /* dee stems, ceramic insulators, cables to the oscillator */
  [[1,0],[-1,0]].forEach(function(s,i){var sx=s[0];m.cyl(V.mseg([X+sx*R,PY,Z],[X+sx*.78,PY,Z],.022),cu,mat(.9,80),10,1,true);m.cyl(V.mseg([X+sx*.78,PY,Z],[X+sx*.93,PY,Z],.05),white,mat(.1,30),14,1,true);
    for(var q=0;q<3;q++)m.cyl(V.mseg([X+sx*(.80+q*.04),PY,Z],[X+sx*(.81+q*.04),PY,Z],.065),white,mat(.1,30),14,1,true)});
  var cab=[ZB[0]+1.55,.8+.45,ZB[2]];m.box(V.mul(V.mtr(cab[0],cab[1]-.5+.1,cab[2]),V.msc(.65,1.2,.7)),[.18,.2,.24],mat(.4,40));
  /* cables: right dee -> cabinet, left dee -> cabinet (around the back) */
  function cable(pts,col){var P=[];for(var k=0;k<pts.length-1;k++){for(var s=0;s<8;s++){var t=s/8;P.push(V.vadd(pts[k],V.vmul(V.vsub(pts[k+1],pts[k]),t)))}}P.push(pts[pts.length-1]);m.tube(P,.012,col,mat(0,20),6)}
  cable([[X+.93,PY,Z],[X+1.12,PY,Z],[X+1.2,1.0,Z],[X+1.25,1.4,Z]],[.65,.12,.1]);
  cable([[X-.93,PY,Z],[X-1.0,PY,Z],[X-1.0,PY,Z-.9],[X+.5,PY,Z-.95],[X+1.2,1.0,Z-.4],[X+1.25,1.5,Z-.15]],[.1,.2,.65]);
  /* oscillator front: dial and indicator */
  m.cyl(V.mul(V.mtr(cab[0]-.331,cab[1]+.1,cab[2]),V.mul(V.mrz(PI/2),V.msc(.24,.03,.24))),[.9,.9,.85],mat(.2,30),24,1,true);
  m.box(V.mul(V.mtr(cab[0]-.331,cab[1]-.2,cab[2]),V.msc(.02,.2,.45)),[.05,.18,.1],mat(.3,60,.35));
  /* ion source chimney and gas line */
  m.cyl(V.mul(T(0,PY+.045,0),V.msc(.05,.09,.05)),brass,mat(.9,80),16,.8,true);
  m.cyl(V.mseg([X,PY,Z+.05],[X,PY,Z+.84],.012),[.15,.15,.16],mat(.1,20),8,1,true);
  m.cyl(V.mul(T(.95,.83+.22,.84),V.msc(.15,.44,.15)),[.2,.35,.55],mat(.5,70),20,.98,true);m.cyl(V.mul(T(.95,.83+.46,.84),V.msc(.05,.06,.05)),brass,mat(.9,80),12,1,true);
  /* vacuum pump and pipe */
  m.cyl(V.mseg([X-.64,1.11,Z+.32],[X-1.15,1.11,Z+.32],.04),[.7,.72,.76],mat(.9,80),12,1,true);m.cyl(V.mseg([X-1.15,1.11,Z+.32],[X-1.15,.2,Z+.32],.04),[.7,.72,.76],mat(.9,80),12,1,true);
  m.cyl(V.mul(V.mtr(X-1.15,.2,Z+.32),V.msc(.2,.4,.2)),[.25,.45,.35],mat(.4,40),20,1,true);m.box(V.mul(V.mtr(X-1.15,.2,Z+.65),V.msc(.3,.35,.3)),[.2,.22,.25],mat(.3,30));
  /* gauge on the pump */
  /* ceramic stand-offs for coils */
  /* upper pole + coil (ghost) */
  self.cycStatic=E.staticMesh(m);
  var gm=new Mesh();gm.cyl(V.mul(T(0,1.28,0),V.msc(.55,.12,.55)),[.6,.65,.72],mat(.5,40),48,1,true);
  for(li=0;li<3;li++)for(ri=0;ri<5;ri++)gm.torus(V.mul(T(0,1.32-li*.032+.02,0),V.mrx(0)),.62+ri*.034,.016,cu,mat(.9,80),32,6);
  var gl=E.staticMesh(gm,{blend:true,alpha:.16});self.ghostUp=gl;
  var tk=new Mesh();tk.cyl(V.mul(T(0,1.11,0),V.msc(.64,.22,.64)),[.7,.85,1],mat(.3,60),64,1,false,true);tk.cyl(V.mul(T(0,1.11,0),V.msc(.64,.22,.64)),[.7,.85,1],mat(.3,60),64,1,false);
  self.tank=E.staticMesh(tk,{blend:true,alpha:.10});
  var lid=new Mesh();lid.extrude(polyR,PY+.03,PY+.032,[.9,.6,.4],mat(.5,60),V.mtr(X,0,Z));lid.extrude(polyL,PY+.03,PY+.032,[.9,.6,.4],mat(.5,60),V.mtr(X,0,Z));
  self.lids=E.staticMesh(lid,{blend:true,alpha:.12});
  /* B field arrows between poles (blue), gap E arrows, particle, trail, target flash */
  var C=self.cy={};C.bA=arrowSet(E,self,37);C.eA=arrowSet(E,self,9);C.part=E.inst(self.geo.sphHi,1);C.halo=E.inst(self.geo.sph,1);C.halo.blend=true;C.halo.alpha=.3;C.trail=E.inst(self.geo.tube,3600);C.flash=E.inst(self.geo.sph,1);C.flash.blend=true;C.flash.alpha=.7;
  C.exitTrail=E.inst(self.geo.tube,40);C.rl=E.label('',{w:1.25,px:32,W:900,bg:'rgba(10,20,34,.85)',pad:14,r:14,order:6});C.rl.pos=[X,1.75,Z-.0];
  C.freqLab=E.label('',{w:.9,px:34,W:560,bg:'rgba(10,20,34,.85)',pad:12,r:14,order:6});C.freqLab.pos=[cab[0],cab[1]+.85,cab[2]];
  /* B arrows grid: radius up to 0.5 */
  var bi=0;[[0,0],[.2,0],[-.2,0],[0,.2],[0,-.2],[.2,.2],[-.2,-.2],[.2,-.2],[-.2,.2],[.4,0],[-.4,0],[0,.4],[0,-.4],[.35,.3],[-.35,-.3],[.35,-.3],[-.35,.3]].forEach(function(p){
    arrowPut(C.bA,bi++,[X+p[0],1.02,Z+p[1]],[X+p[0],1.2,Z+p[1]],.007,[.4,.65,1,1])});arrowEnd(C.bA,bi,true);
  C.bA.shaft.vis=C.bA.head.vis=true;
  self.cyReset=function(){var S=self.S,v=S.vals,sp=P.SPECIES[v.csp];S.cyc=P.cycNew(sp,v.cB,v.cV,v.cdet);S.cyc.trailN=0;S.cyc.lastP=[0,0,0];S.cyc.ptsN=0;S.cyc.flashT=0;S.cyc.hit=null;S.cyc.stallT=0;S.cyc.maxKE=0;C.trail.n=0;C.trail.dirty=true;C.exitTrail.n=0;C.exitTrail.dirty=true;C.flash.n=0;C.flash.dirty=true;S.cyc.wait=0};
  self.cyReset();
}
/* ---------------- scale choice for the demonstration chamber ---------------- */
M8.recomputeDemo=function(){var self=M8,S=self.S,v=S.vals,D=self.demo,st=self.stations[S.station].id;if(!(st==='circ'||st==='helix'||st==='exb'))return;
  var sp=P.SPECIES[v.sp],B=v.B,Rw=.55,Tc=P.period(sp,B);
  D.sp=sp;D.st=st;D.ring=[];D.hold=0;D.pend=false;D.Tc=Tc;D.pt={x:[0,0,0],v:[0,0,0],t:0};
  if(st==='circ'||st==='helix'){var vp=st==='circ'?v.v:v.vperp,r=P.radius(sp,vp,B);D.r=r;
    /* a_x = (q/m)(-vz B): the orbit centre lies on -x for q>0, +x for q<0 */
    D.ctr=[(sp.q>0?-1:1)*r,0,0];D.pt.v=[0,st==='helix'?v.vpar:0,vp];
    var zz=Rw/r;if(st==='helix'){var pit=P.pitch(sp,v.vpar,B);D.pitch=pit;if(pit>0)zz=Math.min(zz,1.35/(pit*2.4))}
    D.Z=ser(zz);D.off=st==='helix'?[0,-.7,0]:[0,0,0]}
  else{var vE=v.E/B,vmax=Math.max(v.vsel,vE),rg=P.radius(sp,vmax,B);D.vE=vE;D.r=rg;D.ctr=[0,0,0];D.pt.v=[0,0,v.vsel];
    /* about 3 cycloid periods across the cube; amplitude within the cube */
    D.Z=ser(Math.min(Rw/rg,.45/(vE*Tc)));D.off=[0,0,-.7]}
  D.F=serUp(4.0/Tc);D.dtReal=Tc/400};
/* ---------------- station visibility ---------------- */
M8.setStationVis=function(){var self=M8,S=self.S,st=self.stations[S.station].id,D=self.demo,C=self.cy,isDemo=(st==='circ'||st==='helix'||st==='exb'),isCyc=(st==='cyc'||st==='cyctop'||st==='lab');
  D.part.vis=D.halo.vis=D.trail.vis=isDemo;D.pLabels[0].vis=D.pLabels[1].vis=st==='exb';D.plates.vis=st==='exb';D.scaleLab.vis=isDemo;D.cf.vis=isDemo;
  if(!isDemo){[D.bArrows,D.vArrow,D.fArrow,D.eArrows].forEach(function(A){A.shaft.vis=A.head.vis=false})}
  C.part.vis=C.halo.vis=C.trail.vis=(st==='cyc'||st==='cyctop');C.exitTrail.vis=C.flash.vis=(st==='cyc'||st==='cyctop');C.rl.vis=(st==='cyc'||st==='cyctop');C.freqLab.vis=(st==='cyc'||st==='cyctop');
  C.eA.shaft.vis=C.eA.head.vis=(st==='cyc'||st==='cyctop');C.bA.shaft.vis=C.bA.head.vis=true;
  self.hotspots.forEach(function(h){var on=h.st.indexOf(st)>=0;h._o.vis=on});
};
M8.setStationFromIndex=function(i){M8.S.station=i;M8.setStationVis();M8.recomputeDemo()};
M8.setParam=function(id,val){var self=M8,S=self.S;S.vals[id]=val;var st=self.stations[S.station].id;
  if(st==='cyc'||st==='cyctop')self.cyReset();else self.recomputeDemo()};
M8.applySet=function(set){if(!set)return;var self=M8;if(typeof set==='string')set=self.presets[set];for(var k in set)self.S.vals[k]=set[k];
  var st=self.stations[self.S.station].id;if(st==='cyc'||st==='cyctop')self.cyReset();else self.recomputeDemo()};
M8.reset=function(){var st=M8.stations[M8.S.station].id;if(st==='cyc'||st==='cyctop')M8.cyReset();else M8.recomputeDemo()};
/* ---------------- per frame ---------------- */
M8.update=function(dt,E){var self=M8,S=self.S,st=self.stations[S.station].id,t=E.time;
  /* hotspot orbs */
  var hi=self.hotInst,hn=0;self.hotspots.forEach(function(h){var o=h._o;var show=o.vis;h._lab.vis=false;if(!show)return;
    var pulse=1+.18*Math.sin(t*3+hn),p=o.pos;hi.put(hn,V.mul(V.mtr(p[0],p[1],p[2]),V.msc(.04*pulse,.04*pulse,.04*pulse)),[.35,.95,1,1]);hn++;
    var gz=E.gaze.id==='hot:'+h.id,near=false;if(E.mode!=='std'&&E.headPos){var d=V.vnorm(V.vsub(p,E.headPos)),f=E._headFwd||[0,0,-1];near=V.vdot(d,f)>.965}
    if(gz||near||(E.mode==='std'&&E.hoverHot===o)){h._lab.vis=true;h._lab.pos=[p[0],p[1]+.2,p[2]];var nm=(self.lang==='ta'?h.name.ta:h.name.en);h._lab.set(nm)}});
  hi.n=hn;hi.dirty=true;
  if(st==='circ'||st==='helix'||st==='exb')self.updDemo(dt,E,st);else if(st==='cyc'||st==='cyctop'||st==='lab')self.updCyc(dt,E,st);
  /* ambient tone from the oscillator (illustrative) */
  if(S.cyc&&(st==='cyc'||st==='cyctop'||st==='lab')&&E.ac){var f=S.cyc.fo/15.25e6;E.tone('rf',[ZB[0]+1.55,1.3,ZB[2]],160+80*f,.035)}
};
M8.updDemo=function(dt,E,st){var self=M8,S=self.S,D=self.demo,v=S.vals;if(!D.pt||D.st!==st)return;var sp=D.sp,B=v.B,Ex=st==='exb'?v.E:0;
  var adv=dt*S.speedMul/D.F,steps=Math.min(400,Math.max(1,Math.ceil(adv/D.dtReal))),hh=adv/steps;
  if(D.hold>0){D.hold-=dt}else if(adv>0){var Ef=st==='exb'?function(){return Ex}:null;for(var i=0;i<steps;i++)P.rk4(sp,B,Ef,D.pt,hh)}
  var x=D.pt.x,Z=D.Z,pw=[CC[0]+(x[0]-D.ctr[0])*Z+D.off[0],CC[1]+(x[1]-D.ctr[1])*Z+D.off[1],CC[2]+(x[2]-D.ctr[2])*Z+D.off[2]];D.curP=pw;
  var lim=.82,out=Math.abs(pw[0]-CC[0])>lim||Math.abs(pw[1]-CC[1])>lim||Math.abs(pw[2]-CC[2])>lim;
  if(out&&D.hold<=0&&!D.pend){D.hold=.9;D.pend=true}
  if(D.pend&&D.hold<=0){D.pend=false;self.recomputeDemo();return}
  var col=sp.col;D.part.setOne(V.mul(V.mtr(pw[0],pw[1],pw[2]),V.msc(.04,.04,.04)),[col[0],col[1],col[2],1]);
  D.halo.setOne(V.mul(V.mtr(pw[0],pw[1],pw[2]),V.msc(.085,.085,.085)),[col[0],col[1],col[2],1]);
  if(!out&&D.hold<=0){D.ring.push(pw.slice());if(D.ring.length>340)D.ring.shift()}
  var n=0;for(var k=1;k<D.ring.length;k++){var age=k/D.ring.length,f=.25+.75*age;D.trail.put(n++,V.mseg(D.ring[k-1],D.ring[k],.005+.006*age),[col[0]*f,col[1]*f,col[2]*f,1])}D.trail.n=n;D.trail.dirty=true;
  var vv=D.pt.v,spd=Math.hypot(vv[0],vv[1],vv[2]),vd=V.vnorm(vv),a=sp.q/sp.m,fx=a*(Ex-vv[2]*B),fz=a*(vv[0]*B),fl=Math.hypot(fx,fz);
  arrowPut(D.vArrow,0,pw,V.vadd(pw,V.vmul(vd,.34)),.011,[.2,1,.4,1]);arrowEnd(D.vArrow,1,true);
  if(fl>2e-3*Math.abs(a)*Math.max(Math.abs(Ex),spd*B)){var Fd=[fx/fl,0,fz/fl];arrowPut(D.fArrow,0,pw,V.vadd(pw,V.vmul(Fd,.3)),.011,[1,.3,.25,1]);arrowEnd(D.fArrow,1,true)}else arrowEnd(D.fArrow,1,false);
  var bi=0;[-.45,0,.45].forEach(function(ix){[-.45,0,.45].forEach(function(iz){[-.5,.15,.8].forEach(function(iy){var p=[CC[0]+ix,CC[1]+iy-.2,CC[2]+iz];arrowPut(D.bArrows,bi++,p,[p[0],p[1]+.18,p[2]],.006,[.35,.6,1,1])})})});arrowEnd(D.bArrows,bi,true);
  if(st==='exb'){var ei=0;[-.45,0,.45].forEach(function(iy){[-.45,0,.45].forEach(function(iz){var p=[CC[0]-.28,CC[1]+iy,CC[2]+iz];arrowPut(D.eArrows,ei++,p,[p[0]+.5,p[1],p[2]],.006,[.3,.95,.4,1])})});arrowEnd(D.eArrows,ei,true)}else arrowEnd(D.eArrows,0,false);
  var tr=P.fmt(1/Z,'m',2),fx_=D.F.toExponential(0).replace('e+','×10^');
  D.scaleLab.set(self.lang==='ta'?('அளவு: இங்கு 1 m = உண்மையில் '+tr+' · நேரம் '+fx_+' மடங்கு மெதுவு'):('Scale: 1 m here = '+tr+' real · time slowed '+fx_+' times'));
  var o=S.read={sp:sp,Z:Z,F:D.F,disp:D.Tc*D.F};
  if(st==='circ'){o.r=P.radius(sp,v.v,B);o.T=D.Tc;o.f=P.freq(sp,B);o.v=spd;o.ke=P.ke(sp,spd)}
  else if(st==='helix'){o.r=P.radius(sp,v.vperp,B);o.T=D.Tc;o.pitch=P.pitch(sp,v.vpar,B);o.f=P.freq(sp,B);o.v=spd}
  else{o.vE=v.E/B;o.v=v.vsel;o.V=sp.m*v.vsel*v.vsel/(2*Math.abs(sp.q));o.FE=Math.abs(sp.q)*v.E;o.FB=Math.abs(sp.q)*v.vsel*B;o.ratio=v.vsel/(v.E/B)}
  var hp=self.hotspots.filter(function(h){return h.id==='h_part'})[0];if(hp)hp._o.pos=[pw[0],pw[1]+.12,pw[2]]};
M8.updCyc=function(dt,E,st){var self=M8,S=self.S,C=self.cy,cy=S.cyc,v=S.vals;if(!cy)return;
  var X=ZB[0],Z=ZB[2],h=cy.T/600,adv=dt*S.speedMul*cy.T/v.cspd,steps=Math.min(900,Math.ceil(adv/h));
  var doRun=!cy.exited&&(cy.wait<=0);if(cy.wait>0)cy.wait-=dt;
  if(doRun&&adv>0){var hh=adv/Math.max(steps,1);for(var i=0;i<steps;i++){P.cycStep(cy,hh);
    var p=cy.S.x,lp=cy.lastP;if(Math.hypot(p[0]-lp[0],p[2]-lp[2])>.016||cy.exited){C.trailPts=C.trailPts||[];self.cyAddPt(cy,[p[0],p[2]]);cy.lastP=p.slice()}
    var K=P.ke(cy.sp,Math.hypot(cy.S.v[0],cy.S.v[2]));if(K>cy.maxKE)cy.maxKE=K;if(cy.exited)break}}
  /* stall detection (detuned): energy has fallen well below the maximum reached */
  var Kn=P.ke(cy.sp,Math.hypot(cy.S.v[0],cy.S.v[2]));
  if(!cy.exited&&cy.S.t>40*cy.T&&Kn<.2*cy.maxKE&&cy.maxKE>0){cy.stalled=true}
  if(!cy.exited&&cy.S.t>260*cy.T){cy.stalled=true}
  if(cy.exited&&!cy.hit){/* straight line from exit point to the target ring (r=0.60) */
    var e=cy.exit,vx=e.v[0],vz=e.v[2],vl=Math.hypot(vx,vz),ux=vx/vl,uz=vz/vl,b=e.x[0]*ux+e.x[2]*uz,c=e.x[0]*e.x[0]+e.x[2]*e.x[2]-.6*.6,tt=-b+Math.sqrt(b*b-c);cy.hit=[e.x[0]+ux*tt,e.x[2]+uz*tt];cy.flashT=0;cy.exitAnim=0;
    var pts=[];for(var s=0;s<=24;s++){pts.push([e.x[0]+ux*tt*s/24,e.x[2]+uz*tt*s/24])}cy.exitPts=pts}
  if(cy.exited){cy.exitAnim=(cy.exitAnim||0)+dt*S.speedMul;cy.flashT+=dt;if(cy.flashT>7){cy.wait=0.2;self.cyReset();return}}
  if(cy.stalled&&!cy.exited){cy.stallT=(cy.stallT||0)+dt;if(cy.stallT>6){self.cyReset();return}}
  var sp=cy.sp,col=sp.col,px=cy.exited?(cy.exitPts?cy.exitPts[Math.min(24,Math.floor(Math.min(1,cy.exitAnim/.5)*24))]:[cy.S.x[0],cy.S.x[2]]):[cy.S.x[0],cy.S.x[2]];
  var wp=[X+px[0],PY,Z+px[1]];
  C.part.setOne(V.mul(V.mtr(wp[0],wp[1],wp[2]),V.msc(.018,.018,.018)),[col[0],col[1],col[2],1]);C.halo.setOne(V.mul(V.mtr(wp[0],wp[1],wp[2]),V.msc(.04,.04,.04)),[col[0],col[1],col[2],1]);
  if(cy.exited&&cy.exitPts){var n=0,k2=Math.min(24,Math.floor(Math.min(1,cy.exitAnim/.5)*24));for(var q=1;q<=k2;q++){var a=cy.exitPts[q-1],b2=cy.exitPts[q];C.exitTrail.put(n++,V.mseg([X+a[0],PY,Z+a[1]],[X+b2[0],PY,Z+b2[1]],.005),[col[0],col[1],col[2],1])}C.exitTrail.n=n;C.exitTrail.dirty=true;
    if(k2>=24){var f=1+.5*Math.sin(cy.flashT*14),hp=cy.hit;C.flash.setOne(V.mul(V.mtr(X+hp[0],PY,Z+hp[1]),V.msc(.07*f,.07*f,.07*f)),[1,.95,.6,1])}}
  /* gap field arrows: sign and size follow E(t) */
  var ph=Math.cos(2*PI*cy.fo*cy.S.t+cy.phi),ei=0,sgn=ph>=0?1:-1;[-.32,-.24,-.16,-.08,0,.08,.16,.24,.32].forEach(function(zz){var L=.03+.12*Math.abs(ph);var a=[X-sgn*L/2,PY+.05,Z+zz],b=[X+sgn*L/2,PY+.05,Z+zz];arrowPut(C.eA,ei++,a,b,.005,[.3,.95,.4,.95])});arrowEnd(C.eA,ei,true);
  /* dee polarity tint: field +x means left dee is at the higher potential */
  var amp=Math.abs(ph);self.deeL.data[19]=self.deeR.data[19]=1;
  /* dee tints: positive -> warm, negative -> cool */
  self.deeL.data[16]=sgn>0?1+.45*amp:1-.3*amp;self.deeL.data[17]=1;self.deeL.data[18]=sgn>0?1-.3*amp:1+.5*amp;
  self.deeR.data[16]=sgn>0?1-.3*amp:1+.45*amp;self.deeR.data[17]=1;self.deeR.data[18]=sgn>0?1+.5*amp:1-.3*amp;self.deeL.dirty=self.deeR.dirty=true;
  /* trail instance sync */
  if(cy.trailDirty){var N=Math.min(cy.trailSegs.length,3600);for(var j=cy.synced||0;j<N;j++){var sg=cy.trailSegs[j];C.trail.data.set(sg.m,j*20);C.trail.data[j*20+16]=sg.c[0];C.trail.data[j*20+17]=sg.c[1];C.trail.data[j*20+18]=sg.c[2];C.trail.data[j*20+19]=1}C.trail.n=N;C.trail.dirty=true;cy.synced=N;cy.trailDirty=false}
  /* live numbers */
  var vv=Math.hypot(cy.S.v[0],cy.S.v[2]),r=P.radius(sp,vv,cy.B),o=S.read={};o.fc=cy.fc;o.fo=cy.fo;o.T=cy.T;o.KE=P.ke(sp,vv);o.r=r;o.turns=cy.n/2;o.KEmax=P.kemax(sp,cy.B,cy.R);o.KEfinal=cy.exited?cy.exit.KE:null;o.exited=cy.exited;o.stalled=!!cy.stalled;o.detune=v.cdet;o.sp=sp;o.R=cy.R;o.maxKE=cy.maxKE;
  o.slow=cy.T/v.cspd;
  var tx=self.lang==='ta'?
    ('ஆற்றல் '+P.fmt(o.KE/1.602e-13*1e6,'eV',3)+'  ·  r = '+(r*100).toFixed(1)+' cm  ·  சுற்றுகள் '+Math.floor(o.turns)):
    ('KE '+P.fmt(o.KE/1.602e-19,'eV',3)+'  ·  r = '+(r*100).toFixed(1)+' cm  ·  turns '+Math.floor(o.turns));
  C.rl.set(tx);C.rl.pos=[X,st==='cyctop'?1.7:1.78,Z-.1];
  var ft=(self.lang==='ta'?'அலைவி ':'Oscillator ')+P.fmt(cy.fo,'Hz',4)+(self.lang==='ta'?'\nதேவை f = qB/2πm: ':'\nResonance f = qB/2πm: ')+P.fmt(cy.fc,'Hz',4);C.freqLab.set(ft)};
M8.cyAddPt=function(cy,p){cy.trailSegs=cy.trailSegs||[];var self=M8,X=ZB[0],Z=ZB[2],col=cy.sp.col;
  if(cy.prevW){var a=cy.prevW,b=[X+p[0],PY,Z+p[1]];cy.trailSegs.push({m:V.mseg(a,b,.0035),c:[col[0]*.9,col[1]*.9,col[2]*.9]});cy.trailDirty=true}cy.prevW=[X+p[0],PY,Z+p[1]]};

/* live readouts for the HTML panel (formulas quoted with the textbook equation numbers) */
M8.readout=function(lang){var self=M8,S=self.S,o=S.read||{},st=self.stations[S.station].id,ta=lang==='ta',F=P.fmt,R=[];function row(k,kt,val,eq){R.push({k:ta?kt:k,v:val,eq:eq||''})}
  if(st==='lab'||!o.sp&&st!=='cyc'&&st!=='cyctop'){return[{k:ta?'குறிப்பு':'Note',v:ta?'நிலையத்தைத் தேர்ந்தெடுத்து சோதனை செய்யுங்கள்':'Choose a station to start experimenting',eq:''}]}
  var sp=o.sp;if(sp)row('Particle','துகள்',ta?sp.ta:sp.en);
  if(st==='circ'){row('Radius r = mv/qB','ஆரம் r = mv/qB',F(o.r,'m',3),'(3.57)');row('Period T = 2πm/qB','காலம் T = 2πm/qB',F(o.T,'s',3),'(3.59)');row('Frequency f = qB/2πm','அதிர்வெண் f = qB/2πm',F(o.f,'Hz',3),'(3.60)');row('Speed (constant)','வேகம் (மாறாதது)',F(o.v,'m/s',4));row('Kinetic energy (constant)','இயக்க ஆற்றல் (மாறாதது)',F(o.ke/1.602e-19,'eV',3));
    row('Period on screen','திரையில் காலம்',o.disp.toFixed(1)+' s')}
  else if(st==='helix'){row('Radius r = mv⊥/qB','ஆரம் r = mv⊥/qB',F(o.r,'m',3),'(3.57)');row('Period T','காலம் T',F(o.T,'s',3),'(3.59)');row('Pitch p = v∥ T','ஏற்றம் p = v∥ T',F(o.pitch,'m',3),'Ex. 3.21');row('Speed','வேகம்',F(o.v,'m/s',4))}
  else if(st==='exb'){row('Selected speed E/B','தேர்ந்த வேகம் E/B',F(o.vE,'m/s',4),'(3.62)');row('Particle speed v','துகள் வேகம் v',F(o.v,'m/s',4));row('Equivalent accelerating voltage','சமமான முடுக்க மின்னழுத்தம்',F(o.V,'V',4));
    row('Electric force qE','மின்விசை qE',F(o.FE,'N',3));row('Magnetic force qvB','காந்த விசை qvB',F(o.FB,'N',3));
    row('Result','முடிவு',Math.abs(o.ratio-1)<.005?(ta?'விசைகள் சமம்: நேர்கோடு':'Forces equal: straight path'):o.ratio>1?(ta?'v > E/B: காந்த விசை வெல்கிறது':'v > E/B: magnetic force wins'):(ta?'v < E/B: மின்விசை வெல்கிறது':'v < E/B: electric force wins'))}
  else{row('Resonance f = qB/2πm','அதிர்வு f = qB/2πm',F(o.fc,'Hz',4),'(3.60)');row('Oscillator frequency','அலைவி அதிர்வெண்',F(o.fo,'Hz',4)+' ('+(o.detune>0?'+':'')+o.detune.toFixed(1)+' %)');row('Period T','காலம் T',F(o.T,'s',3),'(3.59)');
    row('Kinetic energy now','தற்போதைய இயக்க ஆற்றல்',F(o.KE/1.602e-19,'eV',3),'(3.64)');row('Orbit radius r','சுற்றுப்பாதை ஆரம் r',(o.r*100).toFixed(1)+' cm','(3.57)');row('Turns completed','முடிந்த சுற்றுகள்',Math.floor(o.turns)+'');
    row('Limit q²B²R²/2m (R = 0.41 m)','வரம்பு q²B²R²/2m (R = 0.41 m)',F(o.KEmax/1.602e-19,'eV',3),'(3.64)');
    if(o.exited)row('Beam energy at exit','வெளியேறும் ஆற்றல்',F(o.KEfinal/1.602e-19,'eV',3)+' ('+(100*o.KEfinal/o.KEmax).toFixed(0)+' % of limit)');
    else row('Status','நிலை',o.stalled?(ta?'அதிர்வு தவறி ஆற்றல் குறைகிறது':'Out of resonance: energy falls'):(ta?'முடுக்கப்படுகிறது':'Accelerating'));
    row('Slow motion','மெதுவசைவு','1 s = '+F(o.slow,'s',3)+' real')}
  return R};
M8.tourSteps=M8.tour;
M8.dispose=function(E){};
M8.setQuality=function(q){M8.S.quality=q};
SBVR.register(M8);
})();

/* sbVR session: guided tour, narration, parameters, gaze menu. Works with any module that follows the module contract. */
(function(){
var SB=SBVR,Sp=SB.Speech;
function T(o,lang){return o?(typeof o==='string'?o:(lang==='ta'&&o.ta?o.ta:o.en)):''}
function Session(E,mod,o){o=o||{};var s=this;s.E=E;s.m=mod;s.lang=o.lang||'en';s.guided=o.guided!==false;s.playing=false;s.station=0;s.step=-1;s.stepT=0;s.speechDone=true;s.page='main';s.cb={};s.dirty=0;s.seated=true;s.simSpeed=1;s.sound=true;s.tourDone=false;s.stationsSeen={};s.t0=Date.now();
  E.lang=s.lang;mod.lang=s.lang;
  E.on('tick',function(dt){s._tick(dt)});E.on('ui',function(b){s._ui(b)});E.on('hotspot',function(h){s._hotspot(h)});
  E.on('key',function(k){if(k==='play')s.togglePlay();else if(k==='next')s.next();else if(k==='prev')s.prev();else if(k==='exit')s.exit();else if(k==='menu')s.setPage(s.page==='main'?'stations':'main')});
  E.on('mode',function(m){s.buildPanel();s.emit('mode',m)});
  s._pollPads=0;}
Session.prototype.on=function(n,f){this.cb[n]=f};Session.prototype.emit=function(n,a){if(this.cb[n])this.cb[n](a)};
Session.prototype.start=function(){var s=this,E=s.E,m=s.m;E.start(m,{});m.lang=s.lang;s.goStation(0,true);s.buildPanel();if(s.guided){s.playing=true;s.gotoStep(0)}else{s.say(T(m.intro||{en:'Free exploration. Look at the glowing dots, or open the menu below you.',ta:'சுதந்திர ஆய்வு. ஒளிரும் புள்ளிகளைப் பாருங்கள் அல்லது கீழேயுள்ள பட்டியலைத் திறக்கவும்.'},s.lang),'mix')}};
Session.prototype.stationIndexById=function(id){var st=this.m.stations;for(var i=0;i<st.length;i++)if(st[i].id===id)return i;return 0};
Session.prototype.goStation=function(i,instant,cb){var s=this,E=s.E,m=s.m;s.station=i;var st=m.stations[i];s.stationsSeen[st.id]=1;
  var go=function(){m.setStationFromIndex(i);s.buildPanel();s.emit('station',i);if(cb)cb()};
  if(instant||E.mode==='std'){E.setStation(st,true);go()}else E.teleport(st,go)};
Session.prototype.params=function(){var m=this.m,ids=m.stations[this.station].params;return ids.map(function(id){return m.params.filter(function(p){return p.id===id})[0]})};
Session.prototype.setParam=function(id,v){var m=this.m,p=m.params.filter(function(q){return q.id===id})[0];if(!p)return;
  if(p.kind==='choice'){m.setParam(id,v)}else{v=Math.max(p.min,Math.min(p.max,Math.round(v/p.step)*p.step));m.setParam(id,Math.abs(v)<1e-12?0:+v.toPrecision(10))}
  this.buildPanel();this.emit('param',id)};
Session.prototype.getParam=function(id){return this.m.S.vals[id]};
Session.prototype.bump=function(id,dir){var p=this.m.params.filter(function(q){return q.id===id})[0],v=this.getParam(id);
  if(p.kind==='choice'){var i=p.choices.indexOf(v);i=(i+dir+p.choices.length)%p.choices.length;this.setParam(id,p.choices[i])}
  else{var st=p.step*(p.max-p.min>p.step*60?Math.round((p.max-p.min)/p.step/40):1);this.setParam(id,v+dir*st)}};
Session.prototype.preset=function(name){this.m.applySet(name);this.buildPanel();this.emit('param','*')};
Session.prototype.setLang=function(l){var s=this;s.lang=l;s.E.lang=l;s.m.lang=l;s.buildPanel();s.emit('lang',l);if(s.step>=0&&s.guided&&s.playing)s.gotoStep(s.step,true)};
Session.prototype.reset=function(){this.m.reset();this.emit('reset')};
/* narration */
Session.prototype.say=function(text,tag,onEnd,min){var s=this,E=s.E;E.sub.text=text;E.sub.tag=tag||'';E.sub.hold=true;E.sub.t=0;s.emit('sub',{text:text,tag:tag});
  s.speechDone=false;s.speaking=text;var est=Math.max(2.5,text.length/(s.lang==='ta'?10:14));s.estDur=est;
  var fin=function(){s.speechDone=true;if(s.speaking===text){E.sub.hold=false;E.sub.t=4}if(onEnd)onEnd()};var ok=Sp.say(text,s.lang,.93,fin);s.hasVoice=ok;s._fin=fin;
  if(!ok){s.speechDone=false;s._silentT=est;s._silent=true}else s._silent=false;
  s.sayStart=Date.now()};
Session.prototype._tick=function(dt){var s=this,E=s.E;
  if(s._silent&&!E.paused&&s.playing!==false){s._silentT-=dt;if(s._silentT<=0){s._silent=false;if(s._fin)s._fin();else{s.speechDone=true}}}
  if(s.guided&&s.playing&&s.step>=0){s.stepT+=dt;var st=s.m.tour[s.step];if(s.speechDone&&s.stepT>=(st.dur||8)){if(s.step<s.m.tour.length-1)s.gotoStep(s.step+1);else{s.playing=false;s.tourDone=true;E.paused=false;s.emit('done');s.emit('state')}}}
  /* gamepad / Bluetooth controller */
  s._pad(dt)};
Session.prototype._pad=function(dt){var s=this;if(!navigator.getGamepads)return;var gp=navigator.getGamepads(),p=null;for(var i=0;i<gp.length;i++)if(gp[i]&&gp[i].connected){p=gp[i];break}
  if(!p){s._padState=null;return}var b=p.buttons.map(function(x){return x.pressed}),o=s._padState||[];
  function edge(i){return b[i]&&!o[i]}
  if(edge(0)||edge(7))s.E.activateGaze();if(edge(1))s.togglePlay();if(edge(2))s.E.recentre();if(edge(3))s.setPage(s.page==='main'?'stations':'main');
  if(edge(14)||edge(4))s.prev();if(edge(15)||edge(5))s.next();if(edge(9))s.exit();
  var ax=p.axes[0]||0;if(Math.abs(ax)>.7&&!s._axLatch){s._axLatch=true;if(ax>0)s.next();else s.prev()}else if(Math.abs(ax)<.3)s._axLatch=false;
  s._padState=b};
/* tour */
Session.prototype.gotoStep=function(i,keepStation){var s=this,m=s.m,E=s.E,st=m.tour[i];if(!st)return;s.step=i;s.stepT=0;s.tourDone=false;E.paused=false;
  var idx=s.stationIndexById(st.st),speak=function(){m.applySet(st.set);if(st.reset)m.reset();s.buildPanel();s.emit('param','*');s.say(T(st.t,s.lang),st.tag,null);s.emit('step',i)};
  if(idx!==s.station&&!keepStation)s.goStation(idx,false,speak);else{if(idx!==s.station)s.goStation(idx,true);speak()}
  s.emit('step',i);s.emit('state')};
Session.prototype.next=function(){var s=this;if(!s.guided){s.guided=true}if(s.step<s.m.tour.length-1){s.playing=true;s.gotoStep(s.step+1)}};
Session.prototype.prev=function(){var s=this;if(s.step>0){s.playing=true;s.guided=true;s.gotoStep(s.step-1)}};
Session.prototype.togglePlay=function(){var s=this;if(s.playing){s.pause()}else s.play()};
Session.prototype.pause=function(){var s=this;s.playing=false;s.E.paused=true;Sp.pause();s.emit('state');s.buildPanel()};
Session.prototype.play=function(){var s=this;s.E.paused=false;if(s.tourDone||s.step<0){s.guided=true;s.playing=true;s.gotoStep(0);return}s.playing=true;s.guided=true;Sp.resume();
  if(s.step<0)s.gotoStep(0);s.emit('state');s.buildPanel()};
Session.prototype.restart=function(){var s=this;s.guided=true;s.playing=true;s.E.paused=false;s.gotoStep(0)};
Session.prototype.setGuided=function(g){var s=this;s.guided=g;if(g){s.playing=true;s.E.paused=false;if(s.step<0)s.gotoStep(0);else s.gotoStep(s.step)}else{s.playing=false;s.E.paused=false;Sp.stop();s.say(T({en:'Free exploration: change the parameters or move to another station.',ta:'சுதந்திர ஆய்வு: அளவுருக்களை மாற்றுங்கள் அல்லது வேறொரு நிலையத்திற்குச் செல்லுங்கள்.'},s.lang),'mix')}s.buildPanel();s.emit('state')};
Session.prototype._hotspot=function(h){var s=this,d=h.def;if(!d)return;s.playing=false;s.E.paused=false;Sp.stop();s.say(T(d.name,s.lang)+'. '+T(d.text,s.lang),'mix');s.emit('state');s.buildPanel();s.emit('hotspotInfo',d)};
Session.prototype.exit=function(){var s=this;Sp.stop();s.emit('exit')};
/* ---------------- gaze panel ---------------- */
Session.prototype.setPage=function(p){this.page=p;this.buildPanel()};
Session.prototype.buildPanel=function(){var s=this,E=s.E,m=s.m,ta=s.lang==='ta',B=[],pg=s.page,W=1024,x0=24,gw=W-48;
  function btn(id,text,x,y,w,h,o){var b={id:id,text:text,x:x,y:y,w:w,h:h};if(o)for(var k in o)b[k]=o[k];B.push(b);return b}
  function row(ids,y,h,labels,opts){var n=ids.length,gap=14,w=(gw-gap*(n-1))/n;ids.forEach(function(id,i){btn(id,labels[i],x0+i*(w+gap),y,w,h,opts&&opts[i])})}
  var st=m.stations[s.station],title=T(m.title,s.lang);
  if(pg==='main'){
    btn('t',T(st.name,s.lang)+(s.step>=0&&s.guided?'  ·  '+(s.step+1)+'/'+m.tour.length:''),x0,16,gw,56,{kind:'label',px:32});
    row(['prev','play','next'],84,110,['◀  '+(ta?'முந்தைய':'Previous'),s.playing?'❚❚  '+(ta?'இடைநிறுத்து':'Pause'):'▶  '+(ta?'இயக்கு':'Play'),(ta?'அடுத்து':'Next')+'  ▶'],[{},{on:s.playing},{}]);
    row(['stations','params','legend','settings'],210,96,[ta?'நிலையங்கள்':'Stations',ta?'அளவுருக்கள்':'Parameters',ta?'உண்மை / விளக்கம்':'Real vs illustrative',ta?'அமைப்புகள்':'Settings'],[{px:30},{px:30},{px:26},{px:30}]);
    row(['recentre','guided','lang','exit'],322,96,[ta?'மையப்படுத்து':'Recentre',s.guided?(ta?'வழிகாட்டி: ஆம்':'Guided: ON'):(ta?'சுதந்திரம்':'Free explore'),ta?'English':'தமிழ்',ta?'வெளியேறு':'Exit'],[{px:30},{px:28,on:s.guided},{px:30},{kind:'danger',px:30}])}
  else if(pg==='stations'){btn('t',ta?'நிலையத்தைத் தேர்ந்தெடுக்கவும்':'Choose a station',x0,16,gw,52,{kind:'label',px:32});var y=80;
    m.stations.forEach(function(q,i){btn('go:'+i,(i+1)+'. '+T(q.name,s.lang),x0,y,gw,78,{px:30,on:i===s.station,align:'left'});y+=88});btn('back',ta?'◀ பின்':'◀ Back',x0,y+6,gw,80,{px:32})}
  else if(pg==='params'){var ps=s.params();btn('t',ta?'அளவுருக்கள்: நிலை '+T(st.name,s.lang):'Parameters: '+T(st.name,s.lang),x0,16,gw,52,{kind:'label',px:28});var y2=80;
    if(!ps.length){btn('n',ta?'இங்கு மாற்றக்கூடிய அளவுருக்கள் இல்லை':'No parameters here. Go to a station.',x0,y2,gw,90,{kind:'label',px:30});y2+=100}
    ps.forEach(function(p){var val=p.kind==='choice'?(function(){var c=s.getParam(p.id),sp=p.labels?p.labels[c]:SBP8.SPECIES[c];return ta?sp.ta:sp.en})():p.fmt(s.getParam(p.id));
      btn('pl:'+p.id,T(p.label,s.lang),x0,y2,gw,40,{kind:'label',px:24,align:'left'});y2+=42;
      btn('pm:'+p.id,'–',x0,y2,150,84,{px:48,repeat:true});btn('pv:'+p.id,val,x0+164,y2,gw-328,84,{kind:'label',px:34});btn('pp:'+p.id,'+',x0+gw-150,y2,150,84,{px:48,repeat:true});y2+=98});
    var pre=s.stationPresets();pre.forEach(function(q){btn('pre:'+q.id,q.text,x0,y2,gw,76,{px:28});y2+=86});
    btn('back',ta?'◀ பின்':'◀ Back',x0,y2+4,gw,80,{px:32})}
  else if(pg==='legend'){btn('t',ta?'உண்மை இயற்பியல் vs விளக்கம்':'Real physics vs illustration',x0,16,gw,52,{kind:'label',px:30});var y3=76;
    m.legend.forEach(function(q){var tx=(q.k==='real'?(ta?'● உண்மை: ':'● REAL: '):(ta?'● விளக்கம்: ':'● ILLUSTRATIVE: '))+T(q.t,s.lang).replace(/^(REAL physics|ILLUSTRATIVE|SCALE|SIMPLIFIED|உண்மை இயற்பியல்|விளக்கத்திற்காக|அளவு|எளிமைப்படுத்தல்): /,'');btn('l'+y3,tx,x0,y3,gw,q.k==='real'?170:150,{kind:'label',px:25,align:'left'});y3+=q.k==='real'?176:156});
    btn('back',ta?'◀ பின்':'◀ Back',x0,y3+4,gw,80,{px:32})}
  else if(pg==='settings'){btn('t',ta?'அமைப்புகள்':'Comfort and settings',x0,16,gw,52,{kind:'label',px:32});var y4=80;
    function setrow(id,lab,val){btn('sl:'+id,lab,x0,y4,gw,38,{kind:'label',px:24,align:'left'});y4+=40;btn('sm:'+id,'–',x0,y4,150,74,{px:44,repeat:true});btn('sv:'+id,val,x0+164,y4,gw-328,74,{kind:'label',px:32});btn('sp:'+id,'+',x0+gw-150,y4,150,74,{px:44,repeat:true});y4+=86}
    setrow('dwell',ta?'தேர்வு நேரம் (பார்வை)':'Gaze selection time',E.dwell.toFixed(1)+' s');setrow('ipd',ta?'கண் இடைவெளி (IPD)':'Eye separation (IPD)',E.ipd.toFixed(0)+' mm');setrow('speed',ta?'இயக்க வேகம்':'Playback speed',s.simSpeed.toFixed(2)+'×');setrow('lens',ta?'லென்ஸ் திருத்தம்':'Lens correction strength',E.lensK.toFixed(2));
    btn('seat',s.seated?(ta?'அமர்ந்த நிலை (பரிந்துரை)':'Seated mode (recommended)'):(ta?'நிற்கும் நிலை':'Standing mode'),x0,y4,gw/2-7,76,{px:26,on:s.seated});btn('snd',s.sound?(ta?'ஒலி: ஆம்':'Sound: ON'):(ta?'ஒலி: இல்லை':'Sound: OFF'),x0+gw/2+7,y4,gw/2-7,76,{px:26,on:s.sound});y4+=88;
    btn('back',ta?'◀ பின்':'◀ Back',x0,y4,gw,80,{px:32})}
  E.setPanel(pg,B,title)};
Session.prototype.stationPresets=function(){var s=this,id=s.m.stations[s.station].id,ta=s.lang==='ta',r=[];if(s.m.stationPresets)return s.m.stationPresets(id,ta)||[];
  if(id==='helix')r.push({id:'ex321',text:ta?'பாடநூல் எடுத்துக்காட்டு 3.21':'Textbook Example 3.21'});
  if(id==='exb'){r.push({id:'ex322',text:ta?'பாடநூல் எடுத்துக்காட்டு 3.22 (200 V எலக்ட்ரான்)':'Textbook Example 3.22 (200 V electron)'});r.push({id:'null',text:ta?'v = E/B ஆக அமை':'Set v = E / B'})}
  if(id==='cyc'||id==='cyctop'){r.push({id:'res',text:ta?'அலைவியை அதிர்வு நிலைக்கு அமை':'Tune oscillator to resonance'});r.push({id:'rst',text:ta?'மீண்டும் தொடங்கு':'Restart the run'})}
  if(id==='circ')r.push({id:'rst',text:ta?'மீண்டும் தொடங்கு':'Restart'});
  return r};
Session.prototype.runPreset=function(id){var s=this,m=s.m;if(m.stationPresets){if(id==='rst')m.reset();else s.preset(id);s.buildPanel();s.emit('param','*');return}if(id==='null'){var vv=m.S.vals.E/m.S.vals.B;s.setParam('vsel',Math.min(1.2e7,Math.max(1e6,vv)));m.S.vals.vsel=vv;m.reset()}else if(id==='res'){s.setParam('cdet',0)}else if(id==='rst'){m.reset()}else s.preset(id);s.buildPanel();s.emit('param','*')};
Session.prototype._ui=function(b){var s=this,E=s.E,id=b.id;
  if(id==='prev')s.prev();else if(id==='next')s.next();else if(id==='play')s.togglePlay();
  else if(id==='stations')s.setPage('stations');else if(id==='params')s.setPage('params');else if(id==='legend')s.setPage('legend');else if(id==='settings')s.setPage('settings');else if(id==='back')s.setPage('main');
  else if(id==='recentre'){E.recentre();s.toast&&s.toast()}else if(id==='guided')s.setGuided(!s.guided);else if(id==='lang')s.setLang(s.lang==='ta'?'en':'ta');else if(id==='exit')s.exit();
  else if(id.indexOf('go:')===0){s.playing=false;s.guided=false;E.paused=false;s.goStation(+id.slice(3));s.setPage('main');s.say(T(s.m.stations[+id.slice(3)].name,s.lang)+'. '+T({en:'Free exploration. Use the Parameters menu.',ta:'சுதந்திர ஆய்வு. அளவுருக்கள் பட்டியலைப் பயன்படுத்துங்கள்.'},s.lang),'mix');s.emit('state')}
  else if(id.indexOf('pm:')===0)s.bump(id.slice(3),-1);else if(id.indexOf('pp:')===0)s.bump(id.slice(3),1);
  else if(id.indexOf('pre:')===0)s.runPreset(id.slice(4));
  else if(id.indexOf('sm:')===0||id.indexOf('sp:')===0){var dir=id[1]==='m'?-1:1,k=id.slice(3);
    if(k==='dwell')E.dwell=Math.max(.8,Math.min(3,+(E.dwell+dir*.1).toFixed(1)));else if(k==='ipd')E.ipd=Math.max(54,Math.min(72,E.ipd+dir));else if(k==='speed'){s.simSpeed=Math.max(.25,Math.min(2,+(s.simSpeed+dir*.25).toFixed(2)));s.m.S.speedMul=s.simSpeed}else if(k==='lens')E.lensK=Math.max(.4,Math.min(1.6,+(E.lensK+dir*.05).toFixed(2)));
    s.buildPanel();s.emit('settings')}
  else if(id==='seat'){s.seated=!s.seated;E.eyeH=s.seated?1.2:1.6;s.buildPanel();s.emit('settings')}else if(id==='snd'){s.sound=!s.sound;E.audioOn=s.sound;s.buildPanel()}};
SBVR.Session=Session;
})();

/* sbVR module kit: builds a complete module (room, stations, parameters, hotspots, tour, quiz, readout) from a definition.
   Used by modules 1-7 and 9-24. Module 8 predates the kit and has its own file. */
(function(){
var V=SBVR.math,Mesh=SBVR.Mesh,PI=Math.PI;
function L(en,ta){return{en:en,ta:ta}}
function mat(m,s,e){return[m,s,e||0]}
var K=SBVR.kit={L:L,mat:mat,C:[0,1.5,-1.5]};
K.col={red:[1,.35,.3],blue:[.3,.55,1],green:[.35,.9,.5],yellow:[1,.85,.3],white:[1,1,1],cyan:[.35,.9,1],orange:[1,.6,.2],violet:[.7,.5,1],grey:[.6,.62,.66],copper:[.8,.5,.3],steel:[.62,.64,.68],dark:[.2,.22,.26]};
/* station helper: orbit camera around target T */
K.st=function(id,en,ta,params,show,o){o=o||{};var T=o.target||K.C,d=o.dist||3.4;
  return{id:id,name:L(en,ta),pos:o.pos||[T[0]+d*Math.sin(o.yaw==null?.3:o.yaw)*.8,T[1]+.05,T[2]+d*.8],look:o.look||T,
    orbit:{target:T,dist:d,min:o.min||1,max:Math.min(o.max||5,5),yaw:o.yaw==null?.3:o.yaw,pitch:o.pitch==null?.2:o.pitch},params:params||[],show:show||[]}};
K.slider=function(id,en,ta,min,max,step,def,unit,dec){dec=dec==null?1:dec;return{id:id,min:min,max:max,step:step,def:def,unit:unit,label:L(en,ta),fmt:function(v){return v.toFixed(dec)+(unit?' '+unit:'')}}};
K.choice=function(id,en,ta,labels,def){return{id:id,kind:'choice',choices:Object.keys(labels),def:def||Object.keys(labels)[0],label:L(en,ta),labels:labels}};
K.fmt=function(v,u,d){d=d==null?3:d;if(v===0||!isFinite(v))return'0 '+u;var a=Math.abs(v),P=[[1e12,'T'],[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p'],[1e-15,'f']];
  for(var i=0;i<P.length;i++){if(a>=P[i][0]*.9995)return String(+(v/P[i][0]).toPrecision(d))+' '+P[i][1]+u}return v.toExponential(2)+' '+u};
K.sci=function(v,d){if(v===0)return'0';var e=Math.floor(Math.log10(Math.abs(v))),m=v/Math.pow(10,e);return m.toFixed(d==null?2:d)+'×10'+String(e).replace(/-/g,'⁻').replace(/[0-9]/g,function(c){return'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]})};

/* generic line graph on a 2D canvas context */
K.plot=function(c,W,H,o){var FONT="system-ui,'Nirmala UI','Noto Sans Tamil','Segoe UI',sans-serif",l=78,r=24,t=o.title?58:24,b=62;
  c.fillStyle='rgba(10,20,34,.9)';var rr=22;c.beginPath();c.moveTo(rr,0);c.arcTo(W,0,W,H,rr);c.arcTo(W,H,0,H,rr);c.arcTo(0,H,0,0,rr);c.arcTo(0,0,W,0,rr);c.closePath();c.fill();
  var X=function(x){return l+(x-o.xmin)/(o.xmax-o.xmin)*(W-l-r)},Y=function(y){return H-b-(y-o.ymin)/(o.ymax-o.ymin)*(H-t-b)};
  c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;c.fillStyle='rgba(255,255,255,.7)';c.font='500 22px '+FONT;c.textAlign='right';
  var nyt=o.ny||4,nxt=o.nx||4,i,v;for(i=0;i<=nyt;i++){v=o.ymin+(o.ymax-o.ymin)*i/nyt;c.beginPath();c.moveTo(l,Y(v));c.lineTo(W-r,Y(v));c.stroke();c.fillText(o.yfmt?o.yfmt(v):v.toPrecision(2),l-8,Y(v)+7)}
  c.textAlign='center';for(i=0;i<=nxt;i++){v=o.xmin+(o.xmax-o.xmin)*i/nxt;c.beginPath();c.moveTo(X(v),t);c.lineTo(X(v),H-b);c.stroke();c.fillText(o.xfmt?o.xfmt(v):v.toPrecision(2),X(v),H-b+28)}
  c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();c.moveTo(l,t);c.lineTo(l,H-b);c.lineTo(W-r,H-b);c.stroke();
  if(o.ymin<0&&o.ymax>0){c.strokeStyle='rgba(255,255,255,.4)';c.beginPath();c.moveTo(l,Y(0));c.lineTo(W-r,Y(0));c.stroke()}
  (o.series||[]).forEach(function(s){c.strokeStyle=s.color||'#6cf';c.lineWidth=s.w||3;c.beginPath();var started=false;for(var k=0;k<s.x.length;k++){var px=X(s.x[k]),py=Y(Math.max(o.ymin,Math.min(o.ymax,s.y[k])));if(!started){c.moveTo(px,py);started=true}else c.lineTo(px,py)}c.stroke()});
  if(o.vline!=null){c.strokeStyle='rgba(255,230,120,.9)';c.lineWidth=2;c.setLineDash([6,6]);c.beginPath();c.moveTo(X(o.vline),t);c.lineTo(X(o.vline),H-b);c.stroke();c.setLineDash([])}
  c.textAlign='left';c.font='700 26px '+FONT;if(o.title){c.fillStyle='#fff';c.fillText(o.title,l,36)}
  var lx=l+8,ly=t+28;c.font='600 21px '+FONT;(o.series||[]).forEach(function(s){if(!s.label)return;c.fillStyle=s.color||'#6cf';c.fillText('● '+s.label,lx,ly);ly+=26});
  c.fillStyle='rgba(255,255,255,.75)';c.font='500 21px '+FONT;c.textAlign='center';if(o.xl)c.fillText(o.xl,(l+W-r)/2,H-10);
  if(o.yl){c.save();c.translate(20,(t+H-b)/2);c.rotate(-PI/2);c.fillText(o.yl,0,0);c.restore()}};
/* ---------------------------------------------------------------- room */
function buildRoom(E,d,G){
  function cv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
  var f=cv(256,256),x=f.getContext('2d');x.fillStyle='#8d949a';x.fillRect(0,0,256,256);x.fillStyle='#7d858c';x.fillRect(0,0,128,128);x.fillRect(128,128,128,128);
  for(var i=0;i<900;i++){x.fillStyle='rgba(255,255,255,'+Math.random()*.05+')';x.fillRect(Math.random()*256,Math.random()*256,2,2)}x.strokeStyle='#3d4247';x.lineWidth=3;x.strokeRect(0,0,256,256);x.beginPath();x.moveTo(128,0);x.lineTo(128,256);x.moveTo(0,128);x.lineTo(256,128);x.stroke();
  E.addQuad({tex:E.texFromCanvas(f,true),flat:true,pos:[-0.5,0,0],w:14,h:10,rep:[14,10],yaw:0,order:0,lit:1});
  var w=cv(512,512),y=w.getContext('2d');y.fillStyle='#c9cfc9';y.fillRect(0,0,512,512);y.fillStyle='#6f8a86';y.fillRect(0,256,512,256);y.fillStyle='#d8dcd6';y.fillRect(0,250,512,8);
  for(i=0;i<2500;i++){y.fillStyle='rgba(0,0,0,'+Math.random()*.04+')';y.fillRect(Math.random()*512,Math.random()*512,2,2)}
  var wt=E.texFromCanvas(w,true);
  E.addQuad({tex:wt,pos:[-0.5,1.8,-5],w:14,h:3.6,rep:[5,1.2],order:0,lit:1});
  E.addQuad({tex:wt,pos:[-7.5,1.8,0],w:10,h:3.6,rep:[3.5,1.2],yaw:PI/2,order:0,lit:1});
  E.addQuad({tex:wt,pos:[6.5,1.8,0],w:10,h:3.6,rep:[3.5,1.2],yaw:-PI/2,order:0,lit:1});
  E.addQuad({tex:wt,pos:[-0.5,1.8,5],w:14,h:3.6,rep:[5,1.2],yaw:PI,order:0,lit:1});
  var b=cv(1024,512),z=b.getContext('2d');z.fillStyle='#233b34';z.fillRect(0,0,1024,512);z.strokeStyle='#8b6b43';z.lineWidth=16;z.strokeRect(8,8,1008,496);
  z.fillStyle='rgba(255,255,255,.9)';z.font='600 44px "Segoe UI",sans-serif';(d.board||[]).slice(0,4).forEach(function(s,i){z.fillText(s,60,100+i*95)});
  z.font='500 30px "Segoe UI",sans-serif';z.fillStyle='rgba(255,230,150,.9)';z.fillText('Class 12 Physics · Unit '+d.unit+' · '+d.pages,60,470);
  E.addQuad({tex:E.texFromCanvas(b),pos:[-7.46,1.75,-1.5],w:4.4,h:2.2,yaw:PI/2,order:1,lit:1});
  var m=new Mesh();/* open-top room: no ceiling so the eagle-eye view is unobstructed */
  if(!d.noCurtain)m.box(V.mul(V.mtr(K.C[0],1.55,-3.4),V.msc(5.2,2.9,.06)),[.05,.07,.11],mat(0,10));
  if(!d.noTable){var wood=[.62,.45,.3],steel=[.62,.64,.68],C=K.C,tw=d.tableW||2.8,td=d.tableD||1.5;
    m.box(V.mul(V.mtr(C[0],.77,C[2]),V.msc(tw,.06,td)),wood,mat(0,20));
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(l){m.box(V.mul(V.mtr(C[0]+l[0]*(tw/2-.1),.37,C[2]+l[1]*(td/2-.1)),V.msc(.07,.74,.07)),steel,mat(.8,60))})}
  G.room=E.staticMesh(m);
}
/* ---------------------------------------------------------------- factory */
K.make=function(d){
var M={id:d.id,unit:d.unit,pages:d.pages,sections:d.sections,title:d.title,stations:d.stations,params:d.params||[],presets:d.presets||{},legend:d.legend,hotspots:d.hotspots||[],objectives:d.objectives,quiz:d.quiz,tour:d.tour,intro:d.intro,lang:'en'};
M.tourSteps=M.tour;
M.S={station:0,vals:{},t:0,speedMul:1,quality:1,dt:0,x:{}};M.params.forEach(function(p){M.S.vals[p.id]=p.def});
if(d.stationPresets)M.stationPresets=d.stationPresets;else M.stationPresets=function(id,ta){var r=[];var st=M.stations.filter(function(s){return s.id===id})[0];if(st&&st.params&&st.params.length)r.push({id:'rst',text:ta?'மீண்டும் தொடங்கு':'Restart'});return r};
M.init=function(E){
  var S=M.S={station:0,vals:{},t:0,speedMul:1,quality:E.quality,dt:0,x:{}};M.E=E;M.ctx=null;
  M.params.forEach(function(p){S.vals[p.id]=p.def});
  function G(){return{}}
  var geo={};function mk(fn){var m=new Mesh();fn(m);return E.geom(m)}
  geo.sph=mk(function(m){m.sphere(V.mid(),[1,1,1],[0,30,1],12)});geo.sphHi=mk(function(m){m.sphere(V.mid(),[1,1,1],[0,30,1],18)});
  geo.sphL=mk(function(m){m.sphere(V.mid(),[1,1,1],[.15,50,0],16)});geo.sphM=mk(function(m){m.sphere(V.mid(),[1,1,1],[.9,90,0],16)});
  geo.cyl=mk(function(m){m.cyl(V.mid(),[1,1,1],[0,30,0],10,1,true)});geo.cylG=mk(function(m){m.cyl(V.mid(),[1,1,1],[0,30,1],8,1,false)});
  geo.cylM=mk(function(m){m.cyl(V.mid(),[1,1,1],[.85,80,0],20,1,true)});geo.cone=mk(function(m){m.cyl(V.mid(),[1,1,1],[0,30,0],10,0,true)});
  geo.box=mk(function(m){m.box(V.mid(),[1,1,1],[0,30,0])});geo.boxG=mk(function(m){m.box(V.mid(),[1,1,1],[0,30,1])});geo.boxM=mk(function(m){m.box(V.mid(),[1,1,1],[.8,70,0])});
  var ctx=M.ctx={E:E,S:S,geo:geo,V:V,K:K,Mesh:Mesh,groups:{},labels:[],panels:[],lang:'en',C:K.C};
  function chain(s){var a0=s.add;s.add=function(){a0.apply(s,arguments);return s};if(s.addAxis){var b0=s.addAxis;s.addAxis=function(){b0.apply(s,arguments);return s}}return s}
  ctx.g=function(n){return ctx.groups[n]||(ctx.groups[n]=[])};
  function reg(g,items){var a=ctx.g(g);items.forEach(function(i){a.push(i)})}
  /* instanced sets with a begin / add / end interface */
  function Set(g,geoName,max,o){var I=E.inst(geo[geoName],max);I.n=0;if(o&&o.blend){I.blend=true;I.alpha=o.alpha==null?1:o.alpha}var s={I:I,k:0,max:max};reg(g,[I]);s.begin=function(){s.k=0;return s};s.end=function(){I.n=s.k;I.dirty=true;return s};return s}
  ctx.dots=function(g,max,o){var s=Set(g,(o&&o.geo)||'sph',max,o);s.add=function(p,r,c,a){if(s.k>=s.max)return;s.I.put(s.k++,V.mul(V.mtr(p[0],p[1],p[2]),V.msc(r,r,r)),[c[0],c[1],c[2],a==null?1:a])};return chain(s)};
  ctx.ellipsoids=function(g,max,o){var s=Set(g,(o&&o.geo)||'sphL',max,o);s.add=function(p,rx,ry,rz,c,a){if(s.k>=s.max)return;s.I.put(s.k++,V.mul(V.mtr(p[0],p[1],p[2]),V.msc(rx,ry,rz)),[c[0],c[1],c[2],a==null?1:a])};return chain(s)};
  ctx.segs=function(g,max,o){var s=Set(g,(o&&o.geo)||'cylG',max,o);s.add=function(a,b,r,c,al){if(s.k>=s.max)return;var dd=V.vsub(b,a);if(V.vlen(dd)<1e-6)return;s.I.put(s.k++,V.mseg(a,b,r),[c[0],c[1],c[2],al==null?1:al])};
    s.poly=function(pts,r,c,al){for(var i=0;i<pts.length-1;i++)s.add(pts[i],pts[i+1],r,c,al)};return chain(s)};
  ctx.boxes=function(g,max,o){var s=Set(g,(o&&o.geo)||'box',max,o);s.add=function(p,sz,c,a,yaw){if(s.k>=s.max)return;var M2=V.mul(V.mtr(p[0],p[1],p[2]),yaw?V.mul(V.mry(yaw),V.msc(sz[0],sz[1],sz[2])):V.msc(sz[0],sz[1],sz[2]));s.I.put(s.k++,M2,[c[0],c[1],c[2],a==null?1:a])};return chain(s)};
  ctx.cyls=function(g,max,o){var s=Set(g,(o&&o.geo)||'cylM',max,o);s.add=function(p,r,h,c,a){if(s.k>=s.max)return;s.I.put(s.k++,V.mul(V.mtr(p[0],p[1],p[2]),V.msc(r*2,h,r*2)),[c[0],c[1],c[2],a==null?1:a])};
    s.addAxis=function(a,b,r,c,al){if(s.k>=s.max)return;s.I.put(s.k++,V.mseg(a,b,r),[c[0],c[1],c[2],al==null?1:al])};return chain(s)};
  ctx.arrows=function(g,max,o){var sh=E.inst(geo.cyl,max),hd=E.inst(geo.cone,max);sh.n=hd.n=0;reg(g,[sh,hd]);var s={shaft:sh,head:hd,k:0,max:max};
    s.begin=function(){s.k=0;return s};s.add=function(a,b,r,c,al){if(s.k>=s.max)return;var dd=V.vsub(b,a),Ln=V.vlen(dd);var t=[c[0],c[1],c[2],al==null?1:al];if(Ln<1e-6){sh.put(s.k,V.msc(0,0,0),[0,0,0,0]);hd.put(s.k,V.msc(0,0,0),[0,0,0,0]);s.k++;return}
      var hl=Math.min(Ln*.4,r*5),hb=V.vadd(a,V.vmul(V.vnorm(dd),Ln-hl));sh.put(s.k,V.mseg(a,hb,r),t);hd.put(s.k,V.mseg(hb,b,r*2.4),t);s.k++};
    s.end=function(){sh.n=hd.n=s.k;sh.dirty=hd.dirty=true;return s};return chain(s)};
  ctx.static=function(g,fn){var m=new Mesh();fn(m,mat);var I=E.staticMesh(m);reg(g,[I]);return I};
  ctx.text=function(g,en,ta,pos,o){o=o||{};var q=E.label(en,{w:(o.w||.85)*1.4,px:o.px||34,W:o.W||520,bg:o.bg||'rgba(10,20,34,.8)',pad:14,r:14,order:6,color:o.color});q.pos=pos;q._en=en;q._ta=ta;reg(g,[q]);ctx.labels.push(q);return q};
  ctx.live=function(g,pos,fn,o){o=o||{};var q=E.label('·',{w:(o.w||1.1)*1.4,px:o.px||34,W:o.W||600,bg:o.bg||'rgba(10,20,34,.82)',pad:14,r:14,order:6,color:o.color});q.pos=pos;q._fn=fn;reg(g,[q]);ctx.labels.push(q);return q};
  /* flat canvas panel (graphs, tables) in the world */
  ctx.panel=function(g,o){var c=document.createElement('canvas');c.width=o.pw||640;c.height=o.ph||400;var q=E.addQuad({tex:E.texFromCanvas(c),pos:o.pos,w:o.w||1.4,h:(o.w||1.4)*c.height/c.width,yaw:o.yaw||0,order:3,blend:true,depthTest:o.depthTest!==false,billboard:!!o.billboard});
    q.cv=c;q.draw=o.draw;q.every=o.every||0;q._t=0;q.dirty=true;q.redraw=function(){var x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);q.draw(x,c.width,c.height,ctx.lang==='ta',S);E.updTex(q.tex,c);q.dirty=false};reg(g,[q]);ctx.panels.push(q);return q};
  ctx.lang='en';
  buildRoom(E,d,ctx);E.fog.d=.028;
  d.build(ctx);
  /* hotspots */
  var hi=ctx.hotInst=E.inst(geo.sph,24);hi.blend=true;hi.alpha=.9;
  M.hotspots.forEach(function(h){var o2={id:'hot:'+h.id,pos:h.pos.slice(),r:.16,vis:false,def:h};E.hot.push(o2);h._o=o2;
    var lab=E.label(h.name.en,{w:.55,px:34,W:520,bg:'rgba(10,20,34,.82)',pad:14,r:14,order:6});lab.vis=false;h._lab=lab});
  M.setStationVis();if(d.compute)d.compute(ctx);
};
M.setStationVis=function(){var ctx=M.ctx,S=M.S,st=M.stations[S.station];if(!ctx)return;
  Object.keys(ctx.groups).forEach(function(g){var on=g==='all'||st.show.indexOf(g)>=0;ctx.groups[g].forEach(function(i){i.vis=on})});
  M.hotspots.forEach(function(h){h._o.vis=h.st.indexOf(st.id)>=0});
  ctx.panels.forEach(function(p){p.dirty=true})};
M.setStationFromIndex=function(i){M.S.station=i;if(!M.ctx)return;M.setStationVis();M.S.x.stChanged=true;if(d.onStation)d.onStation(M.ctx,M.stations[i].id);if(d.compute)d.compute(M.ctx)};
M.setParam=function(id,val){M.S.vals[id]=val;if(!M.ctx)return;if(d.compute)d.compute(M.ctx);M.ctx.panels.forEach(function(p){p.dirty=true})};
M.applySet=function(set){if(!set)return;if(typeof set==='string')set=M.presets[set];if(!set)return;for(var k in set)M.S.vals[k]=set[k];if(!M.ctx)return;if(d.compute)d.compute(M.ctx);M.ctx.panels.forEach(function(p){p.dirty=true})};
M.reset=function(){M.S.t=0;M.S.x={};if(!M.ctx)return;if(d.reset)d.reset(M.ctx);if(d.compute)d.compute(M.ctx);M.ctx.panels.forEach(function(p){p.dirty=true})};
M.update=function(dt,E){var ctx=M.ctx,S=M.S,t=E.time;if(!ctx)return;ctx.lang=M.lang||'en';var ta=ctx.lang==='ta';
  S.dt=dt*S.speedMul;S.t+=S.dt;
  var st=M.stations[S.station];
  var hi=ctx.hotInst,hn=0;M.hotspots.forEach(function(h){var o=h._o;h._lab.vis=false;if(!o.vis)return;var pulse=1+.18*Math.sin(t*3+hn),p=o.pos;
    hi.put(hn,V.mul(V.mtr(p[0],p[1],p[2]),V.msc(.04*pulse,.04*pulse,.04*pulse)),[.35,.95,1,1]);hn++;
    var gz=E.gaze.id==='hot:'+h.id,near=false;if(E.mode!=='std'&&E.headPos){var dd=V.vnorm(V.vsub(p,E.headPos)),f=E._headFwd||[0,0,-1];near=V.vdot(dd,f)>.965}
    if(gz||near||(E.mode==='std'&&E.hoverHot===o)){h._lab.vis=true;h._lab.pos=[p[0],p[1]+.2,p[2]];h._lab.set(ta?h.name.ta:h.name.en)}});
  hi.n=hn;hi.dirty=true;
  ctx.labels.forEach(function(q){if(q._fn){q.set(q._fn(ta,S))}else q.set(ta?q._ta:q._en)});
  if(d.frame)d.frame(S.dt,ctx,S,dt);
  ctx.panels.forEach(function(p){p._t+=dt;if(p.vis&&(p.dirty||(p.every&&p._t>p.every))){p._t=0;p.redraw()}});
};
M.readout=function(lang){var ta=lang==='ta',S=M.S,rows=[];if(!d.readout||!M.ctx)return rows;d.readout(S,ta,function(k,kt,v,eq){rows.push({k:ta?kt:k,v:v,eq:eq||''})},M.ctx);return rows};
M.dispose=function(){};M.setQuality=function(q){M.S.quality=q};
SBVR.register(M);return M};
})();

/* VR modules 1-7 (Unit 1 Electrostatics, Unit 2 Current electricity, Unit 3 Magnetism). */
(function(){
var K=SBVR.kit,L=K.L,V=SBVR.math,C=K.C,col=K.col,PI=Math.PI,K0=9e9,EPS0=8.85e-12;
function add3(a,b){return[a[0]+b[0],a[1]+b[1],a[2]+b[2]]}
function sub3(a,b){return[a[0]-b[0],a[1]-b[1],a[2]-b[2]]}
function mul3(a,s){return[a[0]*s,a[1]*s,a[2]*s]}
function len3(a){return Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2])}
function unit3(a){var l=len3(a)||1;return[a[0]/l,a[1]/l,a[2]/l]}
function dot3(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function cross3(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
function fib(n){var o=[],ga=PI*(3-Math.sqrt(5));for(var i=0;i<n;i++){var y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=ga*i;o.push([Math.cos(a)*r,y,Math.sin(a)*r])}return o}
/* point charges: ch = [{p,q}] (q in coulomb) */
function ptE(ch,p){var e=[0,0,0];for(var i=0;i<ch.length;i++){var c=ch[i],d=sub3(p,c.p),r2=dot3(d,d)+1e-9,r=Math.sqrt(r2),f=K0*c.q/(r2*r);e[0]+=f*d[0];e[1]+=f*d[1];e[2]+=f*d[2]}return e}
function ptV(ch,p){var v=0;for(var i=0;i<ch.length;i++){var r=len3(sub3(p,ch[i].p))+1e-6;v+=K0*ch[i].q/r}return v}
function eLen(E){/* compressed arrow length (illustrative scale) */return clamp(.22*Math.log10(1+E/5),.05,.85)}
function heat(t){/* 0..1 -> blue..red */t=clamp(t,0,1);return[.25+.75*t,.45+.25*(1-Math.abs(2*t-1)),1-.8*t]}
var Q_=1e-9;

/* ================================================================ MODULE 1 */
var M1cfg={single:L('Single positive charge','ஒற்றை நேர்மின்னூட்டம்'),dipole:L('Dipole: +q and −q','இருமுனை: +q, −q'),same:L('Two equal positive charges','இரு சமமான நேர்மின்னூட்டங்கள்'),unequal:L('Unequal: +2q and −q','சமமற்றவை: +2q, −q')};
function m1charges(v){var q=v.q*Q_,h=v.d/2,cc=C;
  if(v.cfg==='single')return[{p:cc.slice(),q:q}];
  if(v.cfg==='dipole')return[{p:[cc[0]-h,cc[1],cc[2]],q:q},{p:[cc[0]+h,cc[1],cc[2]],q:-q}];
  if(v.cfg==='same')return[{p:[cc[0]-h,cc[1],cc[2]],q:q},{p:[cc[0]+h,cc[1],cc[2]],q:q}];
  return[{p:[cc[0]-h,cc[1],cc[2]],q:2*q},{p:[cc[0]+h,cc[1],cc[2]],q:-q}]}
function traceLines(ch,maxLines,step,maxD){var lines=[],pos=ch.filter(function(c){return c.q>0}),tot=0;pos.forEach(function(c){tot+=c.q});
  pos.forEach(function(c){var n=Math.max(10,Math.round(maxLines*c.q/tot)),dirs=fib(n);
    dirs.forEach(function(d){var p=add3(c.p,mul3(d,.1)),pts=[p.slice()],end=null;
      for(var i=0;i<Math.ceil(maxD/step);i++){var e1=unit3(ptE(ch,p)),pm=add3(p,mul3(e1,step/2)),e2=unit3(ptE(ch,pm));p=add3(p,mul3(e2,step));
        if(p[1]<.86||len3(sub3(p,C))>maxD+.2){break}
        var hitN=false;for(var j=0;j<ch.length;j++)if(ch[j].q<0&&len3(sub3(p,ch[j].p))<.11)hitN=true;
        pts.push(p.slice());if(hitN){end='neg';break}}
      if(pts.length>2)lines.push(pts)})});
  return lines}
K.make({id:'m1',unit:1,pages:'pp. 11–17',sections:'1.3',
 title:L('Inside an electric field: charges and field lines','மின்புலத்தின் உள்ளே: மின்னூட்டங்களும் புலக்கோடுகளும்'),
 board:['E = F / q₀','E = k q / r²    k = 9×10⁹ N m² C⁻²','E = E₁ + E₂ + …  (superposition)','Field lines: from + to − or to ∞'],
 stations:[
  K.st('lines','Electric field lines in 3D','முப்பரிமாணத்தில் மின்புலக்கோடுகள்',['cfg','q','d'],['ch','lines','flow'],{dist:3.6,yaw:.35}),
  K.st('test','Test charge and superposition','சோதனை மின்னூட்டமும் மிகைப்பு விதியும்',['cfg','q','d','tx','ty'],['ch','test'],{dist:3,yaw:.2,pitch:.12}),
  K.st('map','Field arrows on a plane','தளத்தில் புலத் திசையன்கள்',['cfg','q','d'],['ch','map'],{dist:3.4,yaw:.0,pitch:.1})],
 params:[K.choice('cfg','Arrangement of charges','மின்னூட்டங்களின் அமைப்பு',M1cfg,'dipole'),K.slider('q','Charge q','மின்னூட்டம் q',1,10,1,5,'nC',0),K.slider('d','Separation d','இடைவெளி d',.3,1.4,.1,.8,'m',1),
  K.slider('tx','Test point x','சோதனைப் புள்ளி x',-1.2,1.2,.1,.5,'m',1),K.slider('ty','Test point y','சோதனைப் புள்ளி y',-.7,.9,.1,.4,'m',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: Coulomb’s law E = kq/r² (k = 9×10⁹ N m² C⁻²) with exact superposition of all charges. The directions of the lines and arrows are computed, not drawn by hand. Charges are in nanocoulombs and distances in metres, so the field values are realistic.','உண்மை இயற்பியல்: கூலூம் விதி E = kq/r² (k = 9×10⁹ N m² C⁻²) மற்றும் எல்லா மின்னூட்டங்களின் சரியான மிகைப்பு. கோடுகள், அம்புகளின் திசைகள் கணக்கிடப்பட்டவை. மின்னூட்டங்கள் நானோகூலூமிலும் தூரம் மீட்டரிலும் இருப்பதால் புல மதிப்புகள் உண்மையானவை.')},
  {k:'illus',t:L('ILLUSTRATIVE: the number of field lines is only a picture of strength (more lines where the field is stronger). Arrow length is compressed (logarithmic) so that very strong and weak fields can both be seen; read the numbers in the panel for values. Charges are drawn as balls of fixed size.','விளக்கத்திற்காக: புலக்கோடுகளின் எண்ணிக்கை வலிமையின் படம் மட்டுமே. வலுவான, வலுவற்ற புலங்களை ஒருசேரக் காண அம்பின் நீளம் அழுத்தப்பட்டுள்ளது (மடக்கை); மதிப்புகளுக்குப் பலகத்தைப் பாருங்கள். மின்னூட்டங்கள் நிலையான அளவுள்ள பந்துகளாக வரையப்பட்டுள்ளன.')}],
 hotspots:[
  {id:'h1',st:['lines','test','map'],pos:[C[0],C[1]+.55,C[2]],name:L('Point charges','புள்ளி மின்னூட்டங்கள்'),text:L('Red balls are positive charges and blue balls are negative charges. Change the arrangement and the size of the charge in the panel.','சிவப்புப் பந்துகள் நேர்மின்னூட்டங்கள்; நீலப் பந்துகள் எதிர்மின்னூட்டங்கள். பலகத்தில் அமைப்பையும் மின்னூட்ட அளவையும் மாற்றுங்கள்.')},
  {id:'h2',st:['lines'],pos:[C[0]+1.0,C[1]+.4,C[2]],name:L('Field lines','புலக்கோடுகள்'),text:L('Field lines leave positive charges and enter negative charges or go to infinity. They never cross. The glowing dots run along the lines in the direction of the force on a positive test charge.','புலக்கோடுகள் நேர்மின்னூட்டத்திலிருந்து புறப்பட்டு எதிர்மின்னூட்டத்தில் முடியும் அல்லது முடிவிலிக்குச் செல்லும். அவை ஒன்றையொன்று வெட்டிக்கொள்ளா. ஒளிரும் புள்ளிகள் நேர்ச் சோதனை மின்னூட்டத்தின் மீதான விசையின் திசையில் செல்கின்றன.')},
  {id:'h3',st:['test'],pos:[C[0]-.9,C[1]+.6,C[2]],name:L('Superposition','மிகைப்பு'),text:L('The resultant field at a point is the vector sum of the fields of the separate charges (textbook section 1.3.3). The green arrow is the sum of the other two.','ஒரு புள்ளியில் தொகுபயன் புலம் தனித்தனி மின்னூட்டங்களின் புலங்களின் திசையன் கூட்டுத்தொகை. பச்சை அம்பு மற்ற இரண்டின் கூட்டுத்தொகை.')},
  {id:'h4',st:['map'],pos:[C[0]+1.2,C[1]+.8,C[2]],name:L('Field map','புல வரைபடம்'),text:L('Each arrow shows the direction of the electric field at its place; the colour shows how strong it is, blue weak and red strong. Near a charge the field is strongest.','ஒவ்வோர் அம்பும் அதன் இடத்தில் மின்புலத்தின் திசையைக் காட்டுகிறது; நிறம் வலிமையைக் காட்டுகிறது, நீலம் வலுவற்றது, சிவப்பு வலிமையானது. மின்னூட்டத்தின் அருகில் புலம் அதிகம்.')}],
 objectives:[L('Draw and read electric field lines, and state the rules for them.','மின்புலக்கோடுகளை வரைந்து படித்து, அவற்றுக்கான விதிகளைக் கூறுதல்.'),L('Use E = kq/r² and the superposition principle to find the field at a point.','E = kq/r² மற்றும் மிகைப்புத் தத்துவத்தால் ஒரு புள்ளியில் புலத்தைக் காணுதல்.'),L('Explain why the field is zero or strong at particular places for two charges.','இரு மின்னூட்டங்களுக்குச் சில இடங்களில் புலம் பூஜ்ஜியமாகவோ வலிமையாகவோ ஏன் உள்ளது என விளக்குதல்.')],
 quiz:[
  {q:L('Electric field lines of a positive point charge are:','நேர்ப் புள்ளி மின்னூட்டத்தின் மின்புலக்கோடுகள்:'),o:[L('radially outward','ஆரத்திசையில் வெளிநோக்கி'),L('radially inward','ஆரத்திசையில் உள்நோக்கி'),L('circles around the charge','மின்னூட்டத்தைச் சுற்றி வட்டங்கள்'),L('parallel straight lines','இணை நேர்க்கோடுகள்')],a:0,why:L('Lines start on positive charges and point away from them.','கோடுகள் நேர்மின்னூட்டத்தில் தொடங்கி அதிலிருந்து விலகிச் செல்கின்றன.')},
  {q:L('The field of a 1 nC charge at 0.5 m from it is about:','1 nC மின்னூட்டத்திலிருந்து 0.5 m தொலைவில் புலம் ஏறத்தாழ:'),o:[L('36 N/C','36 N/C'),L('3.6 N/C','3.6 N/C'),L('360 N/C','360 N/C'),L('18 N/C','18 N/C')],a:0,why:L('E = 9×10⁹ × 10⁻⁹ / 0.25 = 36 N/C.','E = 9×10⁹ × 10⁻⁹ / 0.25 = 36 N/C.')},
  {q:L('Two electric field lines can cross each other.','இரு மின்புலக்கோடுகள் ஒன்றையொன்று வெட்டலாம்.'),o:[L('True','சரி'),L('False: the field would then have two directions at the crossing point','தவறு: வெட்டும் புள்ளியில் புலத்துக்கு இரு திசைகள் இருக்கும்')],a:1,why:L('The electric field at a point has only one direction.','ஒரு புள்ளியில் மின்புலத்துக்கு ஒரு திசை மட்டுமே.')},
  {q:L('For two equal positive charges the field at the midpoint is:','இரு சமமான நேர்மின்னூட்டங்களுக்கு நடுப்புள்ளியில் புலம்:'),o:[L('zero','பூஜ்ஜியம்'),L('twice the field of one charge','ஒரு மின்னூட்டத்தின் புலத்தின் இருமடங்கு'),L('equal to the field of one charge','ஒரு மின்னூட்டத்தின் புலத்துக்குச் சமம்'),L('infinite','முடிவிலி')],a:0,why:L('The two fields are equal in size and opposite in direction, so they cancel.','இரு புலங்களும் சம அளவும் எதிர்த்திசையும் கொண்டவை; எனவே ரத்தாகின்றன.')}],
 tour:[
  {st:'lines',tag:'real',dur:12,set:{cfg:'single',q:5,d:.8},reset:true,t:L('Here is a single positive charge of 5 nanocoulombs. Its field lines leave it equally in all directions. The glowing dots move in the direction of the force on a positive test charge. In three dimensions the lines spread over a sphere, so the field falls as one over r squared.','இங்கே 5 நானோகூலூம் நேர்மின்னூட்டம் உள்ளது. அதன் புலக்கோடுகள் எல்லாத் திசைகளிலும் சமமாகப் புறப்படுகின்றன. ஒளிரும் புள்ளிகள் நேர்ச் சோதனை மின்னூட்டத்தின் மீதான விசையின் திசையில் செல்கின்றன. முப்பரிமாணத்தில் கோடுகள் கோளத்தில் பரவுவதால் புலம் 1/r² ஆகக் குறைகிறது.')},
  {st:'lines',tag:'real',dur:14,set:{cfg:'dipole',q:5,d:.8},reset:true,t:L('Now add an equal negative charge. The lines start on the positive charge and end on the negative charge. This is the pattern of an electric dipole.','இப்போது சம எதிர்மின்னூட்டத்தைச் சேர்க்கிறோம். கோடுகள் நேர்மின்னூட்டத்தில் தொடங்கி எதிர்மின்னூட்டத்தில் முடிகின்றன. இது மின் இருமுனையின் வடிவம்.')},
  {st:'lines',tag:'real',dur:14,set:{cfg:'same',q:5,d:.8},reset:true,t:L('Two equal positive charges repel and their lines push away from each other. Midway between them there is a point where the field is zero.','இரு சம நேர்மின்னூட்டங்கள் விலக்கும்; அவற்றின் கோடுகள் ஒன்றையொன்று தள்ளுகின்றன. இரண்டுக்கும் நடுவில் புலம் பூஜ்ஜியமாகும் ஒரு புள்ளி உள்ளது.')},
  {st:'test',tag:'real',dur:18,set:{cfg:'dipole',q:5,d:.8,tx:.5,ty:.4},reset:true,t:L('Place a test charge at any point. The red arrow is the field of the positive charge, the blue arrow is the field of the negative charge, and the green arrow is their vector sum. This is the superposition principle. Change the test point and watch the arrows. The arrow lengths are compressed; the exact values are in the panel.','எந்தப் புள்ளியிலும் சோதனை மின்னூட்டத்தை வையுங்கள். சிவப்பு அம்பு நேர்மின்னூட்டத்தின் புலம், நீல அம்பு எதிர்மின்னூட்டத்தின் புலம், பச்சை அம்பு அவற்றின் திசையன் கூட்டுத்தொகை. இதுவே மிகைப்புத் தத்துவம். சோதனைப் புள்ளியை மாற்றி அம்புகளைக் கவனியுங்கள். அம்பு நீளங்கள் அழுத்தப்பட்டவை; சரியான மதிப்புகள் பலகத்தில் உள்ளன.')},
  {st:'map',tag:'mix',dur:14,set:{cfg:'dipole',q:5,d:.8},reset:true,t:L('This map shows the field direction at many points in a plane. The colour shows the strength. The field is strongest close to the charges and weak far away.','இந்த வரைபடம் ஒரு தளத்தில் பல புள்ளிகளில் புலத்தின் திசையைக் காட்டுகிறது. நிறம் வலிமையைக் காட்டுகிறது. மின்னூட்டங்களின் அருகில் புலம் அதிகம்; தொலைவில் குறைவு.')},
  {st:'lines',tag:'mix',dur:7,set:null,reset:false,t:L('That is the end of the tour. Explore freely, change the charges, or take the quiz.','பயணம் முடிந்தது. சுதந்திரமாக ஆராயுங்கள், மின்னூட்டங்களை மாற்றுங்கள் அல்லது வினாடி வினாவை முயலுங்கள்.')}],
 build:function(x){var E=x.E,Z=x.S.x;
  x.charge=x.dots('ch',2,{geo:'sphL'});x.stand=x.cyls('ch',2,{geo:'cylM'});x.lines=x.segs('lines',2400,{blend:true,alpha:.85});x.flow=x.dots('flow',80,{geo:'sph'});x.fa=x.arrows('lines',64);
  x.tA=x.arrows('test',6);x.tp=x.dots('test',2,{geo:'sph'});x.map=x.arrows('map',120);
  x.cl=[x.text('ch','+','+',[0,0,0],{w:.2,px:60,W:160}),x.text('ch','−','−',[0,0,0],{w:.2,px:60,W:160})];
  x.tl=x.live('test',[0,0,0],function(ta,S){var Z=S.x;return Z.Em==null?'':'E = '+K.fmt(Z.Em,'N/C',3)},{w:.7,W:460,px:32});x.tpl=x.text('test','test charge q₀','சோதனை மின்னூட்டம் q₀',[0,0,0],{w:.55,px:30});
  x.flowT=0},
 compute:function(x){var S=x.S,v=S.vals,ch=x.chg=m1charges(v),Z=S.x;
  var qc=x.charge.begin();ch.forEach(function(c){qc.add(c.p,.075+.012*Math.sqrt(Math.abs(c.q)/Q_),c.q>0?col.red:col.blue)});qc.end();
  var sd=x.stand.begin();ch.forEach(function(c){sd.addAxis([c.p[0],.8,c.p[2]],[c.p[0],c.p[1]-.07,c.p[2]],.012,[.75,.75,.8])});sd.end();
  x.cl.forEach(function(l,i){l.vis=!!ch[i]&&S.station<3;if(ch[i]){l.pos=[ch[i].p[0],ch[i].p[1]+.2,ch[i].p[2]]}});
  x.cl.forEach(function(l,i){if(ch[i]){l._en=l._ta=ch[i].q>0?'+':'−'}});
  /* field lines */
  var lines=x.fl=traceLines(ch,44,.05,2.2),sg=x.lines.begin(),fa=x.fa.begin();
  lines.forEach(function(pts,i){sg.poly(pts,.0045,[1,.95,.6],.75);if(i%2===0&&pts.length>10){var m=Math.min(10,pts.length-2),u=unit3(sub3(pts[m+1],pts[m]));fa.add(sub3(pts[m],mul3(u,.07)),add3(pts[m],mul3(u,.07)),.007,[1,.9,.4])}});sg.end();fa.end();
  /* test station */
  var P=[C[0]+v.tx,C[1]+v.ty,C[2]],ta=x.tA.begin(),tot=ptE(ch,P),parts=ch.map(function(c){return ptE([c],P)}),cols=ch.map(function(c){return c.q>0?col.red:col.blue});
  parts.forEach(function(e,i){ta.add(P,add3(P,mul3(unit3(e),eLen(len3(e)))),.012,cols[i],.9)});
  ta.add(P,add3(P,mul3(unit3(tot),eLen(len3(tot)))),.02,col.green);ta.end();
  x.tp.begin().add(P,.05,col.green).end();x.tpl.pos=[P[0],P[1]-.2,P[2]];
  var ang=Math.atan2(tot[1],tot[0])*180/PI;Z.E=tot;Z.Em=len3(tot);Z.ang=ang;Z.parts=parts;Z.P=P;
  /* map */
  var mp=x.map.begin(),i2,j2,Emax=0,arr=[];for(i2=-5;i2<=5;i2++)for(j2=-3;j2<=3;j2++){var p=[C[0]+i2*.26,C[1]+j2*.26,C[2]];var near=ch.some(function(c){return len3(sub3(p,c.p))<.15});if(near)continue;var e=ptE(ch,p),m2=len3(e);arr.push([p,e,m2])}
  arr.forEach(function(a){Emax=Math.max(Emax,Math.log10(a[2]+1))});
  arr.forEach(function(a){var u=unit3(a[1]);mp.add(sub3(a[0],mul3(u,.09)),add3(a[0],mul3(u,.09)),.012,heat(Math.log10(a[2]+1)/Math.max(.1,Emax)))});mp.end();
  Z.midE=ptE(ch,ch.length>1?[(ch[0].p[0]+ch[1].p[0])/2,C[1],C[2]]:[C[0]+.5,C[1],C[2]]);
  x.flowT=0},
 frame:function(dt,x){var S=x.S,fl=x.fl||[],fd=x.flow.begin();x.flowT=(x.flowT+dt*.35)%1;
  if(S.station===0)fl.forEach(function(pts,i){if(i%2)return;var u=(x.flowT+i*.137)%1,f=u*(pts.length-1),k=Math.min(pts.length-2,Math.floor(f)),w=f-k,p=add3(mul3(pts[k],1-w),mul3(pts[k+1],w));fd.add(p,.017,[1,1,.8])});fd.end();
  var Z=S.x,ta=x.lang==='ta';if(S.station===1&&Z.Em!=null){x.tl.pos=[Z.P[0],Z.P[1]+.45,Z.P[2]]}},
 readout:function(S,ta,row,x){var v=S.vals,ch=x.chg,Z=S.x,F=K.fmt,st=S.station;
  row('Coulomb constant k','கூலூம் மாறிலி k','9×10⁹ N m² C⁻²','(1.2)');
  if(ch.length===2){var f=K0*Math.abs(ch[0].q*ch[1].q)/(v.d*v.d);row('Force between the two charges','இரு மின்னூட்டங்களுக்கிடையே விசை',F(f,'N',3),ta?'கூலூம் விதி':'Coulomb');row('Nature of force','விசையின் தன்மை',ch[0].q*ch[1].q>0?(ta?'விலக்கு':'repulsion'):(ta?'கவர்ச்சி':'attraction'))}
  if(st===1&&Z.Em!=null){var tot=Z.E;row('Field at test point','சோதனைப் புள்ளியில் புலம்',F(Z.Em,'N/C',3),'E = ΣE');row('Direction (from +x axis)','திசை (+x அச்சிலிருந்து)',Z.ang.toFixed(0)+'°');
    Z.parts.forEach(function(e,i){row('Field of charge '+(i+1),'மின்னூட்டம் '+(i+1)+' இன் புலம்',F(len3(e),'N/C',3))});row('Force on a 1 nC test charge','1 nC சோதனை மின்னூட்டத்தின் மீது விசை',F(Z.Em*1e-9,'N',3),'F = q₀E')}
  else if(ch.length===2)row('Field at the mid-point','நடுப்புள்ளியில் புலம்',F(len3(Z.midE),'N/C',3));
  else row('Field at 0.5 m','0.5 m தொலைவில் புலம்',F(K0*ch[0].q/.25,'N/C',3),'E = kq/r²')}
});
K.h={add3:add3,sub3:sub3,mul3:mul3,len3:len3,unit3:unit3,dot3:dot3,cross3:cross3,clamp:clamp,fib:fib,ptE:ptE,ptV:ptV,eLen:eLen,heat:heat,K0:K0,EPS0:EPS0};
})();

/* VR modules 2, 3, 4 (Unit 1 Electrostatics). */
(function(){
var K=SBVR.kit,L=K.L,V=SBVR.math,C=K.C,col=K.col,PI=Math.PI,H=K.h,add3=H.add3,sub3=H.sub3,mul3=H.mul3,len3=H.len3,unit3=H.unit3,dot3=H.dot3,clamp=H.clamp,fib=H.fib,ptE=H.ptE,ptV=H.ptV,eLen=H.eLen,heat=H.heat,K0=H.K0,EPS0=H.EPS0,Q_=1e-9;
function lab(a,b){return L(a,b)}

/* ================================================================ MODULE 2: dipole */
function dipCh(v){var q=v.q*Q_;return[{p:[C[0]+v.a,C[1],C[2]],q:q},{p:[C[0]-v.a,C[1],C[2]],q:-q}]}
K.make({id:'m2',unit:1,pages:'pp. 20–24',sections:'1.4',
 title:L('Electric dipole: field and torque','மின் இருமுனை: புலமும் திருப்புத்திறனும்'),
 board:['p = 2 q a   (from −q to +q)','E_axial = 2kp r / (r² − a²)²','E_equatorial = k p / (r² + a²)^3/2','τ = p × E     U = − p·E'],
 stations:[
  K.st('fields','Field on the axial and equatorial lines','அச்சுக்கோடு, நடுவரைக் கோட்டில் புலம்',['q','a','r'],['d','fld'],{dist:3.1,yaw:.5,pitch:.3}),
  K.st('torque','Dipole in a uniform field','சீரான புலத்தில் இருமுனை',['q','a','E0','th0'],['t','torq'],{dist:3,yaw:.55,pitch:.1})],
 params:[K.slider('q','Charge q','மின்னூட்டம் q',1,10,1,5,'nC',0),K.slider('a','Half-length a','அரை நீளம் a',.1,.5,.05,.25,'m',2),K.slider('r','Distance r from the centre','மையத்திலிருந்து தொலைவு r',.6,1.6,.1,1.0,'m',1),
  K.slider('E0','Uniform field E','சீரான புலம் E',500,5000,500,2000,'N/C',0),K.slider('th0','Release angle θ','விடுவிக்கும் கோணம் θ',20,160,10,90,'°',0)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the field is computed charge by charge from Coulomb’s law and compared with the textbook formulas for the axial and equatorial lines. The torque τ = pE sin θ and energy U = −pE cos θ are exact.','உண்மை இயற்பியல்: புலம் கூலூம் விதியால் மின்னூட்டம் மின்னூட்டமாகக் கணக்கிடப்பட்டு அச்சுக்கோடு, நடுவரைக்கோடு பாடநூல் சூத்திரங்களுடன் ஒப்பிடப்படுகிறது. திருப்புத்திறன் τ = pE sin θ, ஆற்றல் U = −pE cos θ சரியானவை.')},
  {k:'illus',t:L('ILLUSTRATIVE: in the torque station the dipole has an assumed moment of inertia and a little friction so that you can see it swing and settle; the motion timing is not a measured quantity. Arrow lengths are compressed.','விளக்கத்திற்காக: திருப்புத்திறன் நிலையத்தில் இருமுனை ஊசலாடி அமைதியடைவதைக் காண, ஒரு கற்பனையான நிலைமத்திருப்புத்திறனும் சிறிதளவு உராய்வும் கொள்ளப்பட்டுள்ளன; இயக்க நேரம் அளவிட்ட மதிப்பல்ல. அம்பு நீளங்கள் அழுத்தப்பட்டவை.')}],
 hotspots:[
  {id:'a',st:['fields','torque'],pos:[C[0],C[1]+.6,C[2]],name:L('Electric dipole','மின் இருமுனை'),text:L('Two equal and opposite charges +q and −q a distance 2a apart. The dipole moment p = 2qa points from −q to +q.','சம அளவும் எதிர்க்குறியும் கொண்ட +q, −q மின்னூட்டங்கள் 2a இடைவெளியில். இருமுனைத் திருப்புத்திறன் p = 2qa, −q இலிருந்து +q நோக்கி.')},
  {id:'b',st:['fields'],pos:[C[0]+1.5,C[1]+.5,C[2]],name:L('Axial line','அச்சுக்கோடு'),text:L('On the axial line the field points along p. Far away E ≈ 2kp/r³, twice the value at the same distance on the equatorial line.','அச்சுக்கோட்டில் புலம் p வழியில். தொலைவில் E ≈ 2kp/r³; நடுவரைக்கோட்டில் அதே தொலைவில் உள்ளதின் இருமடங்கு.')},
  {id:'c',st:['fields'],pos:[C[0],C[1]+.5,C[2]+1.4],name:L('Equatorial line','நடுவரைக்கோடு'),text:L('On the equatorial line the field is opposite to p and E = kp/(r²+a²)^3/2, about kp/r³ far away.','நடுவரைக்கோட்டில் புலம் p க்கு எதிர்த்திசையில்; E = kp/(r²+a²)^3/2, தொலைவில் ஏறத்தாழ kp/r³.')},
  {id:'d',st:['torque'],pos:[C[0]+1.2,C[1]+.8,C[2]],name:L('Torque','திருப்புத்திறன்'),text:L('The two forces qE on the charges are equal and opposite, so the net force is zero but they form a couple. The torque τ = pE sin θ turns the dipole towards the field.','மின்னூட்டங்கள் மீது உள்ள qE விசைகள் சமமும் எதிரும்; எனவே தொகுபயன் விசை பூஜ்ஜியம், ஆனால் அவை இரட்டையை உருவாக்குகின்றன. τ = pE sin θ இருமுனையைப் புலத்தின் திசையில் திருப்புகிறது.')}],
 objectives:[L('Define the dipole moment and give the field on the axial and equatorial lines.','இருமுனைத் திருப்புத்திறனை வரையறுத்து அச்சு, நடுவரைக்கோட்டில் புலத்தைக் கூறுதல்.'),L('Calculate the torque and the potential energy of a dipole in a uniform field.','சீரான புலத்தில் இருமுனையின் திருப்புத்திறன், நிலையாற்றலைக் கணக்கிடுதல்.')],
 quiz:[
  {q:L('At the same large distance, the field on the axial line compared with the equatorial line is:','ஒரே பெரிய தொலைவில் அச்சுக்கோட்டுப் புலம், நடுவரைக்கோட்டுப் புலத்தை விட:'),o:[L('twice as large and in the direction of p','இருமடங்கு, p திசையில்'),L('equal in size','சம அளவு'),L('half as large','பாதி'),L('zero','பூஜ்ஜியம்')],a:0,why:L('Axial 2kp/r³ along p; equatorial kp/r³ opposite to p.','அச்சு 2kp/r³ (p வழி); நடுவரை kp/r³ (p க்கு எதிர்).')},
  {q:L('The torque on a dipole in a uniform field is maximum when θ equals:','சீரான புலத்தில் இருமுனையின் திருப்புத்திறன் பெருமமாகும் θ:'),o:[L('90°','90°'),L('0°','0°'),L('180°','180°'),L('45°','45°')],a:0,why:L('τ = pE sin θ is largest at 90°.','τ = pE sin θ, 90° இல் பெரியது.')},
  {q:L('The net force on a dipole in a uniform electric field is:','சீரான மின்புலத்தில் இருமுனையின் மீது தொகுபயன் விசை:'),o:[L('zero','பூஜ்ஜியம்'),L('qE','qE'),L('2qE','2qE'),L('pE','pE')],a:0,why:L('The forces on +q and −q are equal and opposite.','+q, −q மீதான விசைகள் சமமும் எதிரும்.')}],
 tour:[
  {st:'fields',tag:'real',dur:14,set:{q:5,a:.25,r:1.0},reset:true,t:L('This is an electric dipole: a positive and a negative charge of 5 nanocoulombs, half a metre apart. The dipole moment is p equals 2 q a and it points from the negative to the positive charge.','இது ஒரு மின் இருமுனை: 5 நானோகூலூம் நேர், எதிர் மின்னூட்டங்கள், அரை மீட்டர் இடைவெளியில். இருமுனைத் திருப்புத்திறன் p = 2qa; அது எதிர் மின்னூட்டத்திலிருந்து நேர் மின்னூட்டம் நோக்கி.')},
  {st:'fields',tag:'real',dur:18,set:{r:1.4},reset:true,t:L('The arrows on the axis and on the equator show the field at the same distance. The axial field is twice the equatorial field and points the opposite way. Compare the numbers in the panel with the textbook formulas.','அச்சிலும் நடுவரையிலும் உள்ள அம்புகள் ஒரே தொலைவில் புலத்தைக் காட்டுகின்றன. அச்சுப் புலம் நடுவரைப் புலத்தின் இருமடங்கு; எதிர்த்திசை. பலகையிலுள்ள எண்களைப் பாடநூல் சூத்திரங்களுடன் ஒப்பிடுங்கள்.')},
  {st:'torque',tag:'real',dur:18,set:{E0:2000,th0:90},reset:true,t:L('Now place the dipole in a uniform field. The two forces are equal and opposite so there is no net force, but together they turn the dipole. The torque is p E sin theta. Watch it swing towards the field and settle, where the potential energy is lowest.','இப்போது இருமுனையைச் சீரான புலத்தில் வையுங்கள். இரு விசைகளும் சமமும் எதிரும்; தொகுபயன் இல்லை, ஆனால் சேர்ந்து இருமுனையைத் திருப்புகின்றன. திருப்புத்திறன் pE sin θ. அது புலத்தின் திசையில் ஊசலாடி, நிலையாற்றல் மிகக் குறைவான நிலையில் அமைதியடைவதைப் பாருங்கள்.')},
  {st:'fields',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the charge and the length to explore.','பயணம் முடிந்தது. மின்னூட்டம், நீளத்தை மாற்றி ஆராயுங்கள்.')}],
 build:function(x){var Z=x.S.x;
  x.ch=x.dots('d',2,{geo:'sphL'});x.rod=x.segs('d',2,{geo:'cylM'});x.ch2=x.dots('t',2,{geo:'sphL'});x.rod2=x.segs('t',2,{geo:'cylM'});
  x.A=x.arrows('fld',8);x.TA=x.arrows('torq',24);
  x.lAx=x.live('fld',[0,0,0],function(ta,S){var Z=S.x;return Z.ax?'E = '+K.fmt(Z.ax,'N/C',3):''},{w:.75,W:440,px:30});x.lEq=x.live('fld',[0,0,0],function(ta,S){var Z=S.x;return Z.eq?'E = '+K.fmt(Z.eq,'N/C',3):''},{w:.75,W:440,px:30});
  x.lt=x.live('torq',[C[0],C[1]-.65,C[2]],function(ta,S){var Z=S.x;return Z.th==null?'':'θ = '+(Z.th*180/PI).toFixed(0)+'°   τ = '+K.fmt(Z.tau,'N m',3)},{w:1.1,W:700,px:32});
  x.sd=x.cyls('d',4,{geo:'cylM'});x.sd2=x.cyls('t',2,{geo:'cylM'});
  x.paintTorque=function(){var S=x.S,v=S.vals,Z=S.x,th=Z.th;if(th==null)return;var a=v.a,pd=[Math.cos(th),Math.sin(th),0],p1=add3(C,mul3(pd,a)),p2=sub3(C,mul3(pd,a)),E0=v.E0;
    x.ch2.begin().add(p1,.075,col.red).add(p2,.075,col.blue).end();x.rod2.begin().add(p2,p1,.012,[.8,.8,.85]).end();x.sd2.begin().addAxis([C[0],.8,C[2]],[C[0],C[1]-.06,C[2]],.02,[.75,.75,.8]).end();
    var A=x.TA.begin(),fl=eLen(E0)*.9;[-1.4,-1.05,1.05,1.4].forEach(function(dx){[-.55,0,.55].forEach(function(dy){A.add([C[0]+dx,C[1]+dy,C[2]],[C[0]+dx+.3,C[1]+dy,C[2]],.008,col.cyan,.6)})});
    A.add(p1,add3(p1,[fl,0,0]),.016,col.red);A.add(p2,add3(p2,[-fl,0,0]),.016,col.blue);var s=Math.sin(th);Z.tau=Z.p*E0*s;A.add(C,add3(C,[0,0,-s*.7]),.02,col.yellow);A.end()};},
 reset:function(x){x.S.x.th=null},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,ch=dipCh(v),p=2*v.q*Q_*v.a,a=v.a;Z.p=p;
  var c1=x.ch.begin(),r1=x.rod.begin();c1.add(ch[0].p,.075,col.red).add(ch[1].p,.075,col.blue).end();r1.add(ch[1].p,ch[0].p,.012,[.8,.8,.85]).end();
  var sd=x.sd.begin();ch.forEach(function(c){sd.addAxis([c.p[0],.8,c.p[2]],[c.p[0],c.p[1]-.07,c.p[2]],.012,[.75,.75,.8])});sd.end();
  /* field at four points */
  var r=v.r,P=[[C[0]+r,C[1],C[2]],[C[0]-r,C[1],C[2]],[C[0],C[1],C[2]+r],[C[0],C[1],C[2]-r]],Ar=x.A.begin(),E=P.map(function(q){return ptE(ch,q)});
  P.forEach(function(q,i){var e=E[i];Ar.add(q,add3(q,mul3(unit3(e),eLen(len3(e)))),.016,i<2?col.orange:col.cyan)});Ar.end();
  Z.ax=len3(E[0]);Z.eq=len3(E[2]);Z.axF=2*K0*p*r/Math.pow(r*r-a*a,2);Z.eqF=K0*p/Math.pow(r*r+a*a,1.5);
  x.lAx.pos=[P[0][0]+.1,P[0][1]+.3,P[0][2]];x.lEq.pos=[P[2][0],P[2][1]+.3,P[2][2]+.1];
  if(Z.th==null){Z.th=v.th0*PI/180;Z.om=0}
  x.paintTorque()},
 frame:function(dt,x){var S=x.S,Z=S.x,v=S.vals;if(S.station!==1||Z.th==null)return;
  var p=Z.p,E0=v.E0,w0=2*PI/2.6,I=p*E0/(w0*w0),g=.55*w0,steps=Math.max(1,Math.ceil(dt/.004)),h=dt/steps;
  for(var i=0;i<steps;i++){var al=(-p*E0*Math.sin(Z.th)-g*I*Z.om)/I;Z.om+=al*h;Z.th+=Z.om*h}
  x.paintTorque()},
 readout:function(S,ta,row,x){var v=S.vals,Z=S.x,F=K.fmt;row('Dipole moment p = 2qa','இருமுனைத் திருப்புத்திறன் p = 2qa',F(Z.p,'C m',3),'(1.18)');
  if(S.station===0){row('Axial field (computed)','அச்சுப் புலம் (கணக்கிட்டது)',F(Z.ax,'N/C',3));row('Axial, formula 2kpr/(r²−a²)²','அச்சு, சூத்திரம் 2kpr/(r²−a²)²',F(Z.axF,'N/C',3));
   row('Equatorial field (computed)','நடுவரைப் புலம் (கணக்கிட்டது)',F(Z.eq,'N/C',3));row('Equatorial, formula kp/(r²+a²)^3/2','நடுவரை, சூத்திரம்',F(Z.eqF,'N/C',3));row('Ratio axial / equatorial','விகிதம் அச்சு / நடுவரை',(Z.ax/Z.eq).toFixed(2))}
  else{row('Uniform field E','சீரான புலம் E',F(v.E0,'N/C',3));row('Angle θ now','இப்போதைய கோணம் θ',(Z.th*180/PI).toFixed(0)+'°');row('Torque τ = pE sin θ','திருப்புத்திறன் τ = pE sin θ',F(Z.tau,'N m',3),'(1.22)');row('Maximum torque pE','பெரும திருப்புத்திறன் pE',F(Z.p*v.E0,'N m',3));
   row('Potential energy U = −pE cos θ','நிலையாற்றல் U = −pE cos θ',F(-Z.p*v.E0*Math.cos(Z.th),'J',3),'(1.24)')}}
});

/* ================================================================ MODULE 3: Gauss's law */
function gaussCh(v,st){var ch=[{p:C.slice(),q:v.q1*Q_}];if(st===0&&v.q2!==0)ch.push({p:[C[0]+v.x2,C[1],C[2]],q:v.q2*Q_});return ch}
K.make({id:'m3',unit:1,pages:'pp. 39–41',sections:'1.6',
 title:L('Gauss’s law with a Gaussian surface','காஸ் விதி: காஸியன் பரப்பு'),
 board:['Φ = ∮ E·dA','Φ = Q_enclosed / ε₀','ε₀ = 8.85×10⁻¹² C² N⁻¹ m⁻²','Point charge: E = Q / 4π ε₀ r²'],
 stations:[
  K.st('flux','Flux through a Gaussian sphere','காஸியன் கோளத்தின் வழி பாயம்',['q1','q2','x2','R'],['ch','sph','arr'],{dist:3.2,yaw:.35,pitch:.2}),
  K.st('law','Why E falls as 1/r²','E ஏன் 1/r² ஆகக் குறைகிறது',['q1','R'],['ch','nest'],{dist:3.4,yaw:.3,pitch:.15})],
 params:[K.slider('q1','Charge q₁ (at the centre)','மின்னூட்டம் q₁ (மையத்தில்)',-10,10,1,5,'nC',0),K.slider('q2','Second charge q₂','இரண்டாம் மின்னூட்டம் q₂',-10,10,1,-3,'nC',0),K.slider('x2','Position of q₂ (from the centre)','q₂ இன் இடம் (மையத்திலிருந்து)',-1.5,1.5,.1,.9,'m',1),K.slider('R','Radius of the Gaussian sphere','காஸியன் கோளத்தின் ஆரம்',.3,1.6,.1,.6,'m',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the flux is calculated numerically by adding E·n̂ ΔA over 600 small patches of the sphere using Coulomb’s law for every charge. The result is compared with Q_enclosed/ε₀ (textbook equation for Gauss’s law). They agree whichever way the charges are placed.','உண்மை இயற்பியல்: எல்லா மின்னூட்டங்களுக்கும் கூலூம் விதிப்படி, கோளத்தின் 600 சிறு பகுதிகளில் E·n̂ ΔA ஐக் கூட்டிப் பாயம் எண்ணியலாகக் கணக்கிடப்படுகிறது. முடிவு Q_உள்ளடங்கிய/ε₀ உடன் ஒப்பிடப்படுகிறது. மின்னூட்டங்களை எப்படி வைத்தாலும் அவை ஒத்துப்போகும்.')},
  {k:'illus',t:L('ILLUSTRATIVE: the sphere is a mathematical surface, not a real object. Green arrows show flux going out through the surface, red arrows flux going in; their lengths are compressed.','விளக்கத்திற்காக: கோளம் கணிதப் பரப்பு; உண்மைப் பொருளன்று. பச்சை அம்புகள் வெளியே செல்லும் பாயத்தையும், சிவப்பு அம்புகள் உள்ளே வரும் பாயத்தையும் காட்டுகின்றன; நீளங்கள் அழுத்தப்பட்டவை.')}],
 hotspots:[
  {id:'a',st:['flux','law'],pos:[C[0],C[1]+.55,C[2]],name:L('Gaussian surface','காஸியன் பரப்பு'),text:L('An imaginary closed surface. Gauss’s law says that the total flux through it is the enclosed charge divided by epsilon-zero, whatever the shape of the surface.','கற்பனையான மூடிய பரப்பு. அதன் வழி மொத்தப் பாயம் உள்ளடங்கிய மின்னூட்டத்தை ε₀ ஆல் வகுத்ததாகும்; பரப்பின் வடிவம் எதுவாயினும்.')},
  {id:'b',st:['flux'],pos:[C[0]+1.3,C[1]+.4,C[2]],name:L('Charge outside','வெளியேயுள்ள மின்னூட்டம்'),text:L('A charge outside the surface sends as much flux in as out. It adds nothing to the net flux, though it changes the field at every point.','பரப்புக்கு வெளியேயுள்ள மின்னூட்டம் உள்ளே வரும் அளவு பாயத்தையே வெளியே அனுப்புகிறது. நிகரப் பாயத்தில் ஒன்றும் சேர்க்காது; ஆனால் ஒவ்வொரு புள்ளியிலும் புலத்தை மாற்றும்.')},
  {id:'c',st:['law'],pos:[C[0]+1.0,C[1]+.9,C[2]],name:L('Nested spheres','உள்ளுறை கோளங்கள்'),text:L('Area grows as r squared and the field falls as one over r squared, so the flux through every sphere is the same. That is how Gauss’s law gives Coulomb’s law.','பரப்பு r² ஆக வளர்கிறது; புலம் 1/r² ஆகக் குறைகிறது. எனவே ஒவ்வொரு கோளத்திலும் பாயம் ஒன்றே. இவ்வாறு காஸ் விதி கூலூம் விதியைத் தருகிறது.')}],
 objectives:[L('State Gauss’s law and use it to find the flux through a closed surface.','காஸ் விதியைக் கூறி மூடிய பரப்பின் வழி பாயத்தைக் காணுதல்.'),L('Explain why charges outside a closed surface give zero net flux.','மூடிய பரப்புக்கு வெளியேயுள்ள மின்னூட்டங்கள் ஏன் நிகரப் பாயம் தருவதில்லை என விளக்குதல்.')],
 quiz:[
  {q:L('The flux through a closed surface enclosing a charge of 5 nC is about:','5 nC மின்னூட்டத்தை உள்ளடக்கிய மூடிய பரப்பின் வழி பாயம் ஏறத்தாழ:'),o:[L('565 N m²/C','565 N m²/C'),L('45 N m²/C','45 N m²/C'),L('5 N m²/C','5 N m²/C'),L('0','0')],a:0,why:L('Φ = Q/ε₀ = 5×10⁻⁹ / 8.85×10⁻¹² ≈ 565 N m² C⁻¹.','Φ = Q/ε₀ = 5×10⁻⁹ / 8.85×10⁻¹² ≈ 565 N m² C⁻¹.')},
  {q:L('A charge outside the closed surface changes:','மூடிய பரப்புக்கு வெளியேயுள்ள மின்னூட்டம் மாற்றுவது:'),o:[L('the field at points on the surface, but not the net flux','பரப்பிலுள்ள புள்ளிகளில் புலத்தை, ஆனால் நிகரப் பாயத்தை அல்ல'),L('the net flux','நிகரப் பாயத்தை'),L('nothing at all','எதையுமே இல்லை'),L('the enclosed charge','உள்ளடங்கிய மின்னூட்டத்தை')],a:0,why:L('Its flux enters on one side and leaves on the other.','அதன் பாயம் ஒரு புறம் நுழைந்து மறுபுறம் வெளியேறுகிறது.')},
  {q:L('If the radius of a Gaussian sphere around a point charge is doubled, the flux through it:','புள்ளி மின்னூட்டத்தைச் சுற்றியுள்ள காஸியன் கோளத்தின் ஆரம் இருமடங்கானால் அதன் வழி பாயம்:'),o:[L('stays the same','மாறாது'),L('doubles','இருமடங்காகும்'),L('becomes four times','நான்கு மடங்காகும்'),L('halves','பாதியாகும்')],a:0,why:L('Φ = Q/ε₀ does not depend on r.','Φ = Q/ε₀ r ஐச் சார்ந்ததல்ல.')}],
 tour:[
  {st:'flux',tag:'real',dur:16,set:{q1:5,q2:-3,x2:.9,R:.6},reset:true,t:L('A positive charge of 5 nanocoulombs sits at the centre of an imaginary Gaussian sphere. Green arrows show field passing outwards through the surface. A negative charge of 3 nanocoulombs is outside. Its field enters on one side and leaves on the other. The net flux is 5 nanocoulombs over epsilon-zero.','5 நானோகூலூம் நேர்மின்னூட்டம் கற்பனைக் காஸியன் கோளத்தின் மையத்தில் உள்ளது. பச்சை அம்புகள் பரப்பு வழியே வெளியே செல்லும் புலத்தைக் காட்டுகின்றன. 3 நானோகூலூம் எதிர்மின்னூட்டம் வெளியே உள்ளது; அதன் புலம் ஒரு பக்கம் நுழைந்து மறுபக்கம் வெளியேறுகிறது. நிகரப் பாயம் 5 நானோகூலூம் / ε₀.')},
  {st:'flux',tag:'real',dur:14,set:{R:1.2},reset:true,t:L('Enlarge the sphere so that it also encloses the negative charge. Now the enclosed charge is 2 nanocoulombs, and the flux drops to match. The panel shows the numerical flux and Q over epsilon-zero side by side.','கோளத்தைப் பெரிதாக்கி எதிர்மின்னூட்டத்தையும் உள்ளடக்குங்கள். இப்போது உள்ளடங்கிய மின்னூட்டம் 2 நானோகூலூம்; பாயமும் அதற்கேற்பக் குறைகிறது. எண்ணியல் பாயமும் Q/ε₀ வும் பலகத்தில் அருகருகே உள்ளன.')},
  {st:'law',tag:'real',dur:16,set:{q1:5,R:.5},reset:true,t:L('Three nested spheres of radius r, 2r and 3r around a single charge. The area grows four and nine times, and the field falls to a quarter and a ninth, so the flux through each sphere is exactly the same. Gauss’s law contains Coulomb’s law.','ஒரே மின்னூட்டத்தைச் சுற்றி r, 2r, 3r ஆரங்களில் மூன்று உள்ளுறை கோளங்கள். பரப்பு நான்கு, ஒன்பது மடங்காகிறது; புலம் கால்பங்கு, ஒன்பதில் ஒரு பங்காகிறது; எனவே ஒவ்வொரு கோளத்திலும் பாயம் ஒன்றே. காஸ் விதியில் கூலூம் விதி அடங்கியுள்ளது.')},
  {st:'flux',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Move the second charge in and out of the sphere and watch the flux.','பயணம் முடிந்தது. இரண்டாம் மின்னூட்டத்தைக் கோளத்தின் உள்ளும் வெளியும் நகர்த்திப் பாயத்தைக் கவனியுங்கள்.')}],
 build:function(x){x.c=x.dots('ch',2,{geo:'sphL'});x.sd=x.cyls('ch',2,{geo:'cylM'});x.sp=x.dots('sph',1,{geo:'sphL',blend:true,alpha:.16});x.ar=x.arrows('arr',170);
  x.n1=x.dots('nest',3,{geo:'sphL',blend:true,alpha:.14});x.cl=x.text('ch','q₁','q₁',[0,0,0],{w:.3,px:50,W:180});x.cl2=x.text('ch','q₂','q₂',[0,0,0],{w:.3,px:50,W:180});
  x.live('sph',[C[0],C[1]-.95,C[2]],function(ta,S){var Z=S.x;return Z.Phi==null?'':'Φ = '+Z.Phi.toFixed(0)+' N m²/C   (Q/ε₀ = '+Z.PhiQ.toFixed(0)+')'},{w:1.2,W:760,px:32});
  x.live('nest',[C[0],C[1]-.95,C[2]],function(ta,S){return ta?'3 கோளங்களிலும் பாயம் ஒன்றே':'the same flux through all three spheres'},{w:1.2,W:760,px:32})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,st=S.station,ch=gaussCh(v,st);
  var cc=x.c.begin();ch.forEach(function(c){cc.add(c.p,.07+.012*Math.sqrt(Math.abs(c.q)/Q_),c.q>0?col.red:(c.q<0?col.blue:[.7,.7,.7]))});cc.end();
  var sd=x.sd.begin();ch.forEach(function(c){sd.addAxis([c.p[0],.8,c.p[2]],[c.p[0],c.p[1]-.07,c.p[2]],.012,[.75,.75,.8])});sd.end();
  x.cl.pos=[C[0],C[1]+.22,C[2]];x.cl2.pos=[C[0]+v.x2,C[1]+.22,C[2]];x.cl2.vis=st===0&&v.q2!==0;x.cl._en=x.cl._ta=v.q1>0?'+q₁':'−q₁';x.cl2._en=x.cl2._ta=v.q2>0?'+q₂':'−q₂';
  var R=v.R;x.sp.begin().add(C,R,[.6,.8,1]).end();
  /* numerical flux over N patches */
  var N=600,pts=fib(N),dA=4*PI*R*R/N,phi=0,ar=x.ar.begin(),emax=0,items=[];
  pts.forEach(function(n,i){var p=add3(C,mul3(n,R)),e=ptE(ch,p),f=dot3(e,n);phi+=f*dA;if(i%4===0)items.push([p,n,f])});
  items.forEach(function(it){var l=clamp(.17*Math.log10(1+Math.abs(it[2])/2),.02,.35),dir=it[2]>=0?1:-1,a=add3(it[0],mul3(it[1],-dir*l/2)),b=add3(it[0],mul3(it[1],dir*l/2));ar.add(a,b,.012,dir>0?col.green:col.red)});ar.end();
  var qenc=0;ch.forEach(function(c){if(len3(sub3(c.p,C))<R)qenc+=c.q});Z.Phi=phi;Z.PhiQ=qenc/EPS0;Z.qenc=qenc;Z.R=R;
  var nn=x.n1.begin();[1,2,3].forEach(function(k){nn.add(C,v.R*k*.6,[.5+.15*k,.8-.1*k,1-.1*k])});nn.end();
  /* nested: flux through sphere r, 2r, 3r */
  var rr=v.R,rows=[];[1,2,3].forEach(function(k){var r=rr*k*.6,A=4*PI*r*r,E=K0*v.q1*Q_/(r*r);rows.push({r:r,A:A,E:E,F:E*A})});Z.nest=rows},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;
  if(S.station===0){row('Enclosed charge','உள்ளடங்கிய மின்னூட்டம்',F(Z.qenc,'C',3));row('Flux, computed numerically','பாயம், எண்ணியலாகக் கணக்கிட்டது',Z.Phi.toFixed(1)+' N m²/C','Σ E·ΔA');row('Q_enclosed / ε₀','Q_உள்ளடங்கிய / ε₀',Z.PhiQ.toFixed(1)+' N m²/C','Gauss');
   row('Difference','வேறுபாடு',(Math.abs(Z.Phi-Z.PhiQ)<=.005*Math.max(1,Math.abs(Z.PhiQ)))?(ta?'ஒத்துப்போகிறது (0.5 % க்குள்; k, ε₀ வட்டமாக்கப்பட்டதால் சிறு வேறுபாடு)':'agrees (within 0.5 %; k and ε₀ are rounded constants)'):(Z.Phi-Z.PhiQ).toFixed(1)+' N m²/C')}
  else Z.nest.forEach(function(r,i){row('Sphere '+(i+1)+': r, E, area, E×area','கோளம் '+(i+1)+': r, E, பரப்பு, E×பரப்பு',r.r.toFixed(2)+' m, '+F(r.E,'N/C',3)+', '+r.A.toFixed(2)+' m², '+r.F.toFixed(1)+' N m²/C')})}
});

/* ================================================================ MODULE 4: equipotential landscape */
var M4cfg={single:L('Single positive charge','ஒற்றை நேர்மின்னூட்டம்'),dipole:L('Dipole: +q and −q','இருமுனை: +q, −q'),same:L('Two equal positive charges','இரு சமமான நேர்மின்னூட்டங்கள்'),unequal:L('Unequal: +2q and −q','சமமற்றவை: +2q, −q')};
var TB=[C[0],1.28,C[2]];/* base of terrain */
function m4ch(v){var q=v.q*Q_,h=v.d/2,z=C[2];function P(x){return[C[0]+x,0,z]}
  if(v.cfg==='single')return[{p:P(0),q:q}];if(v.cfg==='dipole')return[{p:P(-h),q:q},{p:P(h),q:-q}];if(v.cfg==='same')return[{p:P(-h),q:q},{p:P(h),q:q}];return[{p:P(-h),q:2*q},{p:P(h),q:-q}]}
function m4V(ch,x,z,eps){var s=0;for(var i=0;i<ch.length;i++){var dx=x-ch[i].p[0],dz=z-ch[i].p[2];s+=K0*ch[i].q/Math.sqrt(dx*dx+dz*dz+eps*eps)}return s}
K.make({id:'m4',unit:1,pages:'pp. 30–32',sections:'1.5',
 title:L('Equipotential landscape','சமமின்னழுத்த நிலப்பரப்பு'),
 board:['V = k q / r','E = − dV/dr','Equipotential ⟂ field line','W = q (V_B − V_A)'],
 stations:[
  K.st('terrain','Potential as a landscape','நிலப்பரப்பாக மின்னழுத்தம்',['cfg','q','d'],['ch','terr','cont'],{dist:3.5,yaw:.3,pitch:.42,target:[C[0],1.3,C[2]]}),
  K.st('ball','A test charge rolls downhill','சோதனை மின்னூட்டம் கீழ்நோக்கி உருள்கிறது',['cfg','q','d','sx','sz'],['ch','terr','cont','ball'],{dist:3.2,yaw:.2,pitch:.5,target:[C[0],1.3,C[2]]})],
 params:[K.choice('cfg','Arrangement of charges','மின்னூட்டங்களின் அமைப்பு',M4cfg,'dipole'),K.slider('q','Charge q','மின்னூட்டம் q',1,10,1,5,'nC',0),K.slider('d','Separation d','இடைவெளி d',.4,1.6,.1,1.0,'m',1),
  K.slider('sx','Start x of test charge','சோதனை மின்னூட்டத்தின் தொடக்க x',-1.3,1.3,.1,-.3,'m',1),K.slider('sz','Start z of test charge','சோதனை மின்னூட்டத்தின் தொடக்க z',-.8,.8,.1,.3,'m',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the height of the surface is the electric potential V = Σ kq/r of the charges, computed exactly. Contour loops are lines of equal V, so they are equipotentials. The test charge follows the true direction of the field E = −dV/dr, which is always at right angles to the contours.','உண்மை இயற்பியல்: பரப்பின் உயரம் மின்னூட்டங்களின் மின்னழுத்தம் V = Σ kq/r; சரியாகக் கணக்கிடப்பட்டது. சுற்றுக்கோடுகள் சம V உள்ள கோடுகள், அதாவது சமமின்னழுத்தக் கோடுகள். சோதனை மின்னூட்டம் புலம் E = −dV/dr இன் உண்மைத் திசையில் செல்கிறது; அது சுற்றுக்கோடுகளுக்கு எப்போதும் செங்குத்து.')},
  {k:'illus',t:L('ILLUSTRATIVE: heights are compressed with a tanh curve so that both tall hills and deep pits fit in the room, and the very top of each hill is slightly rounded (softened) so that it does not become infinite. The test charge moves at a steady slow speed along the field direction, as if in thick oil; a free charge would speed up.','விளக்கத்திற்காக: உயரமான குன்றுகளும் ஆழமான குழிகளும் அறையில் அடங்க உயரங்கள் tanh வளைவால் அழுத்தப்பட்டுள்ளன; குன்றின் உச்சி முடிவிலியாகாமல் சற்றே மழுங்கலாக்கப்பட்டுள்ளது. சோதனை மின்னூட்டம் அடர் எண்ணெயில் போல நிலையான மெதுவேகத்தில் புலத்திசையில் செல்கிறது; தனித்த மின்னூட்டம் வேகமெடுக்கும்.')}],
 hotspots:[
  {id:'a',st:['terrain','ball'],pos:[C[0]-1.4,1.9,C[2]+.5],name:L('Potential hills and pits','மின்னழுத்தக் குன்றுகளும் குழிகளும்'),text:L('Positive charges make hills and negative charges make pits. The height at a place is the potential V there. Work done moving a charge between two places is q times the height difference.','நேர்மின்னூட்டம் குன்றையும் எதிர்மின்னூட்டம் குழியையும் உருவாக்குகிறது. ஓரிடத்தின் உயரமே அங்குள்ள மின்னழுத்தம் V. இரு இடங்களுக்கிடையே மின்னூட்டத்தை நகர்த்தத் தேவையான வேலை q × உயர வேறுபாடு.')},
  {id:'b',st:['terrain','ball'],pos:[C[0]+1.4,1.9,C[2]+.5],name:L('Equipotential contours','சமமின்னழுத்தச் சுற்றுக்கோடுகள்'),text:L('Each loop is at one height, so every point on it has the same potential. No work is needed to move a charge along a loop.','ஒவ்வொரு வளையமும் ஒரே உயரத்தில் உள்ளது; அதன் ஒவ்வொரு புள்ளியிலும் ஒரே மின்னழுத்தம். வளையம் வழியே மின்னூட்டத்தை நகர்த்த வேலை தேவையில்லை.')},
  {id:'c',st:['ball'],pos:[C[0],2.2,C[2]],name:L('Field is the slope','புலம் என்பது சரிவு'),text:L('The field points downhill, in the direction of steepest descent, and its strength is the steepness: E = −dV/dr. That is why the charge crosses every contour at a right angle.','புலம் செங்குத்துச் சரிவுத் திசையில் கீழ்நோக்கி; அதன் வலிமை சரிவின் செங்குத்து: E = −dV/dr. எனவே மின்னூட்டம் ஒவ்வொரு சுற்றுக்கோட்டையும் செங்கோணத்தில் கடக்கிறது.')}],
 objectives:[L('Relate potential, potential difference and work: W = q (V_B − V_A).','மின்னழுத்தம், மின்னழுத்த வேறுபாடு, வேலை ஆகியவற்றைத் தொடர்புபடுத்துதல்: W = q (V_B − V_A).'),L('Explain why equipotentials are perpendicular to field lines.','சமமின்னழுத்தக் கோடுகள் புலக்கோடுகளுக்குச் செங்குத்தாக இருப்பது ஏன் என விளக்குதல்.')],
 quiz:[
  {q:L('Work done in moving a charge along an equipotential surface is:','சமமின்னழுத்தப் பரப்பு வழியே மின்னூட்டத்தை நகர்த்தத் தேவையான வேலை:'),o:[L('zero','பூஜ்ஜியம்'),L('qV','qV'),L('qE','qE'),L('depends on the path','பாதையைப் பொறுத்தது')],a:0,why:L('There is no potential difference along the surface.','பரப்பு வழியே மின்னழுத்த வேறுபாடு இல்லை.')},
  {q:L('The electric field points:','மின்புலம் சுட்டும் திசை:'),o:[L('from high potential to low potential','உயர் மின்னழுத்தத்திலிருந்து குறைந்ததற்கு'),L('from low to high potential','குறைந்ததிலிருந்து உயர்ந்ததற்கு'),L('along an equipotential','சமமின்னழுத்தக் கோடு வழியே'),L('towards a negative potential only','எதிர் மின்னழுத்தம் நோக்கி மட்டும்')],a:0,why:L('E = −dV/dr: the field points in the direction in which V decreases fastest.','E = −dV/dr: V மிக வேகமாகக் குறையும் திசையில் புலம் செல்லும்.')},
  {q:L('The potential at 0.5 m from a 5 nC charge is about:','5 nC மின்னூட்டத்திலிருந்து 0.5 m தொலைவில் மின்னழுத்தம் ஏறத்தாழ:'),o:[L('90 V','90 V'),L('180 V','180 V'),L('45 V','45 V'),L('9 V','9 V')],a:0,why:L('V = kq/r = 9×10⁹ × 5×10⁻⁹ / 0.5 = 90 V.','V = kq/r = 9×10⁹ × 5×10⁻⁹ / 0.5 = 90 V.')}],
 tour:[
  {st:'terrain',tag:'real',dur:14,set:{cfg:'single',q:5,d:1},reset:true,t:L('The height of this landscape is the electric potential. A single positive charge makes a hill. Each ring is a contour at one height, so it is an equipotential. Potential at 0.5 metres from a 5 nanocoulomb charge is 90 volts.','இந்த நிலப்பரப்பின் உயரம் மின்னழுத்தம். ஒற்றை நேர்மின்னூட்டம் குன்றை உருவாக்குகிறது. ஒவ்வொரு வளையமும் ஒரே உயரத்திலுள்ள சுற்றுக்கோடு; எனவே அது சமமின்னழுத்தக் கோடு. 5 நானோகூலூம் மின்னூட்டத்திலிருந்து 0.5 மீட்டரில் மின்னழுத்தம் 90 வோல்ட்.')},
  {st:'terrain',tag:'real',dur:14,set:{cfg:'dipole',q:5,d:1},reset:true,t:L('A dipole gives a hill and a pit side by side. The contour of zero potential lies exactly midway. Look at how the contours crowd together where the slope is steep: that is where the field is strong.','இருமுனை அருகருகே குன்றையும் குழியையும் தருகிறது. பூஜ்ஜிய மின்னழுத்தச் சுற்றுக்கோடு சரியாக நடுவில் உள்ளது. சரிவு செங்குத்தாக உள்ள இடத்தில் சுற்றுக்கோடுகள் நெருங்குவதைப் பாருங்கள்: அங்கு புலம் வலிது.')},
  {st:'ball',tag:'real',dur:20,set:{cfg:'dipole',q:5,d:1,sx:-.3,sz:.3},reset:true,t:L('Release a positive test charge. It moves downhill, along the field line, from the hill to the pit. Notice that it always crosses the contours at a right angle. The field is the slope of the potential.','நேர்ச் சோதனை மின்னூட்டத்தை விடுங்கள். அது குன்றிலிருந்து குழிக்கு, புலக்கோடு வழியே, கீழ்நோக்கிச் செல்கிறது. அது சுற்றுக்கோடுகளை எப்போதும் செங்கோணத்தில் கடப்பதைக் கவனியுங்கள். புலம் என்பது மின்னழுத்தத்தின் சரிவு.')},
  {st:'terrain',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Try two equal positive charges and look for the flat saddle between the hills.','பயணம் முடிந்தது. இரு சம நேர்மின்னூட்டங்களை முயன்று குன்றுகளுக்கிடையே உள்ள தட்டையான சேணத்தைத் தேடுங்கள்.')}],
 build:function(x){x.c=x.dots('ch',2,{geo:'sphL'});x.cols=x.boxes('terr',460,{geo:'box'});x.cont=x.segs('cont',1800,{geo:'cylG'});x.ball=x.dots('ball',2,{geo:'sph'});x.bt=x.segs('ball',420,{geo:'cylG',blend:true,alpha:.7});x.ba=x.arrows('ball',2);
  x.plate=x.static('terr',function(m,mat){m.box(V.mul(V.mtr(TB[0],TB[1]-.01,TB[2]),V.msc(2.85,.02,1.85)),[.12,.16,.22],mat(.2,30))});
  x.live('terr',[C[0],TB[1]-.35,C[2]+1.0],function(ta,S){return ta?'நிலப்பரப்பு: உயரம் ∝ மின்னழுத்தம் (அழுத்தப்பட்டது)':'height ∝ potential (compressed)'},{w:1.3,W:800,px:30});
  x.bl=x.live('ball',[0,0,0],function(ta,S){var Z=S.x;return Z.bV==null?'':'V = '+K.fmt(Z.bV,'V',3)+'   E = '+K.fmt(Z.bE,'N/C',3)},{w:1.1,W:700,px:30});
  x.field={}},
 reset:function(x){x.S.x.bp=null},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,ch=x.chg=m4ch(v),eps=.12,nx=24,nz=16,dx=2.8/nx,dz=1.8/nz,V0=K0*v.q*Q_/.5,Hh=.5;
  x.eps=eps;x.V0=V0;x.Hh=Hh;var cc=x.c.begin();ch.forEach(function(c){var h=Hh*Math.tanh(m4V(ch,c.p[0],c.p[2],eps)/V0*.5);cc.add([c.p[0],TB[1]+h+.0,c.p[2]],.06,c.q>0?col.red:col.blue)});cc.end();
  var bx=x.cols.begin();for(var i=0;i<nx;i++)for(var j=0;j<nz;j++){var px=C[0]-1.4+(i+.5)*dx,pz=C[2]-.9+(j+.5)*dz,Vv=m4V(ch,px,pz,eps),h=Hh*Math.tanh(Vv/V0*.5),hh=Math.abs(h)<.01?.01:Math.abs(h);
    bx.add([px,TB[1]+h/2,pz],[dx*.9,hh,dz*.9],heat(.5+.5*Math.tanh(Vv/V0*.5)),.95)}bx.end();
  /* contours by marching squares on a finer grid */
  var gx=56,gz=36,fx=2.8/gx,fz=1.8/gz,G=[],ix,jz;for(ix=0;ix<=gx;ix++){G[ix]=[];for(jz=0;jz<=gz;jz++)G[ix][jz]=m4V(ch,C[0]-1.4+ix*fx,C[2]-.9+jz*fz,eps)}
  var levels=[-4,-2,-1,-.5,.5,1,2,4].map(function(k){return k*V0*.5}),cs=x.cont.begin();if(v.cfg==='dipole'||v.cfg==='unequal')levels.push(0);
  levels.forEach(function(L0){var h=Hh*Math.tanh(L0/V0*.5)+TB[1];
    for(ix=0;ix<gx;ix++)for(jz=0;jz<gz;jz++){var a=G[ix][jz]-L0,b=G[ix+1][jz]-L0,c=G[ix+1][jz+1]-L0,d=G[ix][jz+1]-L0,pts=[];
      function cr(p0,p1,v0,v1){var t=v0/(v0-v1);return[p0[0]+t*(p1[0]-p0[0]),p0[1]+t*(p1[1]-p0[1])]}
      var A=[C[0]-1.4+ix*fx,C[2]-.9+jz*fz],B=[A[0]+fx,A[1]],Cc=[A[0]+fx,A[1]+fz],D=[A[0],A[1]+fz];
      if((a>0)!==(b>0))pts.push(cr(A,B,a,b));if((b>0)!==(c>0))pts.push(cr(B,Cc,b,c));if((c>0)!==(d>0))pts.push(cr(Cc,D,c,d));if((d>0)!==(a>0))pts.push(cr(D,A,d,a));
      if(pts.length>=2)cs.add([pts[0][0],h+.004,pts[0][1]],[pts[1][0],h+.004,pts[1][1]],.006,[1,1,1],.9)}});cs.end();
  var Pbase=v.sx;Z.bp=null;x.bt.begin().end()},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,ch=x.chg;if(S.station!==1||!ch)return;var eps=x.eps,V0=x.V0,Hh=x.Hh;
  if(!Z.bp){Z.bp=[C[0]+v.sx,C[2]+v.sz];Z.trail=[];Z.hold=0}
  if(Z.hold>0){Z.hold-=dt}else{var step=.3*dt,h=.01,gxv=(m4V(ch,Z.bp[0]+h,Z.bp[1],eps)-m4V(ch,Z.bp[0]-h,Z.bp[1],eps))/(2*h),gzv=(m4V(ch,Z.bp[0],Z.bp[1]+h,eps)-m4V(ch,Z.bp[0],Z.bp[1]-h,eps))/(2*h),g=Math.hypot(gxv,gzv)+1e-12;
    Z.bp[0]+=-gxv/g*step;Z.bp[1]+=-gzv/g*step;var nearNeg=ch.some(function(c){return c.q<0&&Math.hypot(Z.bp[0]-c.p[0],Z.bp[1]-c.p[2])<.1}),out=Math.abs(Z.bp[0]-C[0])>1.4||Math.abs(Z.bp[1]-C[2])>.9;
    if(nearNeg||out||Z.trail.length>380){Z.hold=1.2;Z.endAt=true}}
  var Vv=m4V(ch,Z.bp[0],Z.bp[1],eps),hh=Hh*Math.tanh(Vv/V0*.5),P=[Z.bp[0],TB[1]+hh+.05,Z.bp[1]];
  if(!Z.hold||Z.hold<=0){Z.trail.push(P);if(Z.trail.length>380)Z.trail.shift()}
  if(Z.hold>0&&Z.hold<=0)Z.hold=0;
  if(Z.hold<=0&&Z.endAt){Z.endAt=false;Z.bp=[C[0]+v.sx,C[1]*0+C[2]+v.sz];Z.trail=[]}
  x.ball.begin().add(P,.05,col.green).end();var tb=x.bt.begin();for(var i=0;i<Z.trail.length-1&&i<418;i++)tb.add(Z.trail[i],Z.trail[i+1],.008,col.green,.8);tb.end();
  var h2=.01,gx2=(m4V(ch,Z.bp[0]+h2,Z.bp[1],eps)-m4V(ch,Z.bp[0]-h2,Z.bp[1],eps))/(2*h2),gz2=(m4V(ch,Z.bp[0],Z.bp[1]+h2,eps)-m4V(ch,Z.bp[0],Z.bp[1]-h2,eps))/(2*h2);
  Z.bV=Vv;Z.bE=Math.hypot(gx2,gz2);x.bl.pos=[P[0],P[1]+.3,P[2]]},
 readout:function(S,ta,row,x){var v=S.vals,Z=S.x,F=K.fmt;row('Potential unit scale V₀ = kq/0.5 m','மின்னழுத்த அளவுகோல் V₀ = kq/0.5 m',F(x.V0,'V',3),'V = kq/r');
  if(S.station===0){row('Contour levels','சுற்றுக்கோட்டு மட்டங்கள்',ta?'±0.25, ±0.5, ±1, ±2 × V₀ (இருமுனையில் 0 உம்)':'±0.25, ±0.5, ±1, ±2 × V₀ (and 0 for a dipole)')}
  else if(Z.bV!=null){row('Potential at the test charge','சோதனை மின்னூட்டத்தின் இடத்தில் மின்னழுத்தம்',F(Z.bV,'V',3));row('Field strength there (−dV/dr)','அங்குப் புல வலிமை (−dV/dr)',F(Z.bE,'N/C',3),'E = −dV/dr');row('Angle between path and contour','பாதைக்கும் சுற்றுக்கோட்டுக்கும் இடையே கோணம்','90°')}}
});
})();

/* VR modules 5, 6, 7 (capacitor and dielectric; drift velocity; magnetic fields of currents). */
(function(){
var K=SBVR.kit,L=K.L,V=SBVR.math,C=K.C,col=K.col,PI=Math.PI,H=K.h,add3=H.add3,sub3=H.sub3,mul3=H.mul3,len3=H.len3,unit3=H.unit3,dot3=H.dot3,cross3=H.cross3,clamp=H.clamp,heat=H.heat,EPS0=H.EPS0;
function rnd(){return Math.random()}

/* ================================================================ MODULE 5: capacitor and dielectric */
var CP={x0:C[0]-.62,x1:C[0]+.62,y0:1.05,y1:2.05,hz:.55};
K.make({id:'m5',unit:1,pages:'pp. 53–60',sections:'1.8',
 title:L('Inside a capacitor and a dielectric','மின்தேக்கி மற்றும் மின்கடத்தாப் பொருளின் உள்ளே'),
 board:['C = ε₀ A / d','With dielectric: C = κ ε₀ A / d','U = ½ C V² = ½ Q² / C','E = E₀ / κ  (Q constant)'],
 stations:[
  K.st('cap','Parallel plate capacitor','இணைத் தகடு மின்தேக்கி',['V','d','A'],['p','free'],{dist:3.4,yaw:.45,pitch:.15,target:[C[0],1.55,C[2]]}),
  K.st('diel','Inserting a dielectric slab','மின்கடத்தாப் பலகையைச் செருகுதல்',['mode','kap','ins','V'],['p','free','slab'],{dist:3.4,yaw:.45,pitch:.15,target:[C[0],1.55,C[2]]})],
 params:[K.slider('V','Battery voltage','மின்கலன் மின்னழுத்தம்',2,20,1,10,'V',0),K.slider('d','Plate separation d','தகடுகளின் இடைவெளி d',.5,4,.5,1,'mm',1),K.slider('A','Plate area A','தகட்டுப் பரப்பு A',50,400,50,100,'cm²',0),
  K.choice('mode','Battery','மின்கலன்',{conn:L('Connected (V stays constant)','இணைந்துள்ளது (V மாறாது)'),disc:L('Disconnected (Q stays constant)','துண்டிக்கப்பட்டது (Q மாறாது)')},'disc'),K.slider('kap','Dielectric constant κ','மின்காப்பு மாறிலி κ',1,10,.5,5,'',1),K.slider('ins','Slab inserted','செருகிய அளவு',0,1,.1,1,'',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: C = κε₀A/d (equation 1.94), U = ½CV², and the two cases of textbook Table 1.2 (battery connected or disconnected) are calculated exactly. A partly inserted slab is treated as two capacitors in parallel (an extension of the textbook).','உண்மை இயற்பியல்: C = κε₀A/d (சமன்பாடு 1.94), U = ½CV², பாடநூல் அட்டவணை 1.2 இன் இரு நிலைகள் (மின்கலன் இணைப்பு / துண்டிப்பு) சரியாகக் கணக்கிடப்படுகின்றன. பகுதி செருகிய பலகை இணை இணைப்பிலுள்ள இரு மின்தேக்கிகளாகக் கொள்ளப்படுகிறது (பாடநூலுக்கு அப்பால்).')},
  {k:'illus',t:L('ILLUSTRATIVE: the plates are drawn about 0.6 m apart so that you can see inside; a real gap is a few millimetres. The number of charges shown on a plate follows the real charge density, but the individual charges and the molecules are only a picture. Molecules are drawn as small positive and negative dots pulled apart by the field.','விளக்கத்திற்காக: உள்ளே காண தகடுகள் ஏறத்தாழ 0.6 m இடைவெளியில் வரையப்பட்டுள்ளன; உண்மையான இடைவெளி சில மில்லிமீட்டர். தகட்டிலுள்ள மின்னூட்டங்களின் எண்ணிக்கை உண்மை மின்னூட்ட அடர்த்தியைப் பின்பற்றுகிறது; ஆனால் தனித்தனி மின்னூட்டங்களும் மூலக்கூறுகளும் படம் மட்டுமே. மூலக்கூறுகள் புலத்தால் பிரிக்கப்பட்ட சிறு நேர், எதிர்ப் புள்ளிகளாக வரையப்பட்டுள்ளன.')}],
 hotspots:[
  {id:'a',st:['cap','diel'],pos:[CP.x0,CP.y1+.1,C[2]],name:L('Positive plate','நேர்த் தகடு'),text:L('The plate connected to the positive terminal holds charge +Q. The other plate holds −Q. The field between them is uniform, E = V/d.','நேர் முனையுடன் இணைந்த தகடு +Q மின்னூட்டம் கொண்டது; மற்றது −Q. இடையிலான புலம் சீரானது, E = V/d.')},
  {id:'b',st:['cap','diel'],pos:[C[0],CP.y1+.2,C[2]],name:L('Electric field','மின்புலம்'),text:L('The arrows show the field between the plates. Watch them change when the dielectric goes in.','அம்புகள் தகடுகளுக்கிடையே புலத்தைக் காட்டுகின்றன. மின்கடத்தாப் பொருள் நுழையும்போது அவை மாறுவதைப் பாருங்கள்.')},
  {id:'c',st:['diel'],pos:[C[0],CP.y0-.1,C[2]+.45],name:L('Polarised molecules','முனைவுற்ற மூலக்கூறுகள்'),text:L('In the field the positive and negative charges of each molecule shift slightly apart. Opposite surface charges appear on the slab, which weaken the field inside (textbook section 1.8.4).','புலத்தில் ஒவ்வொரு மூலக்கூறின் நேர், எதிர் மின்னூட்டங்கள் சிறிதே விலகுகின்றன. பலகையின் பரப்புகளில் எதிர் மின்னூட்டங்கள் தோன்றி உள்ளே புலத்தைக் குறைக்கின்றன (பாடநூல் 1.8.4).')}],
 objectives:[L('Use C = κε₀A/d and describe the effect of a dielectric on Q, V, E, C and U.','C = κε₀A/d ஐப் பயன்படுத்தி, மின்கடத்தாப் பொருள் Q, V, E, C, U மீது ஏற்படுத்தும் விளைவை விவரித்தல்.'),L('Explain polarisation and induced surface charge.','முனைவாக்கத்தையும் தூண்டப்பட்ட பரப்பு மின்னூட்டத்தையும் விளக்குதல்.')],
 quiz:[
  {q:L('A charged capacitor is disconnected from the battery and a dielectric slab (κ = 5) is inserted. The voltage across it:','மின்னேற்றிய மின்தேக்கி மின்கலனிலிருந்து துண்டிக்கப்பட்டு κ = 5 மின்கடத்தாப் பலகை செருகப்பட்டால் அதன் மின்னழுத்தம்:'),o:[L('falls to one fifth','ஐந்தில் ஒரு பங்காகக் குறையும்'),L('rises five times','ஐந்து மடங்காகும்'),L('stays the same','மாறாது'),L('becomes zero','பூஜ்ஜியமாகும்')],a:0,why:L('Q is constant and C becomes 5 times larger, so V = Q/C falls to one fifth.','Q மாறாது; C ஐந்து மடங்காகிறது; எனவே V = Q/C ஐந்தில் ஒன்றாகும்.')},
  {q:L('If the battery stays connected while the dielectric is inserted, which quantity stays constant?','மின்கலன் இணைந்தபடியே மின்கடத்தாப் பொருளைச் செருகினால் மாறாத அளவு எது?'),o:[L('voltage V','மின்னழுத்தம் V'),L('charge Q','மின்னூட்டம் Q'),L('energy U','ஆற்றல் U'),L('capacitance C','மின்தேக்குத்திறன் C')],a:0,why:L('The battery holds V constant; the charge increases.','மின்கலன் V ஐ மாறாமல் வைக்கிறது; மின்னூட்டம் அதிகரிக்கிறது.')},
  {q:L('A 100 cm² plate capacitor with a gap of 1 mm in air has a capacitance of about:','காற்றில் 100 cm² தகடும் 1 mm இடைவெளியும் உள்ள மின்தேக்கியின் மின்தேக்குத்திறன் ஏறத்தாழ:'),o:[L('89 pF','89 pF'),L('8.9 nF','8.9 nF'),L('0.89 pF','0.89 pF'),L('89 µF','89 µF')],a:0,why:L('C = ε₀A/d = 8.85×10⁻¹² × 0.01 / 0.001 = 8.85×10⁻¹¹ F.','C = ε₀A/d = 8.85×10⁻¹² × 0.01 / 0.001 = 8.85×10⁻¹¹ F.')}],
 tour:[
  {st:'cap',tag:'real',dur:16,set:{V:10,d:1,A:100,ins:0},reset:true,t:L('A parallel plate capacitor: two plates, a battery of 10 volts, and a gap of one millimetre. The field between the plates is uniform and equals V over d. The plate charge, shown by the dots, is Q equals C V.','இணைத் தகடு மின்தேக்கி: இரு தகடுகள், 10 வோல்ட் மின்கலன், ஒரு மில்லிமீட்டர் இடைவெளி. தகடுகளுக்கிடையே புலம் சீரானது; V/d க்குச் சமம். புள்ளிகள் காட்டும் தகட்டு மின்னூட்டம் Q = CV.')},
  {st:'diel',tag:'real',dur:20,set:{mode:'disc',kap:5,ins:1,V:10},reset:true,t:L('Now the battery is disconnected and a dielectric of constant 5 is slid in. The molecules polarise. Opposite charges appear on the slab surfaces and weaken the field to one fifth. The charge Q is the same, so the voltage also falls to one fifth and the capacitance rises five times, as in the first row of Table 1.2.','இப்போது மின்கலன் துண்டிக்கப்பட்டு மாறிலி 5 உள்ள மின்கடத்தாப் பொருள் செருகப்படுகிறது. மூலக்கூறுகள் முனைவுறுகின்றன. பலகைப் பரப்புகளில் எதிர் மின்னூட்டங்கள் தோன்றி புலத்தை ஐந்தில் ஒன்றாகக் குறைக்கின்றன. Q மாறாததால் மின்னழுத்தமும் ஐந்தில் ஒன்றாகி, மின்தேக்குத்திறன் ஐந்து மடங்காகிறது; அட்டவணை 1.2 இன் முதல் வரிசை.')},
  {st:'diel',tag:'real',dur:18,set:{mode:'conn',kap:5,ins:1,V:10},reset:true,t:L('Now keep the battery connected. The voltage is held at 10 volts, so the field is unchanged, but the capacitance is five times larger and the battery supplies five times the charge. This is the second row of Table 1.2.','இப்போது மின்கலனை இணைத்தே வைக்கிறோம். மின்னழுத்தம் 10 வோல்ட்டில் நிற்பதால் புலம் மாறாது; ஆனால் மின்தேக்குத்திறன் ஐந்து மடங்கு; மின்கலன் ஐந்து மடங்கு மின்னூட்டம் தருகிறது. இது அட்டவணை 1.2 இன் இரண்டாம் வரிசை.')},
  {st:'diel',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Slide the slab part way in and change κ.','பயணம் முடிந்தது. பலகையைப் பாதியளவு செருகி κ ஐ மாற்றுங்கள்.')}],
 build:function(x){var cz=C[2],g=x.S.x;
  x.plates=x.static('p',function(m,mat){m.box(V.mul(V.mtr(CP.x0-.02,(CP.y0+CP.y1)/2,cz),V.msc(.04,CP.y1-CP.y0,CP.hz*2)),[.78,.8,.85],mat(.9,80));m.box(V.mul(V.mtr(CP.x1+.02,(CP.y0+CP.y1)/2,cz),V.msc(.04,CP.y1-CP.y0,CP.hz*2)),[.78,.8,.85],mat(.9,80));
    m.box(V.mul(V.mtr(C[0],.93,cz),V.msc(1.5,.12,1.4)),[.2,.22,.26],mat(0,30))});
  x.slabI=x.boxes('slab',1,{geo:'box',blend:true,alpha:.45});x.free=x.dots('free',240,{geo:'sph'});x.mol=x.dots('slab',160,{geo:'sph'});x.mol2=x.dots('slab',160,{geo:'sph'});x.bnd=x.dots('slab',60,{geo:'sph'});
  x.Ea=x.arrows('free',30);x.live('free',[C[0],CP.y1+.5,cz],function(ta,S){var Z=S.x;return Z.V==null?'':'V = '+Z.V.toFixed(2)+' V   E = '+K.fmt(Z.E,'V/m',3)+'   Q = '+K.fmt(Z.Q,'C',3)},{w:1.3,W:820,px:30})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,st=S.station,f=st===0?0:v.ins,kap=st===0?1:v.kap,A=v.A*1e-4,d=v.d*1e-3,C0=EPS0*A/d,Cn=C0*((1-f)+kap*f),Q0=C0*v.V,mode=st===0?'conn':v.mode,Vv,Q;
  if(mode==='conn'){Vv=v.V;Q=Cn*v.V}else{Q=Q0;Vv=Q0/Cn}
  var E=Vv/d,U=.5*Cn*Vv*Vv,U0=.5*C0*v.V*v.V;Object.assign(Z,{V:Vv,Q:Q,E:E,C0:C0,C:Cn,U:U,U0:U0,f:f,kap:kap,mode:mode,Q0:Q0,E0:v.V/d});
  /* slab: occupies the lower fraction f of the height */
  var H0=CP.y1-CP.y0,sh=H0*f,sb=x.slabI.begin();if(f>0)sb.add([C[0],CP.y0+sh/2,C[2]],[CP.x1-CP.x0,sh,CP.hz*2],[.55,.8,.95],.5);sb.end();
  /* free charge on plates: dots per cell follow sigma */
  var sigRef=EPS0*v.V/d,fr=x.free.begin(),ny=8,nz=5,sAir=EPS0*E,sDie=kap*EPS0*E;
  for(var j=0;j<ny;j++){var yy=CP.y0+(j+.5)*H0/ny,inSlab=(yy<CP.y0+sh);var sg=inSlab?sDie:sAir,n=clamp(Math.round(sg/sigRef*1.2),1,5);
    for(var k=0;k<nz;k++)for(var m=0;m<n;m++){var zz=C[2]-CP.hz+(k+.5)*2*CP.hz/nz+(m-(n-1)/2)*.04;fr.add([CP.x0+.03,yy,zz],.02,col.red);fr.add([CP.x1-.03,yy,zz],.02,col.blue)}}fr.end();
  /* molecules in slab and bound charges */
  var ml=x.mol.begin(),ml2=x.mol2.begin(),bd=x.bnd.begin();
  if(f>0){var P=clamp((kap-1)*E/3e4,0,1.5),sft=.075*Math.tanh(P);for(var jj=0;jj<7;jj++){var y2=CP.y0+(jj+.5)*sh/7;for(var ii=0;ii<4;ii++)for(var kk=0;kk<3;kk++){var xx=CP.x0+.12+(ii+.5)*(CP.x1-CP.x0-.24)/4,zz2=C[2]-CP.hz+.12+(kk+.5)*(2*CP.hz-.24)/3;
      ml.add([xx+sft,y2,zz2],.028,col.red);ml2.add([xx-sft,y2,zz2],.028,col.blue)}}
    var nb=Math.round(clamp((1-1/kap)*5.5,0,5.5));for(var q=0;q<7;q++){var yb=CP.y0+(q+.5)*sh/7;for(var r=0;r<nb;r++){var zb=C[2]-CP.hz+(r+.5)*2*CP.hz/Math.max(1,nb);bd.add([CP.x0+.075,yb,zb],.016,col.blue);bd.add([CP.x1-.075,yb,zb],.016,col.red)}}}
  ml.end();ml2.end();bd.end();
  /* field arrows between the plates: length from E */
  var ea=x.Ea.begin(),Ln=clamp(.15*Math.log10(1+E/200),.06,.5);for(var a=0;a<5;a++)for(var b=0;b<3;b++){var ya=CP.y0+(a+.5)*H0/5,za=C[2]-.35+b*.35,ya_in=ya<CP.y0+sh;
    var xc=C[0]+(b-1)*0.04;ea.add([xc-Ln/2,ya,za+.0],[xc+Ln/2,ya,za],.012,ya_in?col.cyan:col.yellow,.9)}ea.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;row('Capacitance without dielectric C₀ = ε₀A/d','மின்கடத்தாப் பொருளின்றி C₀ = ε₀A/d',F(Z.C0,'F',3),'(1.84)');
  if(Z.f>0){row('Capacitance with the slab C','பலகையுடன் C',F(Z.C,'F',3)+(Z.f>=1?' = κC₀':''),'(1.94)')}
  row('Voltage V','மின்னழுத்தம் V',Z.V.toFixed(2)+' V');row('Charge Q = CV','மின்னூட்டம் Q = CV',F(Z.Q,'C',3));row('Field E = V/d','புலம் E = V/d',F(Z.E,'V/m',3));row('Energy U','ஆற்றல் U',F(Z.U,'J',3),'½CV²');
  if(Z.f>0){var m=Z.mode==='conn';row('Table 1.2 case','அட்டவணை 1.2 நிலை',m?(ta?'மின்கலன் இணைப்பு: Q அதிகரிக்கிறது, V மாறாது, E மாறாது, C அதிகரிக்கிறது, U அதிகரிக்கிறது':'Battery connected: Q up, V constant, E constant, C up, U up'):(ta?'மின்கலன் துண்டிப்பு: Q மாறாது, V குறைகிறது, E குறைகிறது, C அதிகரிக்கிறது, U குறைகிறது':'Battery disconnected: Q constant, V down, E down, C up, U down'))}}
});

/* ================================================================ MODULE 6: drift velocity */
var WB={x0:C[0]-1.3,x1:C[0]+1.3,y0:1.15,y1:1.95,hz:.4};
K.make({id:'m6',unit:2,pages:'pp. 83–88',sections:'2.1',
 title:L('Drift velocity inside a wire','கம்பியின் உள்ளே இழுப்பு வேகம்'),
 board:['I = n e A v_d','v_d = e τ E / m = μ E','J = I / A = n e v_d','Example 2.3: I = 0.2 A, A = 0.5 mm²'],
 stations:[
  K.st('wire','Electrons in a copper wire','செப்புக் கம்பியில் எலக்ட்ரான்கள்',['I','Aw','n'],['w','e'],{dist:3.2,yaw:.35,pitch:.2,target:[C[0],1.55,C[2]]}),
  K.st('count','How many electrons pass per second','ஒரு வினாடியில் கடக்கும் எலக்ட்ரான்கள்',['I','Aw','n'],['w','e','plane'],{dist:2.6,yaw:.7,pitch:.15,target:[C[0],1.55,C[2]]})],
 params:[K.slider('I','Current I','மின்னோட்டம் I',.1,10,.1,.2,'A',1),K.slider('Aw','Cross-section A','குறுக்குவெட்டுப் பரப்பு A',.2,4,.1,.5,'mm²',1),K.slider('n','Free electron density n','கட்டற்ற எலக்ட்ரான் அடர்த்தி n',1,10,.1,8.4,'×10²⁸ m⁻³',1)],
 presets:{ex23:{I:.2,Aw:.5,n:8.4}},
 stationPresets:function(id,ta){return[{id:'ex23',text:ta?'பாடநூல் எடுத்துக்காட்டு 2.3':'Textbook Example 2.3'},{id:'rst',text:ta?'மீண்டும் தொடங்கு':'Restart'}]},
 legend:[{k:'real',t:L('REAL physics: the drift velocity v_d = I/(nAe) and the number of electrons per second I/e are exact, using e = 1.6×10⁻¹⁹ C and the textbook value n = 8.4×10²⁸ m⁻³ for copper (Example 2.3). The electrons move in the Drude picture: random zig-zag motion between collisions with the lattice ions, plus acceleration −eE/m between collisions.','உண்மை இயற்பியல்: இழுப்பு வேகம் v_d = I/(nAe), ஒரு வினாடியில் கடக்கும் எலக்ட்ரான்கள் I/e ஆகியவை e = 1.6×10⁻¹⁹ C மற்றும் தாமிரத்துக்கான பாடநூல் மதிப்பு n = 8.4×10²⁸ m⁻³ கொண்டு சரியாகக் கணக்கிடப்படுகின்றன (எடுத்துக்காட்டு 2.3). எலக்ட்ரான்கள் டிரூட் படத்தில் இயங்குகின்றன: அயனிகளுடன் மோதல்களுக்கிடையே தற்செயல் நெளிவு இயக்கம், மோதல்களுக்கிடையே −eE/m முடுக்கம்.')},
  {k:'illus',t:L('ILLUSTRATIVE and EXAGGERATED: the real drift velocity is about 30 micrometres per second, a hundred billion times slower than the random speeds of the electrons (about 10⁵ m/s). To make the drift visible the picture shows it exaggerated by the factor given in the panel. The wire piece is magnified; only a few electrons and ions are drawn.','விளக்கத்திற்காகவும் மிகைப்படுத்தப்பட்டும்: உண்மை இழுப்பு வேகம் ஏறத்தாழ வினாடிக்கு 30 மைக்ரோமீட்டர்; அது எலக்ட்ரான்களின் தற்செயல் வேகங்களை (சுமார் 10⁵ m/s) விட நூறு பில்லியன் மடங்கு குறைவு. இழுப்பைக் காணும்படி படத்தில் பலகையில் தரப்பட்டுள்ள காரணியால் மிகைப்படுத்திக் காட்டப்படுகிறது. கம்பித் துண்டு பெரிதாக்கப்பட்டுள்ளது; சில எலக்ட்ரான்களும் அயனிகளுமே வரையப்பட்டுள்ளன.')}],
 hotspots:[
  {id:'a',st:['wire','count'],pos:[C[0]-1.4,1.95,C[2]],name:L('Copper ions','தாமிர அயனிகள்'),text:L('The grey balls are the fixed positive ions of the copper lattice. They only vibrate. The free electrons collide with them.','சாம்பல் பந்துகள் தாமிரப் படிகத்தின் நிலையான நேர் அயனிகள். அவை அதிர்வு மட்டுமே செய்கின்றன. கட்டற்ற எலக்ட்ரான்கள் அவற்றுடன் மோதுகின்றன.')},
  {id:'b',st:['wire','count'],pos:[C[0],2.15,C[2]],name:L('Free electrons','கட்டற்ற எலக்ட்ரான்கள்'),text:L('Free electrons move randomly and fast, changing direction at every collision. The electric field adds a small push, so on average they drift against the field.','கட்டற்ற எலக்ட்ரான்கள் தற்செயலாகவும் வேகமாகவும் இயங்கி ஒவ்வொரு மோதலிலும் திசை மாறுகின்றன. மின்புலம் சிறு தள்ளலைச் சேர்ப்பதால் சராசரியாக அவை புலத்துக்கு எதிராக இழுக்கப்படுகின்றன.')},
  {id:'c',st:['count'],pos:[C[0],1.15,C[2]+.5],name:L('A cross-section','குறுக்குவெட்டு'),text:L('Every second I divided by e electrons cross this section. Even a small current needs a huge number of electrons.','ஒவ்வொரு வினாடியும் I/e எலக்ட்ரான்கள் இந்தக் குறுக்குவெட்டைக் கடக்கின்றன. சிறிய மின்னோட்டத்துக்கும் மிகப் பெரிய எண்ணிக்கை தேவை.')}],
 objectives:[L('Explain drift velocity and mean free time, and use I = nAev_d.','இழுப்பு வேகம், சராசரி மோதல் நேரம் ஆகியவற்றை விளக்கி I = nAev_d ஐப் பயன்படுத்துதல்.'),L('Explain why a lamp lights instantly although the drift velocity is tiny.','இழுப்பு வேகம் மிகச் சிறியதாயினும் விளக்கு உடனே ஒளிர்வது ஏன் என விளக்குதல்.')],
 quiz:[
  {q:L('A copper wire of area 0.5 mm² carries 0.2 A (n = 8.4×10²⁸ m⁻³). The drift velocity is about:','0.5 mm² பரப்புள்ள செப்புக் கம்பி 0.2 A கொண்டு செல்கிறது (n = 8.4×10²⁸ m⁻³). இழுப்பு வேகம் ஏறத்தாழ:'),o:[L('3×10⁻⁵ m/s','3×10⁻⁵ m/s'),L('3×10⁵ m/s','3×10⁵ m/s'),L('3 m/s','3 m/s'),L('3×10⁸ m/s','3×10⁸ m/s')],a:0,why:L('v_d = I / (nAe) = 0.2 / (8.4×10²⁸ × 0.5×10⁻⁶ × 1.6×10⁻¹⁹) ≈ 3.0×10⁻⁵ m/s.','v_d = I / (nAe) = 0.2 / (8.4×10²⁸ × 0.5×10⁻⁶ × 1.6×10⁻¹⁹) ≈ 3.0×10⁻⁵ m/s.')},
  {q:L('The number of electrons flowing per second when the current is 32 A is about:','மின்னோட்டம் 32 A ஆக இருக்கும்போது ஒரு வினாடியில் பாயும் எலக்ட்ரான்கள் ஏறத்தாழ:'),o:[L('2×10²⁰','2×10²⁰'),L('2×10¹⁹','2×10¹⁹'),L('5×10⁻²¹','5×10⁻²¹'),L('32','32')],a:0,why:L('n = I t / e = 32 / 1.6×10⁻¹⁹ = 2×10²⁰ (Example 2.4).','n = It/e = 32 / 1.6×10⁻¹⁹ = 2×10²⁰ (எடுத்துக்காட்டு 2.4).')},
  {q:L('Doubling the current in the same wire makes the drift velocity:','அதே கம்பியில் மின்னோட்டத்தை இருமடங்காக்கினால் இழுப்பு வேகம்:'),o:[L('double','இருமடங்கு'),L('half','பாதி'),L('unchanged','மாறாது'),L('four times','நான்கு மடங்கு')],a:0,why:L('v_d is proportional to I.','v_d ஆனது I க்கு நேர்விகிதம்.')}],
 tour:[
  {st:'wire',tag:'mix',dur:20,set:'ex23',reset:true,t:L('This is a tiny piece of a copper wire, magnified. The grey balls are copper ions. The blue balls are free electrons. They dash about at random and collide again and again. With a current of 0.2 amperes in a wire of half a square millimetre, the electrons drift slowly against the field. The real drift velocity is only 30 micrometres per second; the picture exaggerates it so that you can see it.','இது பெரிதாக்கிய செப்புக் கம்பியின் சிறு துண்டு. சாம்பல் பந்துகள் தாமிர அயனிகள்; நீலப் பந்துகள் கட்டற்ற எலக்ட்ரான்கள். அவை தற்செயலாக ஓடி மீண்டும் மீண்டும் மோதுகின்றன. அரை சதுர மில்லிமீட்டர் கம்பியில் 0.2 ஆம்பியர் மின்னோட்டத்தில் எலக்ட்ரான்கள் புலத்துக்கு எதிராக மெதுவாக இழுக்கப்படுகின்றன. உண்மை இழுப்பு வேகம் வினாடிக்கு 30 மைக்ரோமீட்டர் மட்டுமே; காண்பதற்காகப் படம் அதை மிகைப்படுத்துகிறது.')},
  {st:'wire',tag:'real',dur:14,set:{I:.4},reset:false,t:L('Double the current to 0.4 amperes. The drift velocity doubles too, because I equals n A e v d. Read the real value in the panel.','மின்னோட்டத்தை 0.4 ஆம்பியராக இரட்டிப்பாக்குங்கள். I = nAev_d என்பதால் இழுப்பு வேகமும் இரட்டிப்பாகிறது. உண்மை மதிப்பைப் பலகையில் படியுங்கள்.')},
  {st:'count',tag:'real',dur:16,set:{I:.2},reset:false,t:L('Count the electrons crossing this section. A current of one ampere means six times ten to the eighteen electrons every second. The electrons are slow, but there are so many that the current is large. A lamp lights at once because the field is set up through the wire almost at light speed.','இந்தக் குறுக்குவெட்டைக் கடக்கும் எலக்ட்ரான்களை எண்ணுங்கள். ஒரு ஆம்பியர் மின்னோட்டம் என்பது ஒவ்வொரு வினாடியும் 6×10¹⁸ எலக்ட்ரான்கள். எலக்ட்ரான்கள் மெதுவானவை; ஆனால் எண்ணிக்கை மிகப் பெரியது. கம்பி வழியே புலம் ஏறத்தாழ ஒளிவேகத்தில் உருவாவதால் விளக்கு உடனே ஒளிர்கிறது.')},
  {st:'wire',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the current, the area or the density.','பயணம் முடிந்தது. மின்னோட்டம், பரப்பு, அடர்த்தியை மாற்றுங்கள்.')}],
 build:function(x){var cz=C[2],g=x.S.x;
  x.wire=x.static('w',function(m,mat){m.cyl(V.mul(V.mtr(WB.x0-.35,(WB.y0+WB.y1)/2,cz),V.mul(V.mrz(PI/2),V.msc(.8,.7,.8))),[.8,.5,.3],mat(.85,70),24,1,true);m.cyl(V.mul(V.mtr(WB.x1+.35,(WB.y0+WB.y1)/2,cz),V.mul(V.mrz(PI/2),V.msc(.8,.7,.8))),[.8,.5,.3],mat(.85,70),24,1,true);
    var xs=[WB.x0,WB.x1],ys=[WB.y0,WB.y1],zs=[cz-WB.hz,cz+WB.hz];xs.forEach(function(a){ys.forEach(function(b){m.cyl(V.mseg([a,b,zs[0]],[a,b,zs[1]],.012),[.7,.85,1],mat(.9,80,.2),6,1,false)})});
    ys.forEach(function(b){zs.forEach(function(c){m.cyl(V.mseg([xs[0],b,c],[xs[1],b,c],.012),[.7,.85,1],mat(.9,80,.2),6,1,false)})});
    zs.forEach(function(c){xs.forEach(function(a){m.cyl(V.mseg([a,ys[0],c],[a,ys[1],c],.012),[.7,.85,1],mat(.9,80,.2),6,1,false)})});
    m.box(V.mul(V.mtr(C[0],.93,cz),V.msc(2.6,.12,1.1)),[.2,.22,.26],mat(0,30))});
  x.ions=x.dots('w',200,{geo:'sphM'});x.el=x.dots('e',60,{geo:'sph'});x.cur=x.arrows('w',2);x.plane=x.boxes('plane',1,{geo:'box',blend:true,alpha:.25});
  x.live('w',[C[0],WB.y1+.45,C[2]],function(ta,S){var Z=S.x;return Z.vd==null?'':(ta?'உண்மை v_d = ':'real v_d = ')+K.fmt(Z.vd,'m/s',3)+(ta?'   (படத்தில் ×':'   (drawn ×')+K.sci(Z.exag,1)+')'},{w:1.5,W:900,px:30});
  x.live('plane',[C[0],WB.y1+.1,C[2]],function(ta,S){var Z=S.x;return Z.cnt==null?'':(ta?'வினாடிக்கு ':'per second: ')+K.sci(Z.eps,2)+(ta?' எலக்ட்ரான்கள்':' electrons')},{w:1.3,W:800,px:34});
  /* lattice and electron state */
  var ix,iy,iz,ions=[];for(ix=0;ix<10;ix++)for(iy=0;iy<4;iy++)for(iz=0;iz<4;iz++)ions.push([WB.x0+.13+(ix+.5)*(WB.x1-WB.x0-.26)/10,WB.y0+.1+(iy+.5)*(WB.y1-WB.y0-.2)/4+((ix+iz)%2)*.0,C[2]-WB.hz+.1+(iz+.5)*(2*WB.hz-.2)/4]);
  x.newE=function(){var u=unit3([rnd()*2-1,rnd()*2-1,rnd()*2-1]);return{p:[WB.x0+.1+rnd()*(WB.x1-WB.x0-.2),WB.y0+.1+rnd()*(WB.y1-WB.y0-.2),C[2]-WB.hz+.1+rnd()*(2*WB.hz-.2)],v:mul3(u,.55),tc:rnd()*.35,flash:0}};
  x.ionPos=ions.slice(0,200);x.es=[];for(var i=0;i<58;i++)x.es.push(x.newE(true));
  },
 reset:function(x){x.es=[];for(var i=0;i<58;i++)x.es.push(x.newE(true))},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,n=v.n*1e28,A=v.Aw*1e-6,e=1.6e-19,vd=v.I/(n*e*A);Z.vd=vd;Z.nE=v.I/e;Z.J=v.I/A;
  var vis=clamp(.22*vd/2.98e-5,.035,.9);Z.visDrift=vis;Z.exag=vis/vd;Z.eps=v.I/e;Z.cnt=1;
  var cur=x.cur.begin();cur.add([WB.x0-.9,WB.y0-.12,C[2]+.5],[WB.x0-.2,WB.y0-.12,C[2]+.5],.025,col.red);cur.end();
  x.plane.begin().add([C[0],(WB.y0+WB.y1)/2,C[2]],[.02,WB.y1-WB.y0,2*WB.hz],[.9,.9,.3],.3).end();
  var io=x.ions.begin();x.ionPos.forEach(function(p){io.add(p,.034,[.7,.72,.76])});io.end()},
 frame:function(dt,x){var S=x.S,Z=S.x,tau=.35,vth=.55,a=-Z.visDrift/tau,sm=0,io=x.ions.begin(),t=S.t;
  x.ionPos.forEach(function(p,k){io.add([p[0]+.012*Math.sin(t*9+k),p[1]+.012*Math.cos(t*8+k*1.7),p[2]+.012*Math.sin(t*7+k*.9)],.034,[.7,.72,.76])});io.end();
  var el=x.el.begin();x.es.forEach(function(e){var h=dt,left=h;e.v[0]+=a*h;e.p[0]+=e.v[0]*h;e.p[1]+=e.v[1]*h;e.p[2]+=e.v[2]*h;e.tc-=h;
    if(e.tc<=0){var u=unit3([rnd()*2-1,rnd()*2-1,rnd()*2-1]);e.v=mul3(u,vth);e.tc=-tau*Math.log(rnd()+1e-6);e.flash=.12}
    if(e.p[0]<WB.x0+.05){e.p[0]=WB.x1-.05}if(e.p[0]>WB.x1-.05){e.p[0]=WB.x0+.05}
    if(e.p[1]<WB.y0+.05||e.p[1]>WB.y1-.05){e.v[1]*=-1;e.p[1]=clamp(e.p[1],WB.y0+.05,WB.y1-.05)}if(Math.abs(e.p[2]-C[2])>WB.hz-.05){e.v[2]*=-1;e.p[2]=C[2]+clamp(e.p[2]-C[2],-WB.hz+.05,WB.hz-.05)}
    if(e.flash>0)e.flash-=h;el.add(e.p,.04,e.flash>0?[1,1,.6]:col.cyan);sm+=e.v[0]});el.end();
  Z.meanvx=Z.meanvx==null?sm/x.es.length:Z.meanvx+(sm/x.es.length-Z.meanvx)*Math.min(1,dt*.7)},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;row('Drift velocity v_d = I/(nAe)','இழுப்பு வேகம் v_d = I/(nAe)',F(Z.vd,'m/s',3),'(2.8)');row('Current density J = I/A','மின்னோட்ட அடர்த்தி J = I/A',F(Z.J,'A/m²',3));
  row('Electrons crossing a section per second I/e','ஒரு வினாடியில் கடக்கும் எலக்ட்ரான்கள் I/e',K.sci(Z.eps,2),'Ex. 2.4');row('Drift exaggeration in the picture','படத்தில் இழுப்பு மிகைப்படுத்தல்','× '+K.sci(Z.exag,1));
  if(Z.meanvx!=null)row('Average velocity of the drawn electrons','வரையப்பட்ட எலக்ட்ரான்களின் சராசரி வேகம்',(Z.meanvx).toFixed(2)+' (picture units)');
  row('Random (thermal) speed of electrons','எலக்ட்ரான்களின் தற்செயல் வேகம்',ta?'ஏறத்தாழ 10⁵ m/s (படத்தில் அழுத்தப்பட்டது)':'about 10⁵ m/s (compressed in the picture)')}
});
/* ================================================================ MODULE 7: magnetic field of currents */
var MU0=4e-7*PI;
function segsOf(path){var o=[];for(var i=0;i<path.length-1;i++)o.push([path[i],path[i+1]]);return o}
function bField(segs,I,p){var b=[0,0,0];for(var i=0;i<segs.length;i++){var a=segs[i][0],c=segs[i][1],dl=sub3(c,a),mid=mul3(add3(a,c),.5),r=sub3(p,mid),r2=dot3(r,r)+1e-6,r3=r2*Math.sqrt(r2),cr=cross3(dl,r),f=MU0*I/(4*PI*r3);b[0]+=f*cr[0];b[1]+=f*cr[1];b[2]+=f*cr[2]}return b}
function traceB(segs,I,seed,step,maxN){var p=seed.slice(),pts=[p.slice()];for(var i=0;i<maxN;i++){var b1=unit3(bField(segs,I,p)),pm=add3(p,mul3(b1,step/2)),b2=unit3(bField(segs,I,pm));p=add3(p,mul3(b2,step));if(p[1]<.86||len3(sub3(p,C))>1.7)break;pts.push(p.slice());if(i>30&&len3(sub3(p,seed))<step*.9){pts.push(seed.slice());break}}return pts}
function m7path(kind,v){var pts=[],i,N;
  if(kind==='wire'){pts=[[C[0],.9,C[2]],[C[0],2.9,C[2]]];var o=[];for(i=0;i<40;i++)o.push([C[0],.9+2*i/39,C[2]]);return o}
  if(kind==='loop'){N=48;for(i=0;i<=N;i++){var a=2*PI*i/N;pts.push([C[0],C[1]+v.R*Math.cos(a),C[2]+v.R*Math.sin(a)])}return pts}
  var turns=v.N,per=18,len=1.0,R=.2;N=turns*per;for(i=0;i<=N;i++){var a2=2*PI*i/per;pts.push([C[0]-len/2+len*i/N,C[1]+R*Math.cos(a2),C[2]+R*Math.sin(a2)])}return pts}
K.make({id:'m7',unit:3,pages:'pp. 154–164',sections:'3.8 – 3.9',
 title:L('Magnetic field of a wire, a loop and a solenoid','கம்பி, வளையம், நீள்வட்டச் சுருளின் காந்தப்புலம்'),
 board:['B = μ₀ I / 2πr   (long wire)','B = μ₀ I / 2R   (centre of a loop)','B = μ₀ n I   (inside a solenoid)','μ₀ = 4π × 10⁻⁷ H m⁻¹'],
 stations:[
  K.st('wire','Straight current-carrying wire','நேரான மின்னோட்டக் கம்பி',['I'],['w','lines'],{dist:3,yaw:.4,pitch:.45,target:[C[0],1.5,C[2]]}),
  K.st('loop','Circular current loop','வட்ட மின்னோட்ட வளையம்',['I','R'],['l','lines'],{dist:3.4,yaw:.9,pitch:.2}),
  K.st('sole','Solenoid','நீள்வட்டச் சுருள்',['I','N'],['s','lines'],{dist:3.6,yaw:.5,pitch:.2})],
 params:[K.slider('I','Current I','மின்னோட்டம் I',1,10,1,5,'A',0),K.slider('R','Loop radius R','வளைய ஆரம் R',.2,.8,.1,.5,'m',1),K.slider('N','Number of turns N','சுற்றுகளின் எண்ணிக்கை N',4,24,2,12,'',0)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the field is found by adding the Biot–Savart contributions μ₀I dl × r / 4πr³ of many short pieces of the real current path. Field lines are traced from these values. The numbers are compared with the textbook formulas for a long wire, a loop centre and a long solenoid (equation 3.52, B = μ₀nI).','உண்மை இயற்பியல்: உண்மை மின்னோட்டப் பாதையின் பல சிறு துண்டுகளின் பயோ–சாவர்ட் பங்களிப்புகள் μ₀I dl × r / 4πr³ ஐக் கூட்டிப் புலம் காணப்படுகிறது. இந்த மதிப்புகளிலிருந்து புலக்கோடுகள் வரையப்படுகின்றன. எண்கள் நீள் கம்பி, வளையமையம், நீள்சுருள் ஆகியவற்றுக்கான பாடநூல் சூத்திரங்களுடன் (சமன்பாடு 3.52, B = μ₀nI) ஒப்பிடப்படுகின்றன.')},
  {k:'illus',t:L('ILLUSTRATIVE: the wire is 2 m long (not infinite) and the solenoid is 1 m long with at most 24 turns drawn, so the numbers agree with the ideal formulas to within about 6 %. Field lines and arrows show direction only. Real fields are very weak: 5 A gives only 10 microtesla at 10 cm.','விளக்கத்திற்காக: கம்பி 2 m நீளம் (முடிவிலி அல்ல); சுருள் 1 m நீளம், அதிகபட்சம் 24 சுற்றுகள் வரையப்படுகின்றன; எனவே எண்கள் சிறந்த சூத்திரங்களுடன் ஏறத்தாழ 6 % க்குள் ஒத்துப்போகும். புலக்கோடுகளும் அம்புகளும் திசையை மட்டுமே காட்டுகின்றன. உண்மைப் புலங்கள் மிகவும் வலுவற்றவை: 5 A மின்னோட்டம் 10 cm இல் 10 மைக்ரோடெஸ்லா மட்டுமே.')}],
 hotspots:[
  {id:'a',st:['wire'],pos:[C[0]+.05,2.7,C[2]],name:L('Current-carrying wire','மின்னோட்டக் கம்பி'),text:L('Current flows upwards. Hold your right thumb along the current; your fingers curl in the direction of the magnetic field (right-hand thumb rule).','மின்னோட்டம் மேல்நோக்கிப் பாய்கிறது. வலக்கைக் கட்டைவிரலை மின்னோட்டத்தின் திசையில் வைத்தால் விரல்கள் மடங்கும் திசை காந்தப்புலத்தின் திசை (வலக்கைக் கட்டைவிரல் விதி).')},
  {id:'b',st:['wire'],pos:[C[0]+.5,C[1]+.2,C[2]],name:L('Compass needles','திசைகாட்டி ஊசிகள்'),text:L('Compass needles around the wire line up along circles. The field is stronger nearer the wire: B = μ₀I/2πr.','கம்பியைச் சுற்றியுள்ள திசைகாட்டி ஊசிகள் வட்டங்கள் வழியே நிற்கின்றன. கம்பிக்கு அருகில் புலம் வலிது: B = μ₀I/2πr.')},
  {id:'c',st:['loop'],pos:[C[0],C[1]+.75,C[2]],name:L('Current loop','மின்னோட்ட வளையம்'),text:L('A loop acts like a short magnet: the field is strongest at the centre, B = μ₀I/2R, and the lines pass through the loop and return outside.','வளையம் குட்டிக் காந்தம் போல் செயல்படுகிறது: மையத்தில் புலம் மிக அதிகம், B = μ₀I/2R; கோடுகள் வளையம் வழியே சென்று வெளியே திரும்புகின்றன.')},
  {id:'d',st:['sole'],pos:[C[0],C[1]+.45,C[2]],name:L('Uniform field inside','உள்ளே சீரான புலம்'),text:L('Inside a long solenoid the lines are parallel and equally spaced: the field is uniform, B = μ₀nI. Outside it is very weak.','நீள்சுருளின் உள்ளே கோடுகள் இணையாகவும் சம இடைவெளியிலும் உள்ளன: புலம் சீரானது, B = μ₀nI. வெளியே மிக வலுவற்றது.')},
  {id:'e',st:['sole'],pos:[C[0]+.62,C[1]+.1,C[2]],name:L('North pole','வடமுனை'),text:L('The end where the field lines come out behaves as a north pole, like a bar magnet.','புலக்கோடுகள் வெளிவரும் முனை தண்டுக் காந்தம் போல வடமுனையாக நடந்துகொள்கிறது.')}],
 objectives:[L('Apply the right-hand thumb rule and the Biot–Savart law.','வலக்கைக் கட்டைவிரல் விதி, பயோ–சாவர்ட் விதியைப் பயன்படுத்துதல்.'),L('Use B = μ₀I/2πr, B = μ₀I/2R and B = μ₀nI.','B = μ₀I/2πr, B = μ₀I/2R, B = μ₀nI ஐப் பயன்படுத்துதல்.')],
 quiz:[
  {q:L('The field at 10 cm from a long straight wire carrying 5 A is about:','5 A கொண்டு செல்லும் நீள் நேர்க் கம்பியிலிருந்து 10 cm இல் புலம் ஏறத்தாழ:'),o:[L('10 µT','10 µT'),L('1 µT','1 µT'),L('10 mT','10 mT'),L('0.1 T','0.1 T')],a:0,why:L('B = μ₀I/2πr = 2×10⁻⁷ × 5 / 0.1 = 10⁻⁵ T.','B = μ₀I/2πr = 2×10⁻⁷ × 5 / 0.1 = 10⁻⁵ T.')},
  {q:L('The magnetic field inside a long solenoid is:','நீள்சுருளின் உள்ளே காந்தப்புலம்:'),o:[L('uniform and equal to μ₀nI','சீரானது; μ₀nI க்குச் சமம்'),L('zero','பூஜ்ஜியம்'),L('strongest near the wall','சுவர் அருகில் அதிகம்'),L('equal to μ₀I/2R','μ₀I/2R க்குச் சமம்')],a:0,why:L('B = μ₀nI, with n the number of turns per metre.','B = μ₀nI; n என்பது ஒரு மீட்டருக்கான சுற்றுகள்.')},
  {q:L('Doubling the radius of a current loop (same current) makes the field at its centre:','மின்னோட்ட வளையத்தின் ஆரத்தை இருமடங்காக்கினால் (அதே மின்னோட்டம்) மையத்தில் புலம்:'),o:[L('half','பாதி'),L('double','இருமடங்கு'),L('four times','நான்கு மடங்கு'),L('unchanged','மாறாது')],a:0,why:L('B = μ₀I/2R is inversely proportional to R.','B = μ₀I/2R ஆனது R க்கு எதிர் விகிதம்.')}],
 tour:[
  {st:'wire',tag:'real',dur:18,set:{I:5},reset:true,t:L('A long straight wire carries 5 amperes upwards. The compass needles line up along circles around it. Use the right-hand thumb rule: thumb along the current, fingers show the field. At 10 centimetres the field is about 10 microtesla, from mu zero I over 2 pi r. The panel compares this with the numerical sum.','நீளமான நேர்க் கம்பியில் 5 ஆம்பியர் மேல்நோக்கிப் பாய்கிறது. திசைகாட்டி ஊசிகள் அதைச் சுற்றி வட்டங்கள் வழியே நிற்கின்றன. வலக்கைக் கட்டைவிரல் விதி: கட்டைவிரல் மின்னோட்டம் வழி, விரல்கள் புலத்தைக் காட்டும். 10 சென்டிமீட்டரில் புலம் ஏறத்தாழ 10 மைக்ரோடெஸ்லா; μ₀I/2πr. பலகை இதை எண்ணியல் கூட்டுத்தொகையுடன் ஒப்பிடுகிறது.')},
  {st:'loop',tag:'real',dur:16,set:{I:5,R:.5},reset:true,t:L('Bend the wire into a circle. Every piece of the loop adds to the field at the centre in the same direction. The lines pass through the loop and come round outside, like the field of a short bar magnet. The centre field is mu zero I over 2R.','கம்பியை வட்டமாக வளையுங்கள். வளையத்தின் ஒவ்வொரு துண்டும் மையத்தில் ஒரே திசையில் புலத்தைச் சேர்க்கிறது. கோடுகள் வளையம் வழியே சென்று வெளியே சுற்றி வருகின்றன; குட்டித் தண்டுக் காந்தம் போல. மையப் புலம் μ₀I/2R.')},
  {st:'sole',tag:'real',dur:20,set:{I:5,N:12},reset:true,t:L('Wind many turns into a solenoid. The fields of the turns add up inside and cancel outside. The lines inside are straight and equally spaced: a uniform field of mu zero n I. Add more turns or more current and the field becomes stronger.','பல சுற்றுகளைச் சுருளாகச் சுற்றுங்கள். சுற்றுகளின் புலங்கள் உள்ளே கூடி வெளியே ரத்தாகின்றன. உள்ளே கோடுகள் நேராகவும் சம இடைவெளியிலும் உள்ளன: μ₀nI சீரான புலம். சுற்றுகள் அல்லது மின்னோட்டத்தை அதிகரித்தால் புலம் வலுவாகும்.')},
  {st:'sole',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the current and the number of turns.','பயணம் முடிந்தது. மின்னோட்டம், சுற்றுகளின் எண்ணிக்கையை மாற்றுங்கள்.')}],
 build:function(x){x.wireM=x.static('w',function(m,mat){m.cyl(V.mseg([C[0],.9,C[2]],[C[0],2.9,C[2]],.025),[.8,.5,.3],mat(.85,70),12,1,false)});
  x.cl=x.segs('l',60,{geo:'cylM'});x.sl=x.segs('s',460,{geo:'cylM'});x.lines=x.segs('lines',1600,{geo:'cylG',blend:true,alpha:.85});x.arr=x.arrows('lines',50);x.comp=x.arrows('w',16);
  ['w','l','s'].forEach(function(g){x['t'+g]=x.arrows(g,40)});x.curA=x.arrows('w',1);
  x.live('w',[C[0]+.55,C[1]+.7,C[2]],function(ta,S){var Z=S.x;return Z.B1==null?'':'B(0.1 m) = '+K.fmt(Z.B1,'T',3)},{w:1.1,W:700,px:32});
  x.live('l',[C[0],C[1]-.75,C[2]],function(ta,S){var Z=S.x;return Z.Bc==null?'':'B(centre) = '+K.fmt(Z.Bc,'T',3)},{w:1.1,W:700,px:32});
  x.live('s',[C[0],C[1]-.55,C[2]],function(ta,S){var Z=S.x;return Z.Bs==null?'':'B(inside) = '+K.fmt(Z.Bs,'T',3)},{w:1.1,W:700,px:32});
  x.lineSets={}},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,st=S.station,kind=['wire','loop','sole'][st],path=m7path(kind,v),sg=segsOf(path),I=v.I,N0=0;
  var cl=x.cl.begin(),sl=x.sl.begin();if(kind==='loop')cl.poly(path,.014,[.85,.55,.3]);if(kind==='sole')sl.poly(path,.012,[.85,.55,.3]);cl.end();sl.end();
  var ln=x.lines.begin(),ar=x.arr.begin(),seeds=[];
  if(kind==='wire'){[.15,.3,.45,.6].forEach(function(r){[1.1,1.5,1.9].forEach(function(y){var pts=[];for(var i=0;i<=40;i++){var a=2*PI*i/40;pts.push([C[0]+r*Math.cos(a),y,C[2]+r*Math.sin(a)])}ln.poly(pts,.004,[1,.95,.6],.7);
      var b=unit3(bField(sg,I,[C[0]+r,y,C[2]]));ar.add([C[0]+r,y,C[2]],add3([C[0]+r,y,C[2]],mul3(b,.14)),.01,[1,.9,.4])})});
    /* compass ring at mid height */
    var cp=x.comp.begin();for(var k=0;k<8;k++){var a=2*PI*k/8,r=.35,p=[C[0]+r*Math.cos(a),C[1],C[2]+r*Math.sin(a)],b=unit3(bField(sg,I,p));cp.add(sub3(p,mul3(b,.09)),add3(p,mul3(b,.09)),.014,[1,.3,.3])}cp.end();
    var B1=bField(sg,I,[C[0]+.1,C[1],C[2]]);Z.B1=len3(B1);Z.Bf=MU0*I/(2*PI*.1)}
  else if(kind==='loop'){[.06,.2,.35,.5].forEach(function(f){var seed=[C[0],C[1]+f*v.R,C[2]],pts=traceB(sg,I,seed,.05,150);ln.poly(pts,.004,[1,.95,.6],.8);if(pts.length>12){var m=Math.min(10,pts.length-2),u=unit3(sub3(pts[m+1],pts[m]));ar.add(sub3(pts[m],mul3(u,.07)),add3(pts[m],mul3(u,.07)),.008,[1,.9,.4])}});
    [.1,.5,.75].forEach(function(f){var seed=[C[0],C[1]-f*v.R,C[2]],pts=traceB(sg,I,seed,.05,150);ln.poly(pts,.004,[1,.95,.6],.8)});
    var Bc=bField(sg,I,C.slice());Z.Bc=len3(Bc);Z.Bf=MU0*I/(2*v.R)}
  else{var R=.2;[0,.07,.14,.19,.26,.4,.55].forEach(function(r){[1,-1].forEach(function(sgn){if(r===0&&sgn<0)return;var seed=[C[0],C[1]+sgn*r,C[2]],pts=traceB(sg,I,seed,.05,200);ln.poly(pts,.004,[1,.95,.6],.8);if(pts.length>12){var m=Math.min(6,pts.length-2),u=unit3(sub3(pts[m+1],pts[m]));ar.add(sub3(pts[m],mul3(u,.06)),add3(pts[m],mul3(u,.06)),.008,[1,.9,.4])}})});
    var Bs=bField(sg,I,C.slice());Z.Bs=len3(Bs);Z.Bf=MU0*(v.N/1.0)*I;Z.n=v.N/1.0;
    /* Biot-Savart at several points on axis for uniformity */Z.Bax=[-.3,0,.3].map(function(dx){return len3(bField(sg,I,[C[0]+dx,C[1],C[2]]))});
    var ta2=x['ts'].begin();for(var k2=-2;k2<=2;k2++){var q=[C[0]+k2*.18,C[1]+.05,C[2]],b2=unit3(bField(sg,I,q));ta2.add(sub3(q,mul3(b2,.1)),add3(q,mul3(b2,.1)),.012,col.cyan)}ta2.end()}
  ln.end();ar.end();x.lineN=ln.k},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt,st=S.station;row('Permeability of free space μ₀','வெற்றிடத்தின் உட்புகுதிறன் μ₀','4π×10⁻⁷ H/m');
  if(st===0){row('B at 0.1 m, numerical (2 m wire)','0.1 m இல் B, எண்ணியல் (2 m கம்பி)',F(Z.B1,'T',4));row('B = μ₀I/2πr','B = μ₀I/2πr',F(Z.Bf,'T',4),'(3.37)');row('Agreement','ஒத்திசைவு',(100*(Z.B1/Z.Bf-1)).toFixed(1)+' %')}
  else if(st===1){row('B at the centre, numerical','மையத்தில் B, எண்ணியல்',F(Z.Bc,'T',4));row('B = μ₀I/2R','B = μ₀I/2R',F(Z.Bf,'T',4),'(3.41)');row('Agreement','ஒத்திசைவு',(100*(Z.Bc/Z.Bf-1)).toFixed(1)+' %')}
  else{row('Turns per metre n','ஒரு மீட்டருக்குச் சுற்றுகள் n',Z.n.toFixed(0)+' m⁻¹');row('B at the centre, numerical','மையத்தில் B, எண்ணியல்',F(Z.Bs,'T',4));row('B = μ₀nI (long solenoid)','B = μ₀nI (நீள்சுருள்)',F(Z.Bf,'T',4),'(3.52)');row('Agreement (finite length 1 m)','ஒத்திசைவு (நீளம் 1 m)',(100*(Z.Bs/Z.Bf-1)).toFixed(1)+' %');row('B at −0.3 m, 0, +0.3 m on the axis','அச்சில் −0.3 m, 0, +0.3 m இல் B',Z.Bax.map(function(b){return F(b,'T',3)}).join(', '))}}
});
})();

/* VR modules 9-12 (Unit 4 electromagnetic induction and AC; Unit 5 electromagnetic waves). */
(function(){
var K=SBVR.kit,L=K.L,V=SBVR.math,C=K.C,col=K.col,PI=Math.PI,H=K.h,add3=H.add3,sub3=H.sub3,mul3=H.mul3,len3=H.len3,unit3=H.unit3,dot3=H.dot3,cross3=H.cross3,clamp=H.clamp,heat=H.heat,EPS0=H.EPS0,MU0=4e-7*PI;
function fmtT(v,d){return K.fmt(v,'',d)}

/* ================================================================ MODULE 9: Faraday and Lenz */
var A9=.15;
function phi9(m,z){return MU0*m*A9*A9/(2*Math.pow(A9*A9+z*z,1.5))}
K.make({id:'m9',unit:4,pages:'pp. 197–206',sections:'4.1',
 title:L('Faraday’s experiments and Lenz’s law','ஃபாரடேயின் சோதனைகளும் லென்ஸ் விதியும்'),
 board:['Φ = B · A','ε = − N dΦ / dt','Lenz: the induced current opposes the change','No change of flux → no emf'],
 stations:[
  K.st('swing','Magnet moving through a coil','சுருள் வழியே காந்தம் நகர்தல்',['m','N','T'],['all9','swing'],{dist:3.2,yaw:.5,pitch:.2}),
  K.st('hold','Magnet at rest near the coil','சுருளருகே ஓய்விலுள்ள காந்தம்',['m','N','pos'],['all9','hold'],{dist:3.2,yaw:.5,pitch:.2})],
 params:[K.slider('m','Magnet strength m','காந்த வலிமை m',1,10,1,5,'A m²',0),K.slider('N','Turns of the coil N','சுருளின் சுற்றுகள் N',50,500,50,200,'',0),K.slider('T','Period of the swing','ஊசலாட்ட periodic காலம்',1,6,.5,3,'s',1),K.slider('pos','Magnet position','காந்தத்தின் இடம்',-.7,.7,.1,-.3,'m',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the flux through the coil is the exact flux of a magnetic dipole through a circular loop of radius 0.15 m, Φ = μ₀ m a² / 2(a²+z²)^3/2. The emf ε = −N dΦ/dt and the current direction (Lenz’s law) follow from it moment by moment. The graph and the meter are computed, not drawn by hand.','உண்மை இயற்பியல்: சுருள் வழிப் பாயம் 0.15 m ஆரமுள்ள வட்ட வளையத்தின் வழி காந்த இருமுனையின் சரியான பாயம், Φ = μ₀ m a² / 2(a²+z²)^3/2. emf ε = −N dΦ/dt யும் மின்னோட்டத் திசையும் (லென்ஸ் விதி) அதிலிருந்து ஒவ்வொரு கணமும் பெறப்படுகின்றன. வரைபடமும் மீட்டரும் கணக்கிடப்பட்டவை.')},
  {k:'illus',t:L('ILLUSTRATIVE: the magnet is modelled as an ideal point dipole, so the lines drawn near its ends are only a picture. The swing is a smooth to-and-fro motion chosen for clarity. The coil resistance is taken as 0.1 Ω per turn.','விளக்கத்திற்காக: காந்தம் சிறந்த புள்ளி இருமுனையாகக் கொள்ளப்பட்டதால் முனைகளருகே வரையப்பட்ட கோடுகள் படம் மட்டுமே. ஊசலாட்டம் தெளிவுக்காகத் தேர்ந்த மென்மையான முன்பின் இயக்கம். சுருளின் மின்தடை ஒரு சுற்றுக்கு 0.1 Ω எனக் கொள்ளப்பட்டது.')}],
 hotspots:[
  {id:'a',st:['swing','hold'],pos:[C[0]-.55,C[1]+.35,C[2]],name:L('Bar magnet','தண்டுக் காந்தம்'),text:L('Red end is north and blue end is south. When the magnet moves, the magnetic flux through the coil changes.','சிவப்பு முனை வடக்கு, நீல முனை தெற்கு. காந்தம் நகரும்போது சுருள் வழிக் காந்தப் பாயம் மாறுகிறது.')},
  {id:'b',st:['swing','hold'],pos:[C[0],C[1]+.35,C[2]],name:L('Coil','சுருள்'),text:L('An emf is induced in the coil only while the flux changes: ε = −N dΦ/dt. The faster the change and the more turns, the larger the emf.','பாயம் மாறும்போது மட்டுமே சுருளில் emf தூண்டப்படுகிறது: ε = −N dΦ/dt. மாற்றம் விரைவாகவும் சுற்றுகள் அதிகமாகவும் இருந்தால் emf அதிகம்.')},
  {id:'c',st:['swing'],pos:[C[0]+1.5,C[1]+.9,C[2]],name:L('Lenz’s law','லென்ஸ் விதி'),text:L('The induced current flows in the direction whose magnetic effect opposes the change that causes it. It is a consequence of conservation of energy: you must do work to push the magnet in.','தூண்டப்பட்ட மின்னோட்டம் அதை உண்டாக்கும் மாற்றத்தை எதிர்க்கும் திசையில் பாயும். இது ஆற்றல் மாறாக் கொள்கையின் விளைவு: காந்தத்தைத் தள்ள நீங்கள் வேலை செய்ய வேண்டும்.')}],
 objectives:[L('State Faraday’s law and Lenz’s law and use ε = −N dΦ/dt.','ஃபாரடே விதி, லென்ஸ் விதி ஆகியவற்றைக் கூறி ε = −N dΦ/dt ஐப் பயன்படுத்துதல்.'),L('Explain why no emf is induced when the flux is constant.','பாயம் மாறாதபோது emf தூண்டப்படுவதில்லை ஏன் என விளக்குதல்.')],
 quiz:[
  {q:L('A magnet at rest inside a coil produces:','சுருளுக்குள் ஓய்வில் உள்ள காந்தம் தருவது:'),o:[L('no emf','emf இல்லை'),L('a steady emf','நிலையான emf'),L('an alternating emf','மாறுதிசை emf'),L('the largest emf','பெரும emf')],a:0,why:L('The flux is constant, dΦ/dt = 0.','பாயம் மாறிலி; dΦ/dt = 0.')},
  {q:L('When the north pole of a magnet approaches a coil, the induced current makes the near face of the coil a:','காந்தத்தின் வடமுனை சுருளை நெருங்கும்போது தூண்டப்பட்ட மின்னோட்டம் சுருளின் அருகிலுள்ள முகத்தை எவ்வாறு ஆக்கும்:'),o:[L('north pole (repels the magnet)','வடமுனை (காந்தத்தை விலக்கும்)'),L('south pole (attracts the magnet)','தென்முனை (காந்தத்தைக் கவரும்)'),L('no pole','முனையே இல்லை'),L('both poles','இரு முனைகளும்')],a:0,why:L('Lenz’s law: the coil opposes the approach.','லென்ஸ் விதி: சுருள் நெருங்குவதை எதிர்க்கிறது.')},
  {q:L('Doubling the number of turns, the induced emf:','சுற்றுகளை இருமடங்காக்கினால் தூண்டப்பட்ட emf:'),o:[L('doubles','இருமடங்காகும்'),L('halves','பாதியாகும்'),L('stays the same','மாறாது'),L('quadruples','நான்கு மடங்காகும்')],a:0,why:L('ε = −N dΦ/dt is proportional to N.','ε = −N dΦ/dt ஆனது N க்கு நேர்விகிதம்.')}],
 tour:[
  {st:'hold',tag:'real',dur:14,set:{m:5,N:200,pos:-.3},reset:true,t:L('A bar magnet rests near a coil of 200 turns. The magnetic field links the coil, but nothing changes, so the flux is constant. The meter reads zero. No change of flux, no emf.','தண்டுக் காந்தம் 200 சுற்றுச் சுருளருகே ஓய்வில் உள்ளது. காந்தப்புலம் சுருளை இணைக்கிறது; ஆனால் எதுவும் மாறவில்லை; பாயம் மாறிலி. மீட்டர் பூஜ்ஜியம். பாயம் மாறவில்லை, emf இல்லை.')},
  {st:'swing',tag:'real',dur:24,set:{m:5,N:200,T:3},reset:true,t:L('Now the magnet swings through the coil. As it approaches, the flux through the coil rises, an emf is induced and the meter deflects one way. As the magnet leaves, the flux falls and the meter deflects the other way. By Lenz’s law the induced current always opposes the change. The graph shows the flux and the emf together.','இப்போது காந்தம் சுருள் வழியே ஊசலாடுகிறது. நெருங்கும்போது சுருள் வழிப் பாயம் உயர்ந்து emf தூண்டப்பட்டு மீட்டர் ஒரு பக்கம் திரும்புகிறது. விலகும்போது பாயம் குறைந்து மீட்டர் மறுபக்கம் திரும்புகிறது. லென்ஸ் விதிப்படி தூண்டப்பட்ட மின்னோட்டம் எப்போதும் மாற்றத்தை எதிர்க்கிறது. வரைபடம் பாயத்தையும் emf ஐயும் சேர்த்துக் காட்டுகிறது.')},
  {st:'swing',tag:'real',dur:18,set:{T:1.5,N:400},reset:false,t:L('Move the magnet faster and use more turns. The rate of change of flux doubles and the number of turns doubles, so the emf becomes about four times larger. Compare the peak emf in the panel.','காந்தத்தை விரைவாக நகர்த்தி அதிக சுற்றுகளைப் பயன்படுத்துங்கள். பாய மாற்ற வீதம் இருமடங்கு, சுற்றுகள் இருமடங்கு; எனவே emf ஏறத்தாழ நான்கு மடங்காகிறது. பலகையில் உச்ச emf ஐ ஒப்பிடுங்கள்.')},
  {st:'swing',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the magnet strength and the swing period.','பயணம் முடிந்தது. காந்த வலிமை, ஊசலாட்டக் காலத்தை மாற்றுங்கள்.')}],
 build:function(x){var cz=C[2];
  x.coilM=x.static('all9',function(m,mat){m.torus(V.mul(V.mtr(C[0],C[1],cz),V.mrz(PI/2)),A9,.014,[.85,.55,.3],mat(.85,60),40,8);m.torus(V.mul(V.mtr(C[0]+.035,C[1],cz),V.mrz(PI/2)),A9,.012,[.85,.55,.3],mat(.85,60),40,8);m.torus(V.mul(V.mtr(C[0]-.035,C[1],cz),V.mrz(PI/2)),A9,.012,[.85,.55,.3],mat(.85,60),40,8);
    m.cyl(V.mseg([C[0],.8,cz],[C[0],C[1]-A9,cz],.012),[.7,.7,.75],mat(.8,60),8,1,false)});
  x.mag=x.boxes('all9',2,{geo:'box'});x.fl=x.segs('all9',320,{geo:'cylG',blend:true,alpha:.8});x.ia=x.arrows('all9',10);
  x.gp=x.panel('all9',{pos:[C[0]+1.9,C[1]+.1,C[2]-.2],yaw:-.45,w:1.5,pw:900,ph:640,every:.06,draw:function(c,W,H2,ta,S){var Z=S.x,h=Z.hist;if(!h)return;var P0=function(sub){return sub};
    c.save();K.plot(c,W,H2/2,{title:ta?'காந்தப் பாயம் Φ (µWb)':'Magnetic flux Φ (µWb)',xmin:-6,xmax:0,ymin:0,ymax:Math.max(1,Z.phiMax*1e6*1.1),series:[{x:h.t,y:h.phi,color:'#6cf',w:3}],yfmt:function(v){return v.toFixed(0)},xfmt:function(v){return v.toFixed(0)},xl:ta?'நேரம் (s)':'time (s)',ny:3,nx:3});c.translate(0,H2/2);
    K.plot(c,W,H2/2,{title:ta?'தூண்டப்பட்ட emf ε (mV)':'Induced emf ε (mV)',xmin:-6,xmax:0,ymin:-Math.max(1,Z.emfMax*1e3*1.15),ymax:Math.max(1,Z.emfMax*1e3*1.15),series:[{x:h.t,y:h.emf,color:'#fc6',w:3}],yfmt:function(v){return v.toFixed(0)},xfmt:function(v){return v.toFixed(0)},xl:ta?'நேரம் (s)':'time (s)',ny:4,nx:3});c.restore()}});
  x.mp=x.panel('all9',{pos:[C[0]-1.9,C[1]+.1,C[2]-.2],yaw:.45,w:1.1,pw:560,ph:400,every:.05,draw:function(c,W,H2,ta,S){var Z=S.x;K.plot&&0;c.fillStyle='rgba(10,20,34,.9)';c.beginPath();c.roundRect?c.roundRect(0,0,W,H2,22):c.rect(0,0,W,H2);c.fill();
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3;c.beginPath();c.arc(W/2,H2-70,W*.38,PI*1.15,PI*1.85);c.stroke();for(var k=-5;k<=5;k++){var a=-PI/2+k*.12,r1=W*.38,r2=W*.38-(k%5===0?24:12);c.beginPath();c.moveTo(W/2+Math.cos(a)*r1,H2-70+Math.sin(a)*r1);c.lineTo(W/2+Math.cos(a)*r2,H2-70+Math.sin(a)*r2);c.stroke()}
    var f=Z.emf==null?0:clamp(Z.emf/(Z.emfMax||1),-1,1),a2=-PI/2+f*.65;c.strokeStyle='#f66';c.lineWidth=5;c.beginPath();c.moveTo(W/2,H2-70);c.lineTo(W/2+Math.cos(a2)*W*.36,H2-70+Math.sin(a2)*W*.36);c.stroke();c.fillStyle='#fff';c.font='700 34px system-ui,"Nirmala UI",sans-serif';c.textAlign='center';c.fillText(ta?'கால்வனோமீட்டர்':'Galvanometer',W/2,44);
    c.font='600 28px system-ui,"Nirmala UI",sans-serif';c.fillText('I = '+K.fmt(Z.I==null?0:Z.I,'A',3),W/2,H2-18);c.font='500 24px system-ui,"Nirmala UI",sans-serif';c.fillStyle='#fc6';c.fillText(Z.note?(ta?Z.note.ta:Z.note.en):'',W/2,92)}});
  x.hx=0},
 reset:function(x){x.S.x.hist=null;x.hx=0},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,m=v.m,N=v.N,k=MU0*m*A9*A9/2,Pm=phi9(m,0),zA=.7,w=2*PI/v.T,emax=0;Z.phiMax=Pm;
  for(var i=0;i<400;i++){var tt=i/400*v.T,z=zA*Math.sin(w*tt),zd=zA*w*Math.cos(w*tt),e=3*N*k*z*zd/Math.pow(A9*A9+z*z,2.5);emax=Math.max(emax,Math.abs(e))}Z.emfMax=Math.max(emax,1e-9);if(S.station===1)Z.emfMax=Z.emfMax;Z.hist=null;x.hx=0},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,m=v.m,N=v.N,k=MU0*m*A9*A9/2,zA=.7,w=2*PI/v.T,z,zd;
  if(S.station===0){z=zA*Math.sin(w*t);zd=zA*w*Math.cos(w*t)}else{z=v.pos;zd=0}
  var phi=phi9(m,z),emf=3*N*k*z*zd/Math.pow(A9*A9+z*z,2.5),I=emf/(.1*N),dphi=-3*k*z/Math.pow(A9*A9+z*z,2.5)*zd;
  Z.phi=phi;Z.emf=emf;Z.I=I;Z.dphi=dphi;Z.zz=z;Z.note=Math.abs(dphi)<1e-12?{en:'flux constant: no emf',ta:'பாயம் மாறிலி: emf இல்லை'}:dphi>0?{en:'flux increasing: current opposes the increase',ta:'பாயம் உயர்கிறது: மின்னோட்டம் உயர்வை எதிர்க்கிறது'}:{en:'flux decreasing: current opposes the decrease',ta:'பாயம் குறைகிறது: மின்னோட்டம் குறைவை எதிர்க்கிறது'};
  if(!Z.hist){Z.hist={t:[],phi:[],emf:[]};x.hx=0}x.hx+=dt;if(x.hx>=.05){x.hx=0;var h=Z.hist;h.t.push(0);h.phi.push(phi*1e6);h.emf.push(emf*1e3);if(h.t.length>120){h.t.shift();h.phi.shift();h.emf.shift()}for(var i=0;i<h.t.length;i++)h.t[i]=-(h.t.length-1-i)*.05}
  var mx=C[0]+z,mg=x.mag.begin();mg.add([mx-.075,C[1],C[2]],[.15,.07,.07],col.blue).add([mx+.075,C[1],C[2]],[.15,.07,.07],col.red).end();
  var fl=x.fl.begin();[.2,.38].forEach(function(Lr){for(var az=0;az<6;az++){var phz=az*PI/3,pts=[];for(var i=0;i<=26;i++){var th=.32+(PI-.64)*i/26,r=Lr*Math.pow(Math.sin(th),2);pts.push([mx+r*Math.cos(th),C[1]+r*Math.sin(th)*Math.cos(phz),C[2]+r*Math.sin(th)*Math.sin(phz)])}fl.poly(pts,.0035,[1,.95,.6],.7)}});fl.end();
  var ia=x.ia.begin(),sgn=I>0?1:-1,mag=clamp(Math.abs(I)/(Z.emfMax/(.1*N)),0,1);if(mag>.02)for(var q=0;q<8;q++){var a=2*PI*q/8,a2=a+sgn*.35,p1=[C[0],C[1]+A9*Math.cos(a)*1.02,C[2]+A9*Math.sin(a)*1.02],p2=[C[0],C[1]+A9*Math.cos(a2)*1.02,C[2]+A9*Math.sin(a2)*1.02];ia.add(p1,p2,.012+.01*mag,[1,.85,.2])}ia.end();
  Z.phiNow=phi},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.phi==null)return;row('Flux through the coil Φ','சுருள் வழிப் பாயம் Φ',F(Z.phi,'Wb',3));row('Rate of change of flux dΦ/dt','பாய மாற்ற வீதம் dΦ/dt',F(Z.dphi,'Wb/s',3));
  row('Induced emf ε = −N dΦ/dt','தூண்டப்பட்ட emf ε = −N dΦ/dt',F(Z.emf,'V',3));row('Current (R = 0.1 Ω per turn)','மின்னோட்டம் (R = சுற்றுக்கு 0.1 Ω)',F(Z.I,'A',3));row('Peak emf in one swing','ஓர் ஊசலாட்டத்தில் உச்ச emf',F(Z.emfMax,'V',3));row('Lenz’s law','லென்ஸ் விதி',ta?Z.note.ta:Z.note.en)}
});

/* ================================================================ MODULE 10: AC generator */
var GA=.2,GW=.4,GH=.5;
K.make({id:'m10',unit:4,pages:'pp. 224–227',sections:'4.5',
 title:L('Inside an AC generator','ஏசி இயக்கியின் உள்ளே'),
 board:['Φ = B A cos θ','ε = N B A ω sin ωt','ε_m = N B A ω = N B A 2π f','Three phases differ by 120°'],
 stations:[
  K.st('gen','Rotating coil in a magnetic field','காந்தப்புலத்தில் சுழலும் சுருள்',['B','N','f','rps'],['g','gp'],{dist:3.4,yaw:.55,pitch:.35}),
  K.st('ph3','Three-phase alternator','மூன்று-நிலை மின்னியக்கி',['B','N','f','rps'],['g3','gp3'],{dist:3.6,yaw:.5,pitch:.35})],
 params:[K.slider('B','Magnetic field B','காந்தப்புலம் B',.05,.5,.05,.1,'T',2),K.slider('N','Turns N','சுற்றுகள் N',10,100,10,20,'',0),K.slider('f','Frequency f of the supply','மின்னியக்க அதிர்வெண் f',10,60,10,50,'Hz',0),K.slider('rps','Slow-motion: turns per second shown','மெதுவசைவு: காட்டப்படும் சுற்றுகள் / வினாடி',.1,1,.1,.3,'rev/s',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the coil of area A = 0.2 m² turns in the field B. The flux Φ = BA cos θ and the emf ε = −N dΦ/dt = NBAω sin ωt are computed from the angle of the coil, using the real frequency in ω = 2πf for the amplitude. The graph is the emf at the coil’s present angle.','உண்மை இயற்பியல்: பரப்பு A = 0.2 m² சுருள் B புலத்தில் சுழல்கிறது. பாயம் Φ = BA cos θ, emf ε = −N dΦ/dt = NBAω sin ωt ஆகியவை சுருளின் கோணத்திலிருந்து கணக்கிடப்படுகின்றன; வீச்சுக்கு உண்மை அதிர்வெண் ω = 2πf பயன்படுத்தப்படுகிறது. வரைபடம் சுருளின் தற்போதைய கோணத்தில் emf ஆகும்.')},
  {k:'illus',t:L('ILLUSTRATIVE and SLOWED: a real generator turns 50 times a second. The picture turns far slower so that you can follow it, and the graph is drawn against the angle, not against real time. The coil is drawn with a single loop.','விளக்கத்திற்காகவும் மெதுவாக்கியும்: உண்மை இயக்கி வினாடிக்கு 50 முறை சுழலும். நீங்கள் பின்தொடர படம் மிக மெதுவாகச் சுழல்கிறது; வரைபடம் உண்மை நேரத்துக்கு எதிராக அல்ல, கோணத்துக்கு எதிராக வரையப்பட்டுள்ளது. சுருள் ஒற்றை வளையமாக வரையப்பட்டுள்ளது.')}],
 hotspots:[
  {id:'a',st:['gen','ph3'],pos:[C[0]-1.0,C[1]+.5,C[2]],name:L('Magnet poles','காந்தத் துருவங்கள்'),text:L('The north pole on the left and the south pole on the right make a uniform field B pointing to the right.','இடப்புற வடமுனையும் வலப்புறத் தென்முனையும் வலப்புறம் நோக்கிய சீரான புலம் B ஐ உருவாக்குகின்றன.')},
  {id:'b',st:['gen'],pos:[C[0],C[1]+.5,C[2]],name:L('Armature coil','தண்டுச் சுருள்'),text:L('When the plane of the coil is perpendicular to B the flux is largest but the emf is zero; when the coil plane is parallel to B the flux is zero but the emf is largest.','சுருளின் தளம் B க்குச் செங்குத்தாக இருக்கும்போது பாயம் பெரிது, ஆனால் emf பூஜ்ஜியம்; சுருள் தளம் B க்கு இணையாக இருக்கும்போது பாயம் பூஜ்ஜியம், ஆனால் emf பெரிது.')},
  {id:'c',st:['gen'],pos:[C[0],.98,C[2]],name:L('Slip rings and brushes','வழுக்கு வளையங்களும் தூரிகைகளும்'),text:L('Two slip rings turn with the coil, and carbon brushes press on them to take the alternating current to the outside circuit.','இரு வழுக்கு வளையங்கள் சுருளுடன் சுழல்கின்றன; கார்பன் தூரிகைகள் அவற்றை அழுத்தி மாறுதிசை மின்னோட்டத்தை வெளிச் சுற்றுக்கு எடுக்கின்றன.')},
  {id:'d',st:['ph3'],pos:[C[0],C[1]+.75,C[2]],name:L('Three coils','மூன்று சுருள்கள்'),text:L('Three identical coils 120 degrees apart give three emfs of equal amplitude that reach their peaks one third of a cycle apart. Their sum is always zero.','120° இடைவெளியில் உள்ள மூன்று ஒத்த சுருள்கள் சம வீச்சுள்ள மூன்று emf களைத் தருகின்றன; அவை சுழற்சியின் மூன்றில் ஒரு பங்கு இடைவெளியில் உச்சமடைகின்றன. அவற்றின் கூட்டுத்தொகை எப்போதும் பூஜ்ஜியம்.')}],
 objectives:[L('Derive and use ε = NBAω sin ωt for a rotating coil.','சுழலும் சுருளுக்கு ε = NBAω sin ωt ஐத் தருவித்துப் பயன்படுத்துதல்.'),L('Relate the position of the coil to the flux and the emf.','சுருளின் நிலையைப் பாயம், emf உடன் தொடர்புபடுத்துதல்.')],
 quiz:[
  {q:L('At which position of the coil is the emf zero?','சுருளின் எந்த நிலையில் emf பூஜ்ஜியம்?'),o:[L('Plane perpendicular to B (flux maximum)','தளம் B க்குச் செங்குத்து (பாயம் பெரும்)'),L('Plane parallel to B','தளம் B க்கு இணை'),L('At 45° to B','B உடன் 45°'),L('Never','ஒருபோதும் இல்லை')],a:0,why:L('ε ∝ sin θ and θ = 0 gives zero emf, where the flux is maximum.','ε ∝ sin θ; θ = 0 இல் emf பூஜ்ஜியம், அப்போது பாயம் பெரும்.')},
  {q:L('N = 20, B = 0.1 T, A = 0.2 m², f = 50 Hz. The peak emf is about:','N = 20, B = 0.1 T, A = 0.2 m², f = 50 Hz. உச்ச emf ஏறத்தாழ:'),o:[L('126 V','126 V'),L('12.6 V','12.6 V'),L('1260 V','1260 V'),L('20 V','20 V')],a:0,why:L('ε_m = NBA·2πf = 20 × 0.1 × 0.2 × 314 ≈ 126 V.','ε_m = NBA·2πf = 20 × 0.1 × 0.2 × 314 ≈ 126 V.')},
  {q:L('In a three-phase supply the phases differ by:','மூன்று-நிலை மின்வழங்கலில் நிலைகள் வேறுபடுவது:'),o:[L('120°','120°'),L('90°','90°'),L('180°','180°'),L('60°','60°')],a:0,why:L('Three equal coils spaced 120° apart.','120° இடைவெளியில் மூன்று சம சுருள்கள்.')}],
 tour:[
  {st:'gen',tag:'real',dur:22,set:{B:.1,N:20,f:50,rps:.25},reset:true,t:L('A coil turns between the poles of a magnet. The flux through it is B A cos theta. When the coil faces the field, the flux is greatest but not changing, so the emf is zero. When the coil turns edge-on, the flux changes fastest and the emf is greatest. The curve shows the sine wave building up with the angle.','சுருள் காந்தத் துருவங்களுக்கிடையே சுழல்கிறது. அதன் வழிப் பாயம் B A cos θ. சுருள் புலத்தை நோக்கும்போது பாயம் பெரிது, ஆனால் மாறவில்லை; emf பூஜ்ஜியம். சுருள் ஓரமாகத் திரும்பும்போது பாயம் மிக வேகமாக மாறி emf பெரிதாகிறது. வளைவு கோணத்துடன் சைன் அலை உருவாவதைக் காட்டுகிறது.')},
  {st:'gen',tag:'real',dur:14,set:{N:40,B:.2},reset:false,t:L('Double the turns and double the field. The peak emf becomes four times larger, since epsilon m equals N B A omega. For the real frequency of 50 hertz the peak is in the panel.','சுற்றுகளையும் புலத்தையும் இரட்டிப்பாக்குங்கள். ε_m = NBAω என்பதால் உச்ச emf நான்கு மடங்காகிறது. உண்மை அதிர்வெண் 50 ஹெர்ட்ஸுக்கான உச்சம் பலகையில் உள்ளது.')},
  {st:'ph3',tag:'real',dur:20,set:{B:.1,N:20,rps:.25},reset:true,t:L('A three-phase generator has three coils placed one hundred and twenty degrees apart. The three emfs have equal amplitude and are shifted by a third of a cycle. At every moment the three add to zero.','மூன்று-நிலை இயக்கியில் மூன்று சுருள்கள் 120° இடைவெளியில் உள்ளன. மூன்று emf களும் சம வீச்சுடன் சுழற்சியின் மூன்றில் ஒரு பங்கு இடைவெளியில் உள்ளன. ஒவ்வொரு கணமும் மூன்றின் கூட்டுத்தொகை பூஜ்ஜியம்.')},
  {st:'gen',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the frequency and the turns.','பயணம் முடிந்தது. அதிர்வெண், சுற்றுகளை மாற்றுங்கள்.')}],
 build:function(x){var cz=C[2],cy=C[1];
  x.poles=x.static('g',function(m,mat){m.box(V.mul(V.mtr(C[0]-1.15,cy,cz),V.msc(.5,.9,.7)),[.85,.2,.2],mat(.4,40));m.box(V.mul(V.mtr(C[0]+1.15,cy,cz),V.msc(.5,.9,.7)),[.2,.3,.85],mat(.4,40));m.cyl(V.mseg([C[0],.8,cz],[C[0],2.15,cz],.02),[.7,.7,.75],mat(.9,80),10,1,false);m.box(V.mul(V.mtr(C[0],.93,cz),V.msc(2.5,.12,1.0)),[.2,.22,.26],mat(0,30))});
  x.poles2=x.static('g3',function(m,mat){m.box(V.mul(V.mtr(C[0]-1.15,cy,cz),V.msc(.5,.9,.7)),[.85,.2,.2],mat(.4,40));m.box(V.mul(V.mtr(C[0]+1.15,cy,cz),V.msc(.5,.9,.7)),[.2,.3,.85],mat(.4,40));m.cyl(V.mseg([C[0],.8,cz],[C[0],2.15,cz],.02),[.7,.7,.75],mat(.9,80),10,1,false);m.box(V.mul(V.mtr(C[0],.93,cz),V.msc(2.5,.12,1.0)),[.2,.22,.26],mat(0,30))});
  x.bA=x.arrows('g',6);x.bA2=x.arrows('g3',6);x.coil=x.segs('g',8,{geo:'cylM'});x.coil3=x.segs('g3',24,{geo:'cylM'});x.nA=x.arrows('g',1);x.lamp=x.dots('g',1,{geo:'sph',blend:true,alpha:.9});
  var mk=function(g,pos){return x.panel(g,{pos:pos,yaw:-.4,w:1.55,pw:900,ph:520,every:.05,draw:function(c,W,H2,ta,S){var Z=S.x,th=Z.th||0,xs=[],ys=[],ps=[];for(var i=0;i<=180;i++){var a=i/180*2*PI*2;xs.push(a*180/PI);ys.push(Z.em*Math.sin(a));ps.push(Z.Phim*Math.cos(a))}
    var series=[{x:xs,y:ys,color:'#fc6',label:'ε (V)'}];if(S.station===0)series.push({x:xs,y:ps.map(function(p){return p/Z.Phim*Z.em*.8}),color:'#6cf',label:ta?'Φ (அளவீடு)':'Φ (scaled)'});
    else{series=[{x:xs,y:xs.map(function(a){return Z.em*Math.sin(a*PI/180)}),color:'#f66',label:ta?'நிலை 1':'phase 1'},{x:xs,y:xs.map(function(a){return Z.em*Math.sin(a*PI/180-2*PI/3)}),color:'#fc6',label:ta?'நிலை 2':'phase 2'},{x:xs,y:xs.map(function(a){return Z.em*Math.sin(a*PI/180-4*PI/3)}),color:'#6cf',label:ta?'நிலை 3':'phase 3'}]}
    K.plot(c,W,H2,{title:ta?'emf, கோணத்துக்கு எதிராக':'emf against the angle of rotation',xmin:0,xmax:720,ymin:-Z.em*1.15,ymax:Z.em*1.15,series:series,vline:((th*180/PI)%720+720)%720,xfmt:function(v){return v.toFixed(0)+'°'},yfmt:function(v){return v.toFixed(0)},nx:4,ny:4})}})};
  x.gpn=mk('gp',[C[0]+2.0,C[1]+.1,C[2]-.3]);x.gp3n=mk('gp3',[C[0]+2.0,C[1]+.1,C[2]-.3]);
  x.live('g',[C[0]-.1,C[1]+.95,C[2]],function(ta,S){var Z=S.x;return Z.th==null?'':'θ = '+(((Z.th*180/PI)%360+360)%360).toFixed(0)+'°   ε = '+Z.e.toFixed(0)+' V'},{w:1.0,W:640,px:34});
  x.live('g3',[C[0]-.1,C[1]+1.0,C[2]],function(ta,S){var Z=S.x;return Z.th==null?'':(ta?'நிலைகளின் கூட்டுத்தொகை = ':'sum of the three = ')+Z.sum.toFixed(1)+' V'},{w:1.2,W:760,px:34})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,A=GA,om=2*PI*v.f;Z.em=v.N*v.B*A*om;Z.Phim=v.B*A;Z.om=om;
  var b=x.bA.begin(),b2=x.bA2.begin();[-.4,-.15,.15,.4].forEach(function(dy){b.add([C[0]-.8,C[1]+dy,C[2]],[C[0]+.8,C[1]+dy,C[2]],.012,col.cyan,.7);b2.add([C[0]-.8,C[1]+dy,C[2]],[C[0]+.8,C[1]+dy,C[2]],.012,col.cyan,.7)});b.end();b2.end()},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,om=2*PI*v.rps;Z.th=(Z.th||0)+dt*om;var th=Z.th,cy=C[1],cz=C[2];
  var drawCoil=function(set,ang,col2,yaw){var n=[Math.cos(ang),0,Math.sin(ang)],u=[-Math.sin(ang),0,Math.cos(ang)],hw=GW/2,hh=GH/2,p=[add3([C[0],cy-hh,cz],mul3(u,-hw)),add3([C[0],cy-hh,cz],mul3(u,hw)),add3([C[0],cy+hh,cz],mul3(u,hw)),add3([C[0],cy+hh,cz],mul3(u,-hw))];
    for(var i=0;i<4;i++)set.add(p[i],p[(i+1)%4],.014,col2)};
  var s1=x.coil.begin();if(S.station===0){drawCoil(s1,th,[.9,.6,.3]);s1.add([C[0],.95,cz],[C[0],cy-GH/2,cz],.014,[.8,.8,.85]);s1.add([C[0],cy+GH/2,cz],[C[0],cy+GH/2+.2,cz],.014,[.8,.8,.85])}s1.end();
  var s3=x.coil3.begin();if(S.station===1){drawCoil(s3,th,[.95,.3,.3]);drawCoil(s3,th+2*PI/3,[.95,.8,.3]);drawCoil(s3,th+4*PI/3,[.3,.7,.95])}s3.end();
  Z.e=Z.em*Math.sin(th);Z.sum=Z.em*(Math.sin(th)+Math.sin(th-2*PI/3)+Math.sin(th-4*PI/3));
  var na=x.nA.begin();if(S.station===0){var n=[Math.cos(th),0,Math.sin(th)];na.add([C[0],cy,cz],add3([C[0],cy,cz],mul3(n,.4)),.012,col.yellow)}na.end();
  var lp=x.lamp.begin();if(S.station===0){var br=clamp(Math.abs(Z.e)/Z.em,0,1);lp.add([C[0]+.9,cy+.75,cz],.07+.04*br,[1,.9,.4],.3+.7*br)}lp.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;row('Peak emf ε_m = NBAω','உச்ச emf ε_m = NBAω',F(Z.em,'V',3));row('Angular frequency ω = 2πf','கோண அதிர்வெண் ω = 2πf',Z.om.toFixed(1)+' rad/s');row('Coil area A','சுருளின் பரப்பு A','0.2 m²');
  if(Z.th!=null){if(S.station===0){row('Flux now Φ = BA cos θ','தற்போதைய பாயம் Φ = BA cos θ',F(Z.Phim*Math.cos(Z.th),'Wb',3));row('emf now ε = ε_m sin θ','தற்போதைய emf ε = ε_m sin θ',Z.e.toFixed(1)+' V')}else{row('Sum of the three emfs','மூன்று emf களின் கூட்டுத்தொகை',Z.sum.toFixed(1)+' V')}}
  row('RMS value ε_m/√2','RMS மதிப்பு ε_m/√2',F(Z.em/Math.SQRT2,'V',3));row('Time for one turn (real)','ஒரு சுற்றுக்கான காலம் (உண்மை)',F(1/v.f,'s',3))}
});
})();

/* VR modules 11-12 (transformer and eddy currents; electromagnetic waves). */
(function(){
var K=SBVR.kit,L=K.L,V=SBVR.math,C=K.C,col=K.col,PI=Math.PI,H=K.h,add3=H.add3,mul3=H.mul3,clamp=H.clamp,EPS0=H.EPS0,MU0=4e-7*PI,CL=3e8;

/* ================================================================ MODULE 11 */
K.make({id:'m11',unit:4,pages:'pp. 207, 228–231',sections:'4.2, 4.6',
 title:L('Transformer core and eddy currents','மின்மாற்றியின் உள்ளகமும் சுழல் மின்னோட்டமும்'),
 board:['Vs / Vp = Ns / Np','Is / Ip = Np / Ns (ideal)','Efficiency η = output power / input power','Laminated core: small eddy-current loss'],
 stations:[
  K.st('xf','Transformer at work','செயல்படும் மின்மாற்றி',['Np','Ns','Vp','R','core'],['x11','xp'],{dist:3.4,yaw:.45,pitch:.25}),
  K.st('ed','Eddy currents in a core','உள்ளகத்தில் சுழல் மின்னோட்டங்கள்',['nl'],['e11'],{dist:2.7,yaw:.35,pitch:.15})],
 params:[K.slider('Np','Primary turns Np','முதன்மைச் சுற்றுகள் Np',100,1000,100,200,'',0),K.slider('Ns','Secondary turns Ns','இரண்டாம் நிலைச் சுற்றுகள் Ns',100,2000,100,400,'',0),K.slider('Vp','Primary voltage Vp (rms)','முதன்மை மின்னழுத்தம் Vp (rms)',10,230,10,100,'V',0),K.slider('R','Load resistance R','சுமை மின்தடை R',10,200,10,50,'Ω',0),
  K.choice('core','Core','உள்ளகம்',{lam:L('Laminated soft iron','அடுக்கிய மென்னிரும்பு'),sol:L('Solid iron block','திடமான இரும்புத் தொகுதி')},'lam'),K.slider('nl','Number of laminations','அடுக்குகளின் எண்ணிக்கை',1,12,1,6,'',0)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the ideal-transformer relations Vs/Vp = Ns/Np and Is/Ip = Np/Ns, the load current Is = Vs/R and the powers are computed. The classical result that the eddy-current loss in a thin plate varies as the square of its thickness is used for the laminations.','உண்மை இயற்பியல்: சிறந்த மின்மாற்றி உறவுகள் Vs/Vp = Ns/Np, Is/Ip = Np/Ns, சுமை மின்னோட்டம் Is = Vs/R, திறன்கள் ஆகியவை கணக்கிடப்படுகின்றன. மெல்லிய தகட்டில் சுழல் மின்னோட்ட இழப்பு அதன் தடிமனின் இருமடிக்கு ஏற்ப மாறும் என்ற செவ்வியல் முடிவு அடுக்குகளுக்குப் பயன்படுத்தப்பட்டது.')},
  {k:'illus',t:L('ILLUSTRATIVE: the efficiency values (98 % laminated, 90 % solid) are typical figures chosen to show the effect, not measured values; the textbook states that efficiency of good transformers is 96–99 %. The flux and current arrows only show direction and size in a schematic way. The lamp glows in proportion to the output power.','விளக்கத்திற்காக: திறன் மதிப்புகள் (அடுக்கியது 98 %, திடம் 90 %) விளைவைக் காட்ட எடுத்த வழக்கமான எண்கள், அளவிடப்பட்டவை அல்ல; நல்ல மின்மாற்றிகளின் திறன் 96–99 % என நூல் கூறுகிறது. பாய, மின்னோட்ட அம்புகள் திசையையும் அளவையும் திட்ட வடிவில் மட்டுமே காட்டுகின்றன. விளக்கு வெளியீட்டுத் திறனுக்கு விகிதமாக ஒளிரும்.')}],
 hotspots:[
  {id:'a',st:['xf'],pos:[C[0]-.75,C[1]+.85,C[2]],name:L('Primary coil','முதன்மைச் சுருள்'),text:L('The alternating voltage Vp is applied here. The changing current produces a changing flux in the iron core.','மாறுதிசை மின்னழுத்தம் Vp இங்கு அளிக்கப்படுகிறது. மாறும் மின்னோட்டம் இரும்பு உள்ளகத்தில் மாறும் பாயத்தை உண்டாக்குகிறது.')},
  {id:'b',st:['xf'],pos:[C[0]+.75,C[1]+.85,C[2]],name:L('Secondary coil','இரண்டாம் நிலைச் சுருள்'),text:L('The same changing flux links this coil, so an emf Vs = Vp Ns/Np is induced. More turns give a larger voltage.','அதே மாறும் பாயம் இச்சுருளை இணைப்பதால் emf Vs = Vp Ns/Np தூண்டப்படுகிறது. சுற்றுகள் அதிகமானால் மின்னழுத்தம் அதிகம்.')},
  {id:'c',st:['xf'],pos:[C[0],C[1]+1.15,C[2]],name:L('Iron core','இரும்பு உள்ளகம்'),text:L('The core guides the flux from the primary to the secondary. It is made of insulated thin sheets to reduce eddy currents.','உள்ளகம் பாயத்தை முதன்மையிலிருந்து இரண்டாம் நிலைக்கு வழிநடத்துகிறது. சுழல் மின்னோட்டங்களைக் குறைக்க மின்காப்பிட்ட மெல்லிய தகடுகளால் ஆனது.')},
  {id:'d',st:['ed'],pos:[C[0]-.7,C[1]+.7,C[2]],name:L('Eddy currents','சுழல் மின்னோட்டங்கள்'),text:L('A changing flux induces circulating currents inside a solid conductor. They heat the metal and waste energy. Thin insulated plates confine the loops and cut the loss.','மாறும் பாயம் திடக் கடத்தியின் உள்ளே சுழலும் மின்னோட்டங்களைத் தூண்டுகிறது. அவை உலோகத்தைச் சூடாக்கி ஆற்றலை வீணாக்குகின்றன. மெல்லிய மின்காப்புத் தகடுகள் சுழல்களைக் கட்டுப்படுத்தி இழப்பைக் குறைக்கின்றன.')}],
 objectives:[L('Use Vs/Vp = Ns/Np and Is/Ip = Np/Ns for an ideal transformer.','சிறந்த மின்மாற்றிக்கு Vs/Vp = Ns/Np, Is/Ip = Np/Ns ஐப் பயன்படுத்துதல்.'),L('Explain eddy currents and why a laminated core is used.','சுழல் மின்னோட்டங்களையும் அடுக்கு உள்ளகம் பயன்படுவதன் காரணத்தையும் விளக்குதல்.')],
 quiz:[
  {q:L('Np = 200, Ns = 400, Vp = 100 V. The secondary voltage is:','Np = 200, Ns = 400, Vp = 100 V. இரண்டாம் நிலை மின்னழுத்தம்:'),o:[L('200 V','200 V'),L('50 V','50 V'),L('100 V','100 V'),L('400 V','400 V')],a:0,why:L('Vs = Vp Ns/Np = 100 × 2.','Vs = Vp Ns/Np = 100 × 2.')},
  {q:L('A step-up transformer has, compared with the primary current, a secondary current that is:','ஏற்று மின்மாற்றியில் இரண்டாம் நிலை மின்னோட்டம், முதன்மை மின்னோட்டத்தை விட:'),o:[L('smaller','குறைவு'),L('larger','அதிகம்'),L('equal','சமம்'),L('zero','பூஜ்ஜியம்')],a:0,why:L('Is/Ip = Np/Ns < 1 for a step-up transformer.','ஏற்று மின்மாற்றிக்கு Is/Ip = Np/Ns < 1.')},
  {q:L('Laminating the core reduces:','உள்ளகத்தை அடுக்குவதால் குறைவது:'),o:[L('eddy-current loss','சுழல் மின்னோட்ட இழப்பு'),L('the primary voltage','முதன்மை மின்னழுத்தம்'),L('the number of turns','சுற்றுகளின் எண்ணிக்கை'),L('the frequency','அதிர்வெண்')],a:0,why:L('Thin insulated plates confine the induced current loops.','மெல்லிய மின்காப்புத் தகடுகள் தூண்டப்பட்ட மின்னோட்டச் சுழல்களைக் கட்டுப்படுத்துகின்றன.')}],
 tour:[
  {st:'xf',tag:'real',dur:22,set:{Np:200,Ns:400,Vp:100,R:50,core:'lam'},reset:true,t:L('This transformer has 200 primary turns and 400 secondary turns. The alternating primary current sets up a changing flux in the iron core, and the same flux links the secondary. The secondary voltage is the primary voltage times Ns over Np, which is twice here. Read the voltages in the panel.','இம்மின்மாற்றியில் 200 முதன்மைச் சுற்றுகளும் 400 இரண்டாம் நிலைச் சுற்றுகளும் உள்ளன. மாறுதிசை முதன்மை மின்னோட்டம் இரும்பு உள்ளகத்தில் மாறும் பாயத்தை உருவாக்குகிறது; அதே பாயம் இரண்டாம் நிலையை இணைக்கிறது. இரண்டாம் நிலை மின்னழுத்தம் = முதன்மை மின்னழுத்தம் × Ns / Np; இங்கு இருமடங்கு. பலகையில் மின்னழுத்தங்களைப் பாருங்கள்.')},
  {st:'xf',tag:'real',dur:16,set:{Ns:100,Np:400},reset:false,t:L('Now the secondary has fewer turns than the primary, so it steps the voltage down and the secondary current becomes larger than the primary current. The product of voltage and current stays nearly the same.','இப்போது இரண்டாம் நிலையில் முதன்மையை விடக் குறைவான சுற்றுகள்; எனவே மின்னழுத்தம் குறைகிறது, இரண்டாம் நிலை மின்னோட்டம் முதன்மையை விட அதிகமாகிறது. மின்னழுத்தம் × மின்னோட்டம் ஏறத்தாழ மாறாமல் இருக்கும்.')},
  {st:'xf',tag:'mix',dur:14,set:{core:'sol',Np:200,Ns:400},reset:false,t:L('With a solid iron core the eddy-current loss is larger, so the efficiency in the panel falls. The efficiency values are illustrative typical numbers.','திடமான இரும்பு உள்ளகத்தில் சுழல் மின்னோட்ட இழப்பு அதிகம்; எனவே பலகையில் திறன் குறைகிறது. திறன் மதிப்புகள் விளக்கத்திற்கான வழக்கமான எண்கள்.')},
  {st:'ed',tag:'real',dur:20,set:{nl:1},reset:true,t:L('Here is the core seen along the flux. In a solid block the changing flux drives large circulating eddy currents. Now increase the number of laminations. Each thin plate allows only a small loop, and the loss in a plate varies as the square of its thickness.','இதோ பாய திசையில் பார்க்கும் உள்ளகம். திடத் தொகுதியில் மாறும் பாயம் பெரிய சுழல் மின்னோட்டங்களை உண்டாக்குகிறது. இப்போது அடுக்குகளின் எண்ணிக்கையை அதிகரியுங்கள். ஒவ்வொரு மெல்லிய தகடும் சிறிய சுழலை மட்டுமே அனுமதிக்கிறது; தகட்டில் இழப்பு அதன் தடிமனின் இருமடிக்கு ஏற்ப மாறும்.')},
  {st:'ed',tag:'mix',dur:6,set:{nl:6},reset:false,t:L('End of the tour. Try other turns ratios and loads.','பயணம் முடிந்தது. வேறு சுற்று விகிதங்களையும் சுமைகளையும் முயலுங்கள்.')}],
 build:function(x){var cz=C[2],cy=C[1]+.35;
  var core=function(m,mat){var cc=[.55,.58,.65],ms=mat(.7,60);m.box(V.mul(V.mtr(C[0],cy+.55,cz),V.msc(1.9,.16,.2)),cc,ms);m.box(V.mul(V.mtr(C[0],cy-.55,cz),V.msc(1.9,.16,.2)),cc,ms);m.box(V.mul(V.mtr(C[0]-.75,cy,cz),V.msc(.16,1.1,.2)),cc,ms);m.box(V.mul(V.mtr(C[0]+.75,cy,cz),V.msc(.16,1.1,.2)),cc,ms)};
  x.core=x.static('x11',core);
  x.cp=x.segs('x11',2*16*2,{geo:'cylM'});x.fa=x.arrows('x11',16);x.lamp=x.dots('x11',1,{geo:'sph',blend:true,alpha:.9});
  x.live('x11',[C[0]-.75,cy-.9,cz+.2],function(ta,S){var Z=S.x;return Z.Vp==null?'':'Vp = '+Z.Vp.toFixed(0)+' V   Ip = '+Z.Ip.toFixed(2)+' A'},{w:1.0,W:640,px:34});
  x.live('x11',[C[0]+.75,cy-.9,cz+.2],function(ta,S){var Z=S.x;return Z.Vs==null?'':'Vs = '+Z.Vs.toFixed(0)+' V   Is = '+Z.Is.toFixed(2)+' A'},{w:1.0,W:640,px:34});
  x.pn=x.panel('xp',{pos:[C[0]+2.0,C[1]+.15,C[2]-.2],yaw:-.45,w:1.2,pw:700,ph:420,every:.1,draw:function(c,W,H2,ta,S){var Z=S.x;if(Z.Vp==null)return;c.fillStyle='rgba(10,20,34,.9)';c.fillRect(0,0,W,H2);c.fillStyle='#fff';c.font='700 32px system-ui,"Nirmala UI",sans-serif';c.fillText(ta?'திறன் (P = V I)':'Power (P = V I)',24,48);
    var mx=Math.max(Z.Pin,Z.Pout,1),bar=function(y,v,cc,l){c.fillStyle=cc;c.fillRect(24,y,(W-60)*v/mx,52);c.fillStyle='#fff';c.font='600 26px system-ui,"Nirmala UI",sans-serif';c.fillText(l+'  '+v.toFixed(1)+' W',34,y+36)};
    bar(80,Z.Pin,'#2f6fb5',ta?'உள்ளீடு':'input');bar(150,Z.Pout,'#2f9d57',ta?'வெளியீடு':'output');bar(220,Z.Pin-Z.Pout,'#b5532f',ta?'இழப்பு (வெப்பம்)':'loss (heat)');c.fillStyle='#fc6';c.font='600 30px system-ui,"Nirmala UI",sans-serif';c.fillText((ta?'திறன் η = ':'efficiency η = ')+(Z.eta*100).toFixed(0)+' %',24,330);c.fillStyle='#9ab';c.font='500 22px system-ui,"Nirmala UI",sans-serif';c.fillText(ta?'η மதிப்பு விளக்கத்திற்கு':'η value is illustrative',24,372)}});
  /* eddy station */
  x.ed=x.static('e11',function(m,mat){});
  x.eb=x.boxes('e11',14,{geo:'box'});x.er=x.segs('e11',12*40,{geo:'cylG',blend:true,alpha:.9});x.ea=x.arrows('e11',12);
  x.text('e11','Flux B changes along this direction (towards you)','பாயம் B இந்தத் திசையில் (உங்களை நோக்கி) மாறுகிறது',[C[0],C[1]+1.2,C[2]],{w:1.4,W:900,px:36});
  x.live('e11',[C[0]+1.1,C[1]+.35,C[2]],function(ta,S){var Z=S.x;return Z.rel==null?'':(ta?'தொடர்புடைய இழப்பு ':'relative eddy loss ')+(Z.rel*100).toFixed(1)+' %'},{w:1.0,W:640,px:36})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x;Z.Vp=v.Vp;Z.Vs=v.Vp*v.Ns/v.Np;Z.Is=Z.Vs/v.R;Z.Pout=Z.Vs*Z.Is;Z.eta=v.core==='lam'?.98:.90;Z.Pin=Z.Pout/Z.eta;Z.Ip=Z.Pin/Z.Vp;Z.IpIdeal=Z.Is*v.Ns/v.Np;Z.rel=1/(v.nl*v.nl)},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,cy=C[1]+.35,cz=C[2],ph=Math.sin(2*PI*.5*t),cp=x.cp.begin();
  var coil=function(cx,n,c2){var turns=Math.round(4+n/150);for(var i=0;i<turns;i++){var yy=cy-.4+.8*(i+.5)/turns;cp.add([cx-.17,yy,cz+.15],[cx+.17,yy,cz+.15],.018,c2);cp.add([cx-.17,yy,cz-.15],[cx+.17,yy,cz-.15],.018,c2)}};
  if(S.station===0){coil(C[0]-.75,v.Np,[.85,.45,.25]);coil(C[0]+.75,v.Ns,[.35,.6,.85])}cp.end();
  var fa=x.fa.begin();if(S.station===0){var a=Math.abs(ph),sg=ph>=0?1:-1,pts=[[C[0]-.75,cy+.55],[C[0]+.75,cy+.55],[C[0]+.75,cy-.55],[C[0]-.75,cy-.55]];for(var i=0;i<4;i++){var p=pts[i],q=pts[(i+1)%4];if(sg<0){var tmp=p;p=q;q=tmp}var m1=[(p[0]+q[0])/2,(p[1]+q[1])/2];fa.add([p[0]*.7+m1[0]*.3,p[1]*.7+m1[1]*.3,cz+.12],[q[0]*.3+m1[0]*.7,q[1]*.3+m1[1]*.7,cz+.12],.02+.02*a,[1,.9,.3])}}fa.end();
  var lp=x.lamp.begin();if(S.station===0){var br=clamp(Z.Pout/200,.05,1);lp.add([C[0]+1.45,cy,cz],.08+.05*br,[1,.9,.4],.15+.85*br)}lp.end();
  var eb=x.eb.begin(),er=x.er.begin(),ea=x.ea.begin();
  if(S.station===1){var nl=v.nl,W=.7,Hh=.7,pw=W/nl,gap=nl>1?.012:0,glow=Math.abs(ph);
    for(var k=0;k<nl;k++){var x0=C[0]-W/2+pw*(k+.5);eb.add([x0,C[1]+.35,cz],[pw-gap,Hh,.08],[.55,.58,.65]);
      var rings=nl===1?3:1;for(var r=0;r<rings;r++){var fr=nl===1?(r+1)/rings:1,hw=(pw-gap)/2*.78*fr,hh=Hh/2*.78*fr,cx=x0,cy2=C[1]+.35,pts=[];var sg=ph>=0?1:-1;for(var j=0;j<=36;j++){var u=j/36*2*PI*sg;var cc=Math.cos(u),ss=Math.sin(u);var sx=Math.sign(cc)*Math.pow(Math.abs(cc),.5),sy=Math.sign(ss)*Math.pow(Math.abs(ss),.5);pts.push([cx+hw*sx,cy2+hh*sy,cz+.06])}
        er.poly(pts,.006+.004*glow,[1,.45+.3*(1-glow),.2],.5+.5*glow)}}
    if(nl===1){}}
  eb.end();er.end();ea.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.Vs==null)return;
  if(S.station===0){row('Secondary voltage Vs = Vp Ns/Np','இரண்டாம் நிலை மின்னழுத்தம் Vs = Vp Ns/Np',F(Z.Vs,'V',3));row('Type','வகை',Z.Vs>Z.Vp?(ta?'ஏற்று மின்மாற்றி':'step-up'):Z.Vs<Z.Vp?(ta?'இறக்கு மின்மாற்றி':'step-down'):(ta?'சம மின்னழுத்தம்':'equal'));row('Load current Is = Vs/R','சுமை மின்னோட்டம் Is = Vs/R',F(Z.Is,'A',3));row('Ideal primary current Ip = Is Ns/Np','சிறந்த முதன்மை மின்னோட்டம் Ip = Is Ns/Np',F(Z.IpIdeal,'A',3));
    row('Output power Vs·Is','வெளியீட்டுத் திறன் Vs·Is',F(Z.Pout,'W',3));row('Efficiency (illustrative)','திறன் (விளக்கம்)',(Z.eta*100).toFixed(0)+' %')}
  else{row('Number of laminations','அடுக்குகளின் எண்ணிக்கை',String(v.nl));row('Eddy loss relative to a solid block','திடத் தொகுதியுடன் ஒப்பிட்ட சுழல் இழப்பு',(Z.rel*100).toFixed(2)+' %');row('Rule','விதி',ta?'இழப்பு ∝ (தடிமன்)²':'loss ∝ (thickness)²')}}
});

/* ================================================================ MODULE 12 */
var BANDS=[{id:'radio',f:1e8,en:'Radio (FM, 100 MHz)',ta:'வானொலி (FM, 100 MHz)',c:[.9,.5,.3]},{id:'micro',f:1e10,en:'Microwave (10 GHz)',ta:'நுண்ணலை (10 GHz)',c:[.9,.7,.3]},{id:'ir',f:3e13,en:'Infrared (30 THz)',ta:'அகச்சிவப்பு (30 THz)',c:[.9,.3,.25]},{id:'vis',f:5.4e14,en:'Visible green (540 THz)',ta:'கட்புலனாகும் பச்சை (540 THz)',c:[.3,.95,.4]},{id:'uv',f:1e15,en:'Ultraviolet (1000 THz)',ta:'புற ஊதா (1000 THz)',c:[.6,.4,1]},{id:'xr',f:3e18,en:'X-ray (3×10¹⁸ Hz)',ta:'X-கதிர் (3×10¹⁸ Hz)',c:[.5,.7,1]},{id:'gam',f:3e20,en:'Gamma ray (3×10²⁰ Hz)',ta:'காமா கதிர் (3×10²⁰ Hz)',c:[.9,.9,1]}];
var BL={};BANDS.forEach(function(b){BL[b.id]=L(b.en,b.ta)});
K.make({id:'m12',unit:5,pages:'pp. 272–275',sections:'5.2',
 title:L('Riding an electromagnetic wave','மின்காந்த அலையுடன் ஒரு பயணம்'),
 board:['E and B are perpendicular to each other and to the direction of travel','E₀ / B₀ = c','c = f λ = 1 / √(μ₀ ε₀)','All bands travel at c in vacuum'],
 stations:[
  K.st('wv','The travelling wave','பயணிக்கும் அலை',['band','E0'],['w12'],{dist:4.4,yaw:.6,pitch:.3,target:[C[0],C[1],C[2]]}),
  K.st('sp','The spectrum','நிறமாலை',['band'],['s12'],{dist:3.4,yaw:.2,pitch:.1})],
 params:[K.choice('band','Part of the spectrum','நிறமாலைப் பகுதி',BL,'vis'),K.slider('E0','Amplitude of the electric field E₀','மின்புல வீச்சு E₀',10,100,10,50,'V/m',0)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: for each band the frequency f is a typical value and the wavelength λ = c/f is computed. B₀ = E₀/c, the speed 1/√(μ₀ε₀) and the intensity I = ½ ε₀ c E₀² are computed from the constants. E and B are in phase and perpendicular.','உண்மை இயற்பியல்: ஒவ்வொரு பட்டைக்கும் அதிர்வெண் f ஒரு வழக்கமான மதிப்பு; அலைநீளம் λ = c/f கணக்கிடப்படுகிறது. B₀ = E₀/c, வேகம் 1/√(μ₀ε₀), செறிவு I = ½ ε₀ c E₀² ஆகியவை மாறிலிகளிலிருந்து கணக்கிடப்படுகின்றன. E, B ஒரே நிலையில், ஒன்றுக்கொன்று செங்குத்தாக உள்ளன.')},
  {k:'illus',t:L('ILLUSTRATIVE and NOT TO SCALE: the picture shows the same size of wave and the same slow motion for every band, because the real wavelengths run from kilometres to far below an atom and the real frequencies are far too fast to see. Only the numbers in the panel are real. The B arrows are drawn longer than E/c to be visible.','விளக்கத்திற்காக, அளவுக்கேற்ப அல்ல: உண்மை அலைநீளங்கள் கிலோமீட்டர் முதல் அணுவை விடச் சிறியது வரை இருப்பதாலும், உண்மை அதிர்வெண்கள் பார்க்க முடியாத அளவு வேகமாக இருப்பதாலும், ஒவ்வொரு பட்டைக்கும் அதே அளவு அலையும் அதே மெதுவான இயக்கமும் காட்டப்படுகிறது. பலகையிலுள்ள எண்கள் மட்டுமே உண்மை. B அம்புகள் தெரியும்படி E/c ஐ விட நீளமாக வரையப்பட்டுள்ளன.')}],
 hotspots:[
  {id:'a',st:['wv'],pos:[C[0]-1.6,C[1]+.9,C[2]],name:L('Electric field E','மின்புலம் E'),text:L('The electric field oscillates up and down (the y direction) as the wave moves.','அலை நகரும்போது மின்புலம் மேலும் கீழும் (y திசை) அலைவுறுகிறது.')},
  {id:'b',st:['wv'],pos:[C[0]-1.6,C[1]-.1,C[2]+.8],name:L('Magnetic field B','காந்தப்புலம் B'),text:L('The magnetic field oscillates sideways (the z direction), perpendicular to both E and the direction of travel. E and B rise and fall together.','காந்தப்புலம் E க்கும் பயணத் திசைக்கும் செங்குத்தாகப் பக்கவாட்டில் (z திசை) அலைவுறுகிறது. E, B இரண்டும் ஒன்றாக உயர்ந்து தாழ்கின்றன.')},
  {id:'c',st:['wv'],pos:[C[0]+1.7,C[1],C[2]],name:L('Direction of travel','பயணத் திசை'),text:L('E × B points along the direction in which the wave carries its energy.','அலை ஆற்றலைக் கொண்டு செல்லும் திசையை E × B சுட்டிக் காட்டுகிறது.')}],
 objectives:[L('State that E and B are perpendicular, in phase, and E₀/B₀ = c.','E, B செங்குத்தானவை, ஒரே நிலையிலுள்ளவை, E₀/B₀ = c எனக் கூறுதல்.'),L('Place the common EM waves in order of frequency and wavelength.','பொதுவான EM அலைகளை அதிர்வெண், அலைநீள வரிசையில் வைத்தல்.')],
 quiz:[
  {q:L('In an electromagnetic wave in vacuum, E and B are:','வெற்றிடத்தில் மின்காந்த அலையில் E, B:'),o:[L('perpendicular to each other and in phase','ஒன்றுக்கொன்று செங்குத்து, ஒரே நிலை'),L('parallel and in phase','இணை, ஒரே நிலை'),L('perpendicular and 90° out of phase','செங்குத்து, 90° நிலை வேறுபாடு'),L('parallel and out of phase','இணை, நிலை வேறுபாடு')],a:0,why:L('E ⊥ B ⊥ direction of travel, and they peak together.','E ⊥ B ⊥ பயணத் திசை; இரண்டும் ஒன்றாக உச்சமடைகின்றன.')},
  {q:L('E₀ = 60 V/m. The magnetic amplitude B₀ is:','E₀ = 60 V/m. காந்த வீச்சு B₀:'),o:[L('2×10⁻⁷ T','2×10⁻⁷ T'),L('2×10⁻⁹ T','2×10⁻⁹ T'),L('60 T','60 T'),L('1.8×10¹⁰ T','1.8×10¹⁰ T')],a:0,why:L('B₀ = E₀/c = 60 / 3×10⁸ = 2×10⁻⁷ T.','B₀ = E₀/c = 60 / 3×10⁸ = 2×10⁻⁷ T.')},
  {q:L('Which has the shortest wavelength?','எது குறைந்த அலைநீளமுடையது?'),o:[L('Gamma rays','காமா கதிர்கள்'),L('Microwaves','நுண்ணலைகள்'),L('Visible light','கட்புலனாகும் ஒளி'),L('Radio waves','வானொலி அலைகள்')],a:0,why:L('λ = c/f and gamma rays have the highest frequency.','λ = c/f; காமா கதிர்களின் அதிர்வெண் மிகப்பெரிது.')}],
 tour:[
  {st:'wv',tag:'real',dur:22,set:{band:'vis',E0:50},reset:true,t:L('Ride along an electromagnetic wave. The electric field, shown in yellow, oscillates up and down. The magnetic field, shown in cyan, oscillates sideways. They are perpendicular, in phase, and both are perpendicular to the direction of travel. The ratio of their amplitudes is the speed of light.','மின்காந்த அலையுடன் பயணம் செய்யுங்கள். மஞ்சள் நிறத்தில் காட்டப்படும் மின்புலம் மேலும் கீழும் அலைவுறுகிறது. சியான் நிறத்தில் காட்டப்படும் காந்தப்புலம் பக்கவாட்டில் அலைவுறுகிறது. அவை செங்குத்தானவை, ஒரே நிலையிலுள்ளவை; இரண்டும் பயணத் திசைக்குச் செங்குத்து. அவற்றின் வீச்சு விகிதம் ஒளியின் வேகம்.')},
  {st:'wv',tag:'mix',dur:18,set:{band:'radio'},reset:false,t:L('Change the band. The picture stays the same size, but the numbers change: the frequency and the wavelength. The product of frequency and wavelength is always the speed of light, three times ten to the eight metres per second.','பட்டையை மாற்றுங்கள். படம் அதே அளவில் இருக்கும்; எண்கள் மாறும்: அதிர்வெண்ணும் அலைநீளமும். அதிர்வெண் × அலைநீளம் எப்போதும் ஒளியின் வேகம், 3×10⁸ மீ/வி.')},
  {st:'sp',tag:'real',dur:20,set:{band:'xr'},reset:true,t:L('The spectrum arranged by frequency, from radio waves on the left to gamma rays on the right. The marker shows the chosen band. Visible light is only a tiny part of it.','அதிர்வெண் வரிசையில் நிறமாலை; இடப்புறம் வானொலி அலைகள், வலப்புறம் காமா கதிர்கள். குறிப்பான் தேர்ந்த பட்டையைக் காட்டுகிறது. கட்புலனாகும் ஒளி இதில் ஒரு சிறு பகுதியே.')},
  {st:'wv',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Pick any band and change the amplitude.','பயணம் முடிந்தது. ஏதேனும் ஒரு பட்டையைத் தேர்ந்து வீச்சை மாற்றுங்கள்.')}],
 build:function(x){var cz=C[2],cy=C[1];
  x.ax=x.static('w12',function(m,mat){m.cyl(V.mseg([C[0]-2.4,cy,cz],[C[0]+2.4,cy,cz],.01),[.6,.6,.65],mat(.2,20),8,1,false)});
  x.Ea=x.arrows('w12',60);x.Ba=x.arrows('w12',60);x.Ec=x.segs('w12',90,{geo:'cylG',blend:true,alpha:.9});x.Bc=x.segs('w12',90,{geo:'cylG',blend:true,alpha:.9});x.pk=x.arrows('w12',1);
  x.text('w12','E (electric field)','E (மின்புலம்)',[C[0]-1.5,cy+.75,cz],{w:.8,W:520,px:34,color:'#fc6'});x.text('w12','B (magnetic field)','B (காந்தப்புலம்)',[C[0]-1.5,cy,cz+.9],{w:.9,W:560,px:34,color:'#6df'});x.text('w12','direction of travel →','பயணத் திசை →',[C[0]+1.6,cy-.25,cz],{w:.9,W:560,px:34});
  x.live('w12',[C[0],cy+1.2,cz],function(ta,S){var Z=S.x;return Z.f==null?'':(ta?Z.b.ta:Z.b.en)+' · λ = '+K.fmt(Z.lam,'m',3)},{w:1.5,W:900,px:36});
  x.spp=x.panel('s12',{pos:[C[0],C[1]+.2,C[2]],yaw:0,w:3.2,pw:1600,ph:560,every:.1,draw:function(c,W,H2,ta,S){var Z=S.x;c.fillStyle='rgba(10,20,34,.92)';c.fillRect(0,0,W,H2);c.fillStyle='#fff';c.font='700 38px system-ui,"Nirmala UI",sans-serif';c.fillText(ta?'மின்காந்த நிறமாலை (அதிர்வெண் அதிகரிக்கும் வரிசை, log அளவு)':'The electromagnetic spectrum (frequency increasing, log scale)',30,56);
    var x0=60,x1=W-60,y0=150,bh=120,lo=6,hi=21,fx=function(f){return x0+(Math.log10(f)-lo)/(hi-lo)*(x1-x0)};
    BANDS.forEach(function(b,i){var cx=fx(b.f),sel=Z.b&&Z.b.id===b.id;c.fillStyle='rgba('+Math.round(b.c[0]*255)+','+Math.round(b.c[1]*255)+','+Math.round(b.c[2]*255)+','+(sel?1:.55)+')';c.fillRect(cx-90,y0,180,bh);if(sel){c.strokeStyle='#fff';c.lineWidth=6;c.strokeRect(cx-90,y0,180,bh)}
      c.fillStyle='#000';c.font='700 24px system-ui,"Nirmala UI",sans-serif';c.textAlign='center';var nm=(ta?b.ta:b.en).split(' (')[0];c.fillText(nm,cx,y0+bh/2+8);c.fillStyle='#cde';c.font='500 22px system-ui,"Nirmala UI",sans-serif';c.fillText(K.fmt(b.f,'Hz',2),cx,y0+bh+34);c.fillText('λ = '+K.fmt(CL/b.f,'m',2),cx,y0+bh+64)});
    c.textAlign='left';c.fillStyle='#fc6';c.font='600 30px system-ui,"Nirmala UI",sans-serif';c.fillText(ta?'அதிர்வெண் →':'frequency →',x0,y0+bh+140);c.fillStyle='#9ab';c.font='500 24px system-ui,"Nirmala UI",sans-serif';c.fillText(ta?'ஒவ்வொரு பட்டையிலும் ஒரு வழக்கமான அதிர்வெண் காட்டப்பட்டுள்ளது; பட்டைகள் ஒன்றோடொன்று கலக்கும்.':'One typical frequency is shown for each band; the bands blend into one another.',x0,y0+bh+200);
    c.fillText(ta?'அனைத்தும் வெற்றிடத்தில் ஒரே வேகத்தில் (c) செல்கின்றன.':'All travel at the same speed c in vacuum.',x0,y0+bh+240)}})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,b=BANDS.filter(function(q){return q.id===v.band})[0]||BANDS[3];Z.b=b;Z.f=b.f;Z.lam=CL/b.f;Z.E0=v.E0;Z.B0=v.E0/CL;Z.cc=1/Math.sqrt(MU0*EPS0);Z.I=.5*EPS0*CL*v.E0*v.E0;
  var nE=x.Ea.begin(),nB=x.Ba.begin();nE.end();nB.end()},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,cy=C[1],cz=C[2];if(S.station!==0){x.Ea.begin().end();x.Ba.begin().end();x.Ec.begin().end();x.Bc.begin().end();x.pk.begin().end();return}
  var lam=1.2,k=2*PI/lam,w=2*PI*.4,Ea=.55*v.E0/100+.2,Ba=Ea,col2=Z.b.c,ea=x.Ea.begin(),ba=x.Ba.begin(),ec=x.Ec.begin(),bc=x.Bc.begin(),N=34,pe=null,pb=null;
  for(var i=0;i<=N;i++){var X=-2.2+4.4*i/N,s=Math.sin(k*X-w*t);var xx=C[0]+X;if(i%2===0&&Math.abs(s)>.02){ea.add([xx,cy,cz],[xx,cy+Ea*s,cz],.012,[1,.85,.25]);ba.add([xx,cy,cz],[xx,cy,cz+Ba*s],.012,[.3,.9,1])}
    var ne=[xx,cy+Ea*s,cz],nb=[xx,cy,cz+Ba*s];if(pe){ec.add(pe,ne,.01,[1,.85,.25]);bc.add(pb,nb,.01,[.3,.9,1])}pe=ne;pb=nb}
  ea.end();ba.end();ec.end();bc.end();var pk=x.pk.begin();pk.add([C[0]+1.1,cy-.45,cz],[C[0]+1.9,cy-.45,cz],.02,col2);pk.end()},
 readout:function(S,ta,row,x){var Z=S.x,F=K.fmt;if(Z.f==null)return;row('Band','பட்டை',ta?Z.b.ta:Z.b.en);row('Frequency f','அதிர்வெண் f',F(Z.f,'Hz',3));row('Wavelength λ = c/f','அலைநீளம் λ = c/f',F(Z.lam,'m',3));row('Check: f × λ','சரிபார்ப்பு: f × λ',K.sci(Z.f*Z.lam,2)+' m/s');
  row('Speed 1/√(μ₀ε₀)','வேகம் 1/√(μ₀ε₀)',K.sci(Z.cc,3)+' m/s');row('Amplitude E₀','வீச்சு E₀',F(Z.E0,'V/m',3));row('Amplitude B₀ = E₀/c','வீச்சு B₀ = E₀/c',F(Z.B0,'T',3));row('Mean intensity I = ½ε₀cE₀²','சராசரி செறிவு I = ½ε₀cE₀²',F(Z.I,'W/m²',3))}
});
})();

/* VR modules 13-16 (ray and wave optics, polarisation). */
(function(){
var K=SBVR.kit,L=K.L,V=SBVR.math,C=K.C,col=K.col,PI=Math.PI,H=K.h,clamp=H.clamp,D2R=PI/180,R2D=180/PI;
function P(X,Y,Z){return[C[0]+X,C[1]+Y,C[2]+(Z||0)]}
function sg(s){return s<0?-1:1}
var MED={air:{n:1.0003,en:'Air',ta:'காற்று'},water:{n:1.333,en:'Water',ta:'நீர்'},glass:{n:1.5,en:'Glass',ta:'கண்ணாடி'},diam:{n:2.417,en:'Diamond',ta:'வைரம்'}};
var ML={};Object.keys(MED).forEach(function(k){ML[k]=L(MED[k].en+' (n = '+MED[k].n.toFixed(MED[k].n<1.01?2:3).replace(/0+$/,'')+')',MED[k].ta+' (n = '+MED[k].n.toFixed(MED[k].n<1.01?2:3).replace(/0+$/,'')+')')});
function fres(n1,n2,i){var s=n1*Math.sin(i)/n2;if(s>=1)return{R:1,Rs:1,Rp:1,t:null};var t=Math.asin(s),ci=Math.cos(i),ct=Math.cos(t),rs=(n1*ci-n2*ct)/(n1*ci+n2*ct),rp=(n2*ci-n1*ct)/(n2*ci+n1*ct);return{R:(rs*rs+rp*rp)/2,Rs:rs*rs,Rp:rp*rp,t:t}}
function legendPair(real,illus){return[{k:'real',t:real},{k:'illus',t:illus}]}

/* ================================================================ MODULE 13 */
K.make({id:'m13',unit:6,pages:'pp. 19–20',sections:'6.4',
 title:L('Total internal reflection and optical fibre','முழு அக எதிரொளிப்பும் ஒளியிழையும்'),
 board:['n₁ sin i = n₂ sin r  (Snell’s law)','sin i_c = n₂ / n₁   (n₁ > n₂)','Acceptance angle: sin i_a = √(n₁² − n₂²)','Light stays inside the core by total internal reflection'],
 stations:[
  K.st('sn','Light at a boundary','இரு ஊடக எல்லையில் ஒளி',['m1','m2','ang'],['s13'],{dist:3.8,yaw:0,pitch:0}),
  K.st('fb','Light inside an optical fibre','ஒளியிழைக்குள் ஒளி',['fn1','fn2','alpha'],['f13'],{dist:5.2,yaw:0,pitch:0})],
 params:[K.choice('m1','Upper medium (n₁)','மேல் ஊடகம் (n₁)',ML,'glass'),K.choice('m2','Lower medium (n₂)','கீழ் ஊடகம் (n₂)',ML,'air'),K.slider('ang','Angle of incidence i','படுகோணம் i',0,89,1,30,'°',0),
  K.slider('fn1','Core index n₁','உள்ளகக் குறியீடு n₁',1.40,1.60,.01,1.48,'',2),K.slider('fn2','Cladding index n₂','உறைக் குறியீடு n₂',1.30,1.58,.01,1.46,'',2),K.slider('alpha','Launch angle in air α','காற்றில் செலுத்தும் கோணம் α',0,60,1,10,'°',0)],
 presets:{},stationPresets:function(id,ta){return[]},
 legend:legendPair(L('REAL physics: Snell’s law and the critical angle are computed exactly from the refractive indices (table values for air, water, glass and diamond). The acceptance angle follows the textbook formula sin i_a = √(n₁² − n₂²).','உண்மை இயற்பியல்: ஸ்நெல் விதியும் மாறுநிலைக் கோணமும் ஒளிவிலகல் எண்களிலிருந்து சரியாகக் கணக்கிடப்படுகின்றன (காற்று, நீர், கண்ணாடி, வைரம் அட்டவணை மதிப்புகள்). ஏற்புக் கோணம் நூலின் வாய்பாடு sin i_a = √(n₁² − n₂²) படி.'),
  L('ILLUSTRATIVE: the brightness of the reflected and refracted rays uses the Fresnel formulas for unpolarised light, which is an extension beyond the textbook. The fibre is drawn far thicker than a real fibre (about 10 to 60 micrometres across), and only rays in a plane through the axis are shown.','விளக்கத்திற்காக: எதிரொளிந்த, விலகிய கதிர்களின் பிரகாசம் முனைவுறாத ஒளிக்கான ஃப்ரெனெல் வாய்பாடுகளால் கணக்கிடப்பட்டது; இது நூலுக்கு அப்பாற்பட்ட விரிவு. ஒளியிழை உண்மையை விட மிகத் தடிமனாக (உண்மையில் சுமார் 10–60 மைக்ரோமீட்டர்) வரையப்பட்டுள்ளது; அச்சு வழித் தளத்திலுள்ள கதிர்கள் மட்டும் காட்டப்படுகின்றன.')),
 hotspots:[
  {id:'a',st:['sn'],pos:P(-1.3,1.0),name:L('Incident ray','படுகதிர்'),text:L('The ray meets the boundary at the angle of incidence i, measured from the normal (the dashed line).','கதிர் செங்கோட்டிலிருந்து (புள்ளிக்கோடு) அளக்கப்படும் படுகோணம் i இல் எல்லையைச் சந்திக்கிறது.')},
  {id:'b',st:['sn'],pos:P(1.3,-1.0),name:L('Refracted ray','விலகுகதிர்'),text:L('Going into a denser medium the ray bends towards the normal. Going into a rarer medium it bends away. When i exceeds the critical angle there is no refracted ray.','அடர்ந்த ஊடகத்துக்குள் செல்லும்போது கதிர் செங்கோட்டை நோக்கி வளையும்; அடர்குறை ஊடகத்துக்குள் விலகிச் செல்லும். i மாறுநிலைக் கோணத்தை மீறினால் விலகுகதிர் இல்லை.')},
  {id:'c',st:['fb'],pos:P(0,.7),name:L('Core and cladding','உள்ளகமும் உறையும்'),text:L('The core has a higher refractive index than the cladding. Rays that strike the boundary beyond the critical angle are totally reflected again and again and stay in the fibre.','உள்ளகத்தின் ஒளிவிலகல் எண் உறையை விட அதிகம். மாறுநிலைக் கோணத்தை மீறி எல்லையைத் தாக்கும் கதிர்கள் மீண்டும் மீண்டும் முழுமையாக எதிரொளிந்து ஒளியிழையிலேயே இருக்கும்.')}],
 objectives:[L('Use Snell’s law and find the critical angle.','ஸ்நெல் விதியைப் பயன்படுத்தி மாறுநிலைக் கோணத்தைக் காணுதல்.'),L('Explain light guiding in an optical fibre and its acceptance angle.','ஒளியிழையில் ஒளி வழிநடத்தப்படுவதையும் அதன் ஏற்புக் கோணத்தையும் விளக்குதல்.')],
 quiz:[
  {q:L('Total internal reflection can occur when light travels from:','முழு அக எதிரொளிப்பு நிகழ ஒளி செல்ல வேண்டியது:'),o:[L('a denser to a rarer medium','அடர்ந்த ஊடகத்திலிருந்து அடர்குறை ஊடகத்துக்கு'),L('a rarer to a denser medium','அடர்குறை ஊடகத்திலிருந்து அடர்ந்த ஊடகத்துக்கு'),L('any medium to any medium','எந்த ஊடகத்திலிருந்தும் எதற்கும்'),L('vacuum to air','வெற்றிடத்திலிருந்து காற்றுக்கு')],a:0,why:L('sin i_c = n₂/n₁ needs n₁ > n₂.','sin i_c = n₂/n₁ க்கு n₁ > n₂ வேண்டும்.')},
  {q:L('The critical angle for glass (n = 1.5) to air is about:','கண்ணாடி (n = 1.5) – காற்றுக்கான மாறுநிலைக் கோணம் ஏறத்தாழ:'),o:[L('42°','42°'),L('30°','30°'),L('60°','60°'),L('90°','90°')],a:0,why:L('sin i_c = 1/1.5 = 0.667, so i_c ≈ 41.8°.','sin i_c = 1/1.5 = 0.667; i_c ≈ 41.8°.')},
  {q:L('For n₁ = 1.48 and n₂ = 1.46, the fibre’s numerical aperture √(n₁² − n₂²) is about:','n₁ = 1.48, n₂ = 1.46 எனில் ஒளியிழையின் எண்ணியல் துளை √(n₁² − n₂²) ஏறத்தாழ:'),o:[L('0.24','0.24'),L('0.02','0.02'),L('1.47','1.47'),L('2.9','2.9')],a:0,why:L('√(2.1904 − 2.1316) = √0.0588 ≈ 0.24.','√(2.1904 − 2.1316) = √0.0588 ≈ 0.24.')}],
 tour:[
  {st:'sn',tag:'real',dur:20,set:{m1:'air',m2:'glass',ang:40},reset:true,t:L('A ray goes from air into glass. It bends towards the normal, as n1 sine i equals n2 sine r. A little light is also reflected. Move the angle of incidence and watch the refracted angle.','கதிர் காற்றிலிருந்து கண்ணாடிக்குள் செல்கிறது. n₁ sin i = n₂ sin r என்பதால் அது செங்கோட்டை நோக்கி வளைகிறது. சிறிதளவு ஒளி எதிரொளிக்கவும் செய்கிறது. படுகோணத்தை மாற்றி விலகு கோணத்தைக் கவனியுங்கள்.')},
  {st:'sn',tag:'real',dur:22,set:{m1:'glass',m2:'air',ang:30},reset:false,t:L('Now the ray goes from glass into air and bends away from the normal. Increase the angle of incidence past the critical angle, about forty-two degrees. The refracted ray disappears and all the light is reflected: total internal reflection.','இப்போது கதிர் கண்ணாடியிலிருந்து காற்றுக்குச் சென்று செங்கோட்டிலிருந்து விலகி வளைகிறது. படுகோணத்தை மாறுநிலைக் கோணமான சுமார் நாற்பத்திரண்டு பாகையைத் தாண்டி அதிகரியுங்கள். விலகுகதிர் மறைந்து முழு ஒளியும் எதிரொளிக்கிறது: முழு அக எதிரொளிப்பு.')},
  {st:'sn',tag:'real',dur:8,set:{ang:60},reset:false,t:L('At sixty degrees in glass, the light is totally reflected.','கண்ணாடியில் அறுபது பாகையில் ஒளி முழுமையாக எதிரொளிக்கிறது.')},
  {st:'fb',tag:'real',dur:24,set:{fn1:1.48,fn2:1.46,alpha:10},reset:true,t:L('In an optical fibre the core has a slightly higher index than the cladding. A ray launched within the acceptance angle strikes the wall beyond the critical angle and is trapped, bouncing along the fibre. Increase the launch angle: beyond the acceptance angle the ray leaks out.','ஒளியிழையில் உள்ளகம் உறையை விடச் சற்று அதிக குறியீடு கொண்டது. ஏற்புக் கோணத்துக்குள் செலுத்தப்படும் கதிர் மாறுநிலைக் கோணத்தைத் தாண்டி சுவரைத் தாக்கி சிக்கிக்கொண்டு ஒளியிழை வழியே எதிரொளிந்து செல்கிறது. செலுத்து கோணத்தை அதிகரியுங்கள்: ஏற்புக் கோணத்தைத் தாண்டினால் கதிர் வெளியே கசிகிறது.')},
  {st:'fb',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the indices and the launch angle.','பயணம் முடிந்தது. குறியீடுகளையும் செலுத்து கோணத்தையும் மாற்றுங்கள்.')}],
 build:function(x){
  x.bg=x.static('s13',function(m,mat){m.box(V.mul(V.mtr(C[0],C[1]-.9,C[2]-.05),V.msc(4,1.8,.08)),[.55,.78,.95],mat(.1,60))});
  x.nrm=x.segs('s13',2,{geo:'cylG'});x.rs=x.segs('s13',6,{geo:'cylG',blend:true,alpha:.95});x.lab1=x.live('s13',P(-1.7,1.5),function(ta,S){var Z=S.x;return Z.n1==null?'':'n₁ = '+Z.n1.toFixed(3)},{w:.7,W:420,px:34});x.lab2=x.live('s13',P(-1.7,-1.9),function(ta,S){var Z=S.x;return Z.n2==null?'':'n₂ = '+Z.n2.toFixed(3)},{w:.7,W:420,px:34});
  x.live('s13',P(1.4,1.5),function(ta,S){var Z=S.x;if(Z.n1==null)return'';return Z.tir?(ta?'முழு அக எதிரொளிப்பு':'total internal reflection'):'r = '+(Z.r*R2D).toFixed(1)+'°'},{w:1.0,W:640,px:34});
  x.fbg=x.static('f13',function(m,mat){m.box(V.mul(V.mtr(C[0],C[1],C[2]-.05),V.msc(4,.62,.08)),[.45,.45,.5],mat(.1,40));m.box(V.mul(V.mtr(C[0],C[1],C[2]-.04),V.msc(4,.3,.08)),[.75,.9,1],mat(.1,70))});
  x.fr=x.segs('f13',40,{geo:'cylG',blend:true,alpha:.95});x.fd=x.dots('f13',1,{geo:'sph',blend:true,alpha:.95});
  x.text('f13','cladding (n₂)','உறை (n₂)',P(0,.5),{w:.8,W:480,px:32});x.text('f13','core (n₁)','உள்ளகம் (n₁)',P(0,-.45),{w:.8,W:480,px:32});x.text('f13','Not to scale: the real fibre is very much thinner','அளவுக்கேற்ப அல்ல: உண்மை ஒளியிழை மிக மெலிது',P(0,1.15),{w:1.5,W:880,px:34})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x;Z.n1=MED[v.m1].n;Z.n2=MED[v.m2].n;var i=v.ang*D2R,f=fres(Z.n1,Z.n2,i);Z.tir=f.t==null;Z.r=f.t;Z.R=f.R;Z.ic=Z.n1>Z.n2?Math.asin(Z.n2/Z.n1):null;
  var a=v.alpha*D2R,n1=v.fn1,n2=v.fn2;Z.NA=n1>n2?Math.sqrt(n1*n1-n2*n2):0;Z.ia=Z.NA>=1?PI/2:Math.asin(Z.NA);Z.icf=n1>n2?Math.asin(n2/n1):null;Z.th1=Math.asin(Math.sin(a)/n1);Z.wall=PI/2-Z.th1;Z.guided=n1>n2&&Math.sin(Z.wall)>=n2/n1},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t;
  var nr=x.nrm.begin(),rs=x.rs.begin();if(S.station===0){for(var k=-6;k<7;k++){nr.add(P(0,k*.2+.05),P(0,k*.2+.15),.006,[.9,.9,.9],.8)}
    var i=v.ang*D2R,f=fres(Z.n1,Z.n2,i),Lr=1.5;rs.add(P(-Math.sin(i)*Lr,Math.cos(i)*Lr),P(0,0),.022,[1,.9,.3]);rs.add(P(0,0),P(Math.sin(i)*Lr,Math.cos(i)*Lr),.012+.014*f.R,[1,.9,.3],.3+.7*f.R);
    if(f.t!=null)rs.add(P(0,0),P(Math.sin(f.t)*Lr,-Math.cos(f.t)*Lr),.012+.014*(1-f.R),[1,.9,.3],.3+.7*(1-f.R));
    rs.add(P(-1.9,0),P(1.9,0),.006,[.9,.9,.95],.8)}nr.end();rs.end();
  var fr=x.fr.begin(),fd=x.fd.begin();
  if(S.station===1){var hw=.15,len=3.6,x0=-1.8,th=Z.th1,pts=[P(x0,0)],X=x0,Y=0,dy=Math.tan(th),leak=null,guided=Z.guided,k=0;fr.add(P(x0-.7,-Math.tan(v.alpha*D2R)*.7),P(x0,0),.016,[1,.9,.3]);
    if(!guided){var hitX=x0+hw/Math.max(1e-6,dy);pts.push(P(hitX,hw));fr.add(pts[0],pts[1],.016,[1,.9,.3]);var st=fres(v.fn1,v.fn2,Z.wall);if(st.t!=null){var to=Math.atan(Math.tan(st.t)*1);fr.add(pts[1],P(hitX+.7*Math.cos(PI/2-st.t),hw+.7*Math.sin(PI/2-st.t)),.012,[1,.5,.3],.6)}}
    else{var dir=1;Y=0;while(X<x0+len&&k<30){var to=(dir>0?hw-Y:Y+hw),dx=dy>1e-5?to/dy:len*2,nx=Math.min(x0+len,X+dx),ny=Y+dir*dy*(nx-X);fr.add(P(X,Y),P(nx,ny),.016,[1,.9,.3]);pts.push(P(nx,ny));X=nx;Y=ny;if(Math.abs(Math.abs(Y)-hw)<1e-6)dir=-dir;k++}}
    var totalL=0,seg=[];for(var q=1;q<pts.length;q++){var d=Math.hypot(pts[q][0]-pts[q-1][0],pts[q][1]-pts[q-1][1]);seg.push(d);totalL+=d}
    if(totalL>0){var s=(t*.9)%1*totalL,acc=0;for(var q=0;q<seg.length;q++){if(s<=acc+seg[q]){var u=(s-acc)/Math.max(seg[q],1e-9);fd.add([pts[q][0]+(pts[q+1][0]-pts[q][0])*u,pts[q][1]+(pts[q+1][1]-pts[q][1])*u,pts[q][2]],.035,[1,1,.7],1);break}acc+=seg[q]}}}
  fr.end();fd.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.n1==null)return;
  if(S.station===0){row('Snell’s law n₁ sin i = n₂ sin r','ஸ்நெல் விதி n₁ sin i = n₂ sin r',Z.tir?(ta?'விலகுகதிர் இல்லை (முழு அக எதிரொளிப்பு)':'no refracted ray (total internal reflection)'):'r = '+(Z.r*R2D).toFixed(2)+'°');
    row('Critical angle sin i_c = n₂/n₁','மாறுநிலைக் கோணம் sin i_c = n₂/n₁',Z.ic==null?(ta?'இல்லை (n₁ ≤ n₂)':'none (n₁ ≤ n₂)'):(Z.ic*R2D).toFixed(2)+'°');row('Reflected fraction (Fresnel, unpolarised)','எதிரொளிந்த பகுதி (ஃப்ரெனெல், முனைவுறாத)',(Z.R*100).toFixed(1)+' %');row('Check n₁ sin i','சரிபார்ப்பு n₁ sin i',(Z.n1*Math.sin(v.ang*D2R)).toFixed(4))}
  else{row('Numerical aperture √(n₁² − n₂²)','எண்ணியல் துளை √(n₁² − n₂²)',Z.NA.toFixed(3));row('Acceptance angle i_a','ஏற்புக் கோணம் i_a',Z.NA>=1?'90°':(Z.ia*R2D).toFixed(2)+'°');row('Critical angle at the core wall','உள்ளகச் சுவரில் மாறுநிலைக் கோணம்',Z.icf==null?'—':(Z.icf*R2D).toFixed(2)+'°');
    row('Angle with the wall normal','சுவர்ச் செங்கோட்டுடன் கோணம்',(Z.wall*R2D).toFixed(2)+'°');row('This ray','இக்கதிர்',Z.guided?(ta?'ஒளியிழைக்குள் சிக்கியது':'trapped in the fibre'):(ta?'ஒளியிழையிலிருந்து கசிகிறது':'leaks out of the fibre'))}}
});

/* ================================================================ MODULE 14 */
var GL={bk7:{A:1.5046,B:.0042,en:'Crown glass (BK7)',ta:'கிரீடு கண்ணாடி (BK7)'},fl:{A:1.7280,B:.0160,en:'Dense flint glass (typical)',ta:'அடர் பிளின்ட் கண்ணாடி (வழக்கமானது)'}};
var GLL={};Object.keys(GL).forEach(function(k){GLL[k]=L(GL[k].en,GL[k].ta)});
function cauchy(g,lam){return GL[g].A+GL[g].B/(lam*lam)}
function prismTrace(n,A,i1){var s=Math.sin(i1)/n;var r1=Math.asin(s),r2=A-r1,sn=n*Math.sin(r2);if(sn>=1)return{tir:true,r1:r1,r2:r2};var e=Math.asin(sn);return{r1:r1,r2:r2,e:e,dev:i1+e-A}}
K.make({id:'m14',unit:6,pages:'pp. 30–41',sections:'6.6 – 6.7',
 title:L('Lenses and prisms','வில்லைகளும் முப்பட்டகங்களும்'),
 board:['1/v − 1/u = 1/f   (thin lens)','m = v / u = h′ / h','μ = sin[(A + D_m)/2] / sin(A/2)','White light is split because n depends on colour'],
 stations:[
  K.st('ln','Image formed by a thin lens','மெல்லிய வில்லையால் உருவாகும் பிம்பம்',['kind','f','u'],['l14'],{dist:6.2,yaw:0,pitch:0}),
  K.st('pr','A prism splits white light','முப்பட்டகம் வெண்ணொளியைப் பிரிக்கிறது',['glass','A','i1'],['p14'],{dist:5.0,yaw:0,pitch:0})],
 params:[K.choice('kind','Lens','வில்லை',{cx:L('Convex (converging)','குவி (குவிக்கும்)'),cc:L('Concave (diverging)','குழி (விரிக்கும்)')},'cx'),K.slider('f','Focal length |f|','குவியத் தொலைவு |f|',.3,1.2,.1,.6,'m',1),K.slider('u','Object distance u','பொருள் தொலைவு u',.3,2.5,.1,1.5,'m',1),
  K.choice('glass','Glass','கண்ணாடி',GLL,'bk7'),K.slider('A','Prism angle A','முப்பட்டகக் கோணம் A',40,70,1,60,'°',0),K.slider('i1','Angle of incidence i₁','படுகோணம் i₁',30,80,1,50,'°',0)],
 presets:{},
 legend:legendPair(L('REAL physics: image position from 1/v − 1/u = 1/f and the three principal rays are computed. For the prism, Snell’s law is applied at both faces for each colour using the Cauchy formula n = A + B/λ² with real constants for BK7 crown glass.','உண்மை இயற்பியல்: 1/v − 1/u = 1/f இலிருந்து பிம்ப இடமும் மூன்று முதன்மைக் கதிர்களும் கணக்கிடப்படுகின்றன. முப்பட்டகத்தில் ஒவ்வொரு நிறத்துக்கும் இரு முகங்களிலும் ஸ்நெல் விதி, BK7 கிரீடு கண்ணாடியின் உண்மை மாறிலிகளுடன் கொச்சி வாய்பாடு n = A + B/λ² ஆகியவற்றால் பயன்படுத்தப்படுகிறது.'),
  L('ILLUSTRATIVE: the lens is drawn as a thin line with a simple outline, and the distances are in metres on a lab scale. The flint glass constants are typical rounded values. The spread of the colours is exaggerated by the long lever arm to the screen.','விளக்கத்திற்காக: வில்லை மெல்லிய கோடாக எளிய வடிவில் வரையப்பட்டுள்ளது; தொலைவுகள் ஆய்வக அளவில் மீட்டரில் உள்ளன. பிளின்ட் கண்ணாடி மாறிலிகள் வழக்கமான முழுமையாக்கிய மதிப்புகள். திரை வரையிலான நீண்ட தொலைவால் நிறப் பரவல் மிகைப்படுத்தப்பட்டுள்ளது.')),
 hotspots:[
  {id:'a',st:['ln'],pos:P(-1.5,.45),name:L('Object','பொருள்'),text:L('The object is the yellow arrow. Three rays from its tip are enough to find the image: one parallel to the axis, one through the centre, and one through the focus.','மஞ்சள் அம்பு பொருள். அதன் முனையிலிருந்து மூன்று கதிர்கள் போதும் பிம்பத்தைக் காண: அச்சுக்கு இணையான ஒன்று, மையம் வழியே ஒன்று, குவியம் வழியே ஒன்று.')},
  {id:'b',st:['ln'],pos:P(0,.9),name:L('Lens','வில்லை'),text:L('A convex lens brings parallel rays to the focus. A concave lens spreads them as if from a virtual focus.','குவி வில்லை இணைக்கதிர்களைக் குவியத்தில் கூட்டுகிறது. குழி வில்லை அவற்றை மெய்நிகர்க் குவியத்திலிருந்து வருவது போல் விரிக்கிறது.')},
  {id:'c',st:['pr'],pos:P(0,1.0),name:L('Prism','முப்பட்டகம்'),text:L('Violet light has a larger refractive index than red, so it bends more. The minimum deviation is when the ray passes symmetrically through the prism.','செம்மையை விட ஊதாவுக்கு ஒளிவிலகல் எண் அதிகம்; எனவே அது அதிகம் வளைகிறது. கதிர் சமச்சீராகச் செல்லும்போது திசைமாற்றம் மிகச் சிறியது.')}],
 objectives:[L('Use 1/v − 1/u = 1/f and draw the principal rays.','1/v − 1/u = 1/f ஐப் பயன்படுத்தி முதன்மைக் கதிர்களை வரைதல்.'),L('Explain dispersion and find the refractive index from the minimum deviation.','நிறப்பிரிகையை விளக்கி, சிறும விலகலிலிருந்து ஒளிவிலகல் எண்ணைக் காணுதல்.')],
 quiz:[
  {q:L('An object is placed at 2f of a convex lens. The image is at:','பொருள் குவி வில்லையின் 2f இல் உள்ளது. பிம்பம் அமையும் இடம்:'),o:[L('2f on the other side, real, same size','மறுபுறம் 2f இல், மெய், சம அளவு'),L('f on the other side','மறுபுறம் f இல்'),L('at infinity','முடிவிலியில்'),L('on the same side, virtual','அதே புறம், மெய்நிகர்')],a:0,why:L('1/v = 1/f − 1/(2f) = 1/(2f).','1/v = 1/f − 1/(2f) = 1/(2f).')},
  {q:L('A concave lens always forms an image that is:','குழி வில்லை எப்போதும் உருவாக்கும் பிம்பம்:'),o:[L('virtual, erect and diminished','மெய்நிகர், நேரான, சிறிய'),L('real and inverted','மெய், தலைகீழான'),L('real and magnified','மெய், பெரிய'),L('virtual and magnified','மெய்நிகர், பெரிய')],a:0,why:L('Rays from a concave lens only appear to diverge from the image.','குழி வில்லையிலிருந்து கதிர்கள் பிம்பத்திலிருந்து விரிவது போல் மட்டுமே தோன்றும்.')},
  {q:L('In a prism, which colour is deviated the most?','முப்பட்டகத்தில் எந்த நிறம் அதிகம் விலகுகிறது?'),o:[L('Violet','ஊதா'),L('Red','சிவப்பு'),L('Green','பச்சை'),L('All equally','அனைத்தும் சமம்')],a:0,why:L('Violet has the largest refractive index.','ஊதாவுக்கு ஒளிவிலகல் எண் மிகப் பெரியது.')}],
 tour:[
  {st:'ln',tag:'real',dur:24,set:{kind:'cx',f:.6,u:1.5},reset:true,t:L('A convex lens of focal length 0.6 metre. The object is 1.5 metres away. The parallel ray passes through the focus, the central ray goes straight, and the ray through the near focus emerges parallel. Where they meet is the real, inverted image.','0.6 மீ குவியத் தொலைவுள்ள குவி வில்லை. பொருள் 1.5 மீ தொலைவில் உள்ளது. இணைக்கதிர் குவியம் வழியே செல்கிறது, மையக் கதிர் நேராகச் செல்கிறது, அருகிலுள்ள குவியம் வழிவந்த கதிர் இணையாக வெளியேறுகிறது. அவை சந்திக்கும் இடம் மெய், தலைகீழ் பிம்பம்.')},
  {st:'ln',tag:'real',dur:18,set:{u:.4},reset:false,t:L('Move the object inside the focal length. The rays no longer meet, but appear to come from behind the object: a virtual, erect, magnified image. This is how a simple magnifier works.','பொருளைக் குவியத் தொலைவுக்குள் நகர்த்துங்கள். கதிர்கள் சந்திப்பதில்லை; ஆனால் பொருளுக்குப் பின்னிருந்து வருவது போல் தோன்றும்: மெய்நிகர், நேரான, பெரிய பிம்பம். எளிய உருப்பெருக்கி இப்படித்தான் வேலை செய்கிறது.')},
  {st:'ln',tag:'real',dur:14,set:{kind:'cc',u:1.5},reset:false,t:L('With a concave lens the image is always virtual, erect and smaller.','குழி வில்லையில் பிம்பம் எப்போதும் மெய்நிகர், நேரான, சிறியது.')},
  {st:'pr',tag:'real',dur:24,set:{glass:'bk7',A:60,i1:50},reset:true,t:L('White light enters a glass prism. Each colour is refracted at both faces, and violet bends more than red because the glass has a higher index for violet. The panel gives the deviation of each colour. Change the angle of incidence and see the minimum deviation.','வெண்ணொளி கண்ணாடி முப்பட்டகத்துள் நுழைகிறது. ஒவ்வொரு நிறமும் இரு முகங்களிலும் விலகுகிறது; ஊதாவுக்குக் கண்ணாடியின் குறியீடு அதிகம் என்பதால் அது செம்மையை விட அதிகம் வளைகிறது. பலகை ஒவ்வொரு நிறத்தின் விலகலையும் தருகிறது. படுகோணத்தை மாற்றி சிறும விலகலைப் பாருங்கள்.')},
  {st:'pr',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Try the flint glass.','பயணம் முடிந்தது. பிளின்ட் கண்ணாடியை முயலுங்கள்.')}],
 build:function(x){
  x.ax=x.static('l14',function(m,mat){m.cyl(V.mseg(P(-3,0),P(3,0),.006),[.7,.7,.75],mat(.2,20),6,1,false)});
  x.ls=x.segs('l14',40,{geo:'cylG',blend:true,alpha:.95});x.lv=x.segs('l14',20,{geo:'cylG',blend:true,alpha:.5});x.ob=x.arrows('l14',3);x.fp=x.dots('l14',6,{geo:'sph',blend:true,alpha:.95});
  x.text('l14','F','F',P(0,-.15),{w:.25,W:160,px:36});x.live('l14',P(0,1.35),function(ta,S){var Z=S.x;if(Z.v==null)return'';return(Z.virt?(ta?'மெய்நிகர் பிம்பம்':'virtual image'):(ta?'மெய் பிம்பம்':'real image'))+' · '+(Z.m<0?(ta?'தலைகீழ்':'inverted'):(ta?'நேரான':'erect'))+' · |m| = '+Math.abs(Z.m).toFixed(2)},{w:1.5,W:900,px:34});
  x.pg=x.static('p14',function(m,mat){});x.pr=x.segs('p14',24,{geo:'cylG',blend:true,alpha:.95});x.pc=x.segs('p14',12,{geo:'cylG',blend:true,alpha:.85});x.scr=x.static('p14',function(m,mat){m.box(V.mul(V.mtr(C[0]+2.4,C[1],C[2]-.05),V.msc(.05,2.4,.04)),[.9,.9,.9],mat(0,10))});
  x.live('p14',P(0,1.5),function(ta,S){var Z=S.x;if(!Z.tr)return'';return'D(red) = '+(Z.tr.r.dev*R2D).toFixed(1)+'°   D(violet) = '+(Z.tr.v.dev*R2D).toFixed(1)+'°'},{w:1.6,W:960,px:34})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,f=v.kind==='cx'?v.f:-v.f,u=v.u;Z.f=f;Z.vv=u*f/(u-f);if(Math.abs(u-f)<1e-6)Z.vv=1e6;Z.v=Z.vv;Z.m=-Z.vv/u;Z.virt=(f>0&&u<f)||f<0;
  var A=v.A*D2R,i1=v.i1*D2R,cols={r:.65,g:.55,v:.42},tr={};Object.keys(cols).forEach(function(k){var n=cauchy(v.glass,cols[k]),r=prismTrace(n,A,i1);r.n=n;tr[k]=r});Z.tr=tr.r.tir||tr.v.tir||tr.g.tir?null:tr;Z.trraw=tr;
  var best=1e9,bi=0;for(var d=20;d<=89;d+=.1){var q=prismTrace(tr.g.n,A,d*D2R);if(!q.tir&&q.dev<best){best=q.dev;bi=d}}Z.Dm=best;Z.nFromDm=Math.sin((A+best)/2)/Math.sin(A/2)},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,h=.4;
  var ls=x.ls.begin(),lv=x.lv.begin(),ob=x.ob.begin(),fp=x.fp.begin();
  if(S.station===0){var f=Z.f,u=v.u,lens=Math.abs(f),ext=2.9;ob.add(P(-u,0),P(-u,h),.02,[1,.9,.3]);
    if(f>0){fp.add(P(f,0),.03,[.5,1,.6],1);fp.add(P(-f,0),.03,[.5,1,.6],1)}else{fp.add(P(-f,0),.03,[.9,.6,.5],1);fp.add(P(f,0),.03,[.9,.6,.5],1)}
    ls.add(P(0,-1.3),P(0,1.3),.012,[.7,.9,1],.9);ls.add(P(-.12,1.2),P(0,1.3),.01,[.7,.9,1],.9);ls.add(P(.12,1.2),P(0,1.3),.01,[.7,.9,1],.9);
    var c1=[1,.4,.3],c2=[.4,1,.5],c3=[.5,.7,1],y3=-h*f/(u-f);
    var d1=f>0?[f,-h]:[-f,h],n1=Math.hypot(d1[0],d1[1]);var e1=[d1[0]/n1,d1[1]/n1];
    ls.add(P(-u,h),P(0,h),.014,c1);ls.add(P(0,h),P(e1[0]*ext/e1[0],h+e1[1]*ext/e1[0]),.014,c1);if(f<0)lv.add(P(0,h),P(f,0),.01,c1,.5);
    ls.add(P(-u,h),P(0,0),.014,c2);ls.add(P(0,0),P(ext,-h/u*ext),.014,c2);
    ls.add(P(-u,h),P(0,y3),.014,c3);ls.add(P(0,y3),P(ext,y3),.014,c3);
    if(Z.virt){var xv=Z.v;lv.add(P(0,y3),P(xv,y3),.01,c3,.5);lv.add(P(0,h),P(xv,y3),.01,c1,.5);lv.add(P(0,0),P(xv,-h/u*xv),.01,c2,.5)}
    var xi=Z.v,hi=Z.m*h;if(Math.abs(xi)<ext+.5){ob.add(P(xi,0),P(xi,hi),.02,Z.virt?[.6,.6,1]:[1,.6,.9],Z.virt?.6:1)}}
  ls.end();lv.end();ob.end();fp.end();
  var pr=x.pr.begin(),pc=x.pc.begin();if(S.station===1&&Z.trraw){var A=v.A*D2R,ya=.75,hl=1.4,dl=[-Math.sin(A/2),-Math.cos(A/2)],dr=[Math.sin(A/2),-Math.cos(A/2)],ap=[0,ya],bl=[ap[0]+dl[0]*hl,ap[1]+dl[1]*hl],br=[ap[0]+dr[0]*hl,ap[1]+dr[1]*hl];
    pr.add(P(ap[0],ap[1]),P(bl[0],bl[1]),.014,[.7,.9,1]);pr.add(P(ap[0],ap[1]),P(br[0],br[1]),.014,[.7,.9,1]);pr.add(P(bl[0],bl[1]),P(br[0],br[1]),.014,[.7,.9,1]);
    var i1=v.i1*D2R,P1=[ap[0]+dl[0]*hl*.5,ap[1]+dl[1]*hl*.5],phi=i1-A/2,Lin=1.5;pc.add(P(P1[0]-Math.cos(phi)*Lin,P1[1]-Math.sin(phi)*Lin),P(P1[0],P1[1]),.014,[1,1,1],.95);
    [['r',[1,.25,.2]],['g',[.3,1,.4]],['v',[.65,.35,1]]].forEach(function(cc){var T=Z.trraw[cc[0]],psi=-A/2+T.r1,dd=[Math.cos(psi),Math.sin(psi)],den=dd[0]*dr[1]-dd[1]*dr[0],w=[ap[0]-P1[0],ap[1]-P1[1]],u=(w[0]*dr[1]-w[1]*dr[0])/den,P2=[P1[0]+dd[0]*u,P1[1]+dd[1]*u];pc.add(P(P1[0],P1[1]),P(P2[0],P2[1]),.011,cc[1],.9);
      if(!T.tir){var ph=A/2-T.e,xe=2.4,ex=[P2[0]+Math.cos(ph)*((xe-P2[0])/Math.cos(ph)),P2[1]+Math.sin(ph)*((xe-P2[0])/Math.cos(ph))];pc.add(P(P2[0],P2[1]),P(ex[0],ex[1]),.012,cc[1],.95)}})}
  pr.end();pc.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.f==null)return;
  if(S.station===0){row('Focal length f','குவியத் தொலைவு f',F(Z.f,'m',3));row('Object distance u','பொருள் தொலைவு u',F(-v.u,'m',3)+' (Cartesian)');row('Image distance v from 1/v − 1/u = 1/f','பிம்பத் தொலைவு v (1/v − 1/u = 1/f இலிருந்து)',Math.abs(Z.v)>1e5?(ta?'முடிவிலி':'at infinity'):F(Z.v,'m',3));row('Magnification m = v/u','உருப்பெருக்கம் m = v/u',Math.abs(Z.v)>1e5?'—':Z.m.toFixed(3));row('Image','பிம்பம்',Math.abs(Z.v)>1e5?'—':(Z.virt?(ta?'மெய்நிகர்':'virtual'):(ta?'மெய்':'real'))+', '+(Z.m<0?(ta?'தலைகீழ்':'inverted'):(ta?'நேரான':'erect')))}
  else{var T=Z.trraw;row('n (red 650 nm, violet 420 nm)','n (சிவப்பு 650 nm, ஊதா 420 nm)',T.r.n.toFixed(4)+' , '+T.v.n.toFixed(4));row('Deviation D (red)','விலகல் D (சிவப்பு)',T.r.tir?'—':(T.r.dev*R2D).toFixed(2)+'°');row('Deviation D (violet)','விலகல் D (ஊதா)',T.v.tir?'—':(T.v.dev*R2D).toFixed(2)+'°');row('Angular spread (violet − red)','கோணப் பரவல் (ஊதா − சிவப்பு)',T.r.tir||T.v.tir?'—':((T.v.dev-T.r.dev)*R2D).toFixed(2)+'°');
    row('Minimum deviation D_m (green)','சிறும விலகல் D_m (பச்சை)',(Z.Dm*R2D).toFixed(2)+'°');row('n = sin[(A+D_m)/2] / sin(A/2)','n = sin[(A+D_m)/2] / sin(A/2)',Z.nFromDm.toFixed(4)+' (vs '+T.g.n.toFixed(4)+')')}}
});

/* ================================================================ MODULE 15 */
function wl2rgb(nm){var r=0,g=0,b=0;if(nm<440){r=(440-nm)/60;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=(510-nm)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=(645-nm)/65}else{r=1}return[r,g,b]}
function clipFront(nx,ny,s,x0,x1,y0,y1){var tx=-ny,ty=nx,ua=null,ub=null;for(var u=-4;u<=4;u+=.02){var px=s*nx+u*tx,py=s*ny+u*ty;if(px>=x0&&px<=x1&&py>=y0&&py<=y1){if(ua==null)ua=u;ub=u}}if(ua==null)return null;return[[s*nx+ua*tx,s*ny+ua*ty],[s*nx+ub*tx,s*ny+ub*ty]]}
function sinc2(z){return Math.abs(z)<1e-9?1:Math.pow(Math.sin(z)/z,2)}
K.make({id:'m15',unit:7,pages:'pp. 56–74',sections:'7.2 – 7.4',
 title:L('Wavefronts: Huygens, interference and diffraction','அலைமுகப்புகள்: ஹைஜன்ஸ், குறுக்கீடு, விளிம்பு விளைவு'),
 board:['Huygens: every point of a wavefront is a source of secondary wavelets','Fringe width  β = λ D / d','Single slit: a sin θ = n λ  (minima)','sin i / sin r = v₁ / v₂ = λ₁ / λ₂ = n'],
 stations:[
  K.st('hg','Wavefront refraction (Huygens)','அலைமுகப்பு விலகல் (ஹைஜன்ஸ்)',['nm','inc'],['h15'],{dist:5.0,yaw:0,pitch:0}),
  K.st('yg','Young’s double slit','யங்கின் இரட்டைப் பிளவு',['lam','d','D'],['y15'],{dist:5.4,yaw:.15,pitch:.05}),
  K.st('sl','Diffraction at a single slit','ஒற்றைப் பிளவில் விளிம்பு விளைவு',['lam','a','D'],['d15'],{dist:5.4,yaw:.15,pitch:.05})],
 params:[K.choice('nm','Lower medium','கீழ் ஊடகம்',{water:ML.water,glass:ML.glass,diam:ML.diam},'glass'),K.slider('inc','Angle of incidence i','படுகோணம் i',0,80,1,40,'°',0),
  K.slider('lam','Wavelength λ','அலைநீளம் λ',400,700,10,550,'nm',0),K.slider('d','Slit separation d','பிளவு இடைவெளி d',.1,1,.05,.5,'mm',2),K.slider('D','Distance to the screen D','திரைக்கான தொலைவு D',.5,2,.1,1,'m',1),K.slider('a','Slit width a','பிளவு அகலம் a',.02,.2,.01,.06,'mm',2)],
 presets:{},
 legend:legendPair(L('REAL physics: the wavefront spacing in each medium, the refraction law, the fringe width β = λD/d and the intensity pattern (two-slit cos² fringes under a single-slit envelope) are all computed from the numbers you set. The graph scale is in real millimetres on the screen.','உண்மை இயற்பியல்: ஒவ்வொரு ஊடகத்திலும் அலைமுகப்பு இடைவெளி, விலகல் விதி, பட்டை அகலம் β = λD/d, செறிவு வடிவம் (ஒற்றைப் பிளவு உறையின் கீழ் இரட்டைப் பிளவு cos² பட்டைகள்) ஆகிய அனைத்தும் நீங்கள் அமைக்கும் எண்களிலிருந்து கணக்கிடப்படுகின்றன. வரைபட அளவு திரையில் உண்மை மில்லிமீட்டர்.'),
  L('ILLUSTRATIVE and NOT TO SCALE: the circular ripples near the slits use a wavelength of about 14 cm and a separation of 50 cm so that you can see them. Real light waves are about half a micrometre long and the real slits are fractions of a millimetre apart. The ripples and the screen pattern are different drawings of the same wave idea.','விளக்கத்திற்காக, அளவுக்கேற்ப அல்ல: பிளவுகளருகே வட்ட அலைகள் தெரியும்படி சுமார் 14 cm அலைநீளமும் 50 cm இடைவெளியும் பயன்படுத்தப்பட்டுள்ளன. உண்மை ஒளி அலைகள் சுமார் அரை மைக்ரோமீட்டர் நீளம்; உண்மைப் பிளவுகள் மில்லிமீட்டரின் பின்னங்கள் இடைவெளியில் உள்ளன. அலைகளும் திரை வடிவமும் ஒரே அலைக் கருத்தின் வெவ்வேறு வரைபடங்கள்.')),
 hotspots:[
  {id:'a',st:['hg'],pos:P(-1.3,1.0),name:L('Plane wavefronts','தள அலைமுகப்புகள்'),text:L('Each line is a crest. The wavefronts are perpendicular to the ray. They move at speed v₁ in the upper medium.','ஒவ்வொரு கோடும் ஓர் முகடு. அலைமுகப்புகள் கதிருக்குச் செங்குத்து. மேல் ஊடகத்தில் அவை v₁ வேகத்தில் நகரும்.')},
  {id:'b',st:['hg'],pos:P(1.3,-1.0),name:L('Slower medium','மெதுவான ஊடகம்'),text:L('The wave is slower, so the crests are closer together (λ₂ = λ₁/n) and the wavefront turns towards the normal. This is how Huygens explains Snell’s law.','அலை மெதுவாக இருப்பதால் முகடுகள் நெருக்கமாகின்றன (λ₂ = λ₁/n); அலைமுகப்பு செங்கோட்டை நோக்கித் திரும்புகிறது. ஹைஜன்ஸ் இவ்வாறே ஸ்நெல் விதியை விளக்குகிறார்.')},
  {id:'c',st:['yg'],pos:P(0,0),name:L('Double slit','இரட்டைப் பிளவு'),text:L('Each slit acts as a new source. Where the two waves arrive in step, the screen is bright; where they arrive out of step, it is dark.','ஒவ்வொரு பிளவும் புதிய மூலமாகச் செயல்படுகிறது. இரு அலைகளும் ஒரே நிலையில் வரும் இடத்தில் திரை பிரகாசம்; வேறு நிலையில் வரும் இடத்தில் இருள்.')},
  {id:'d',st:['sl'],pos:P(0,0),name:L('Single slit','ஒற்றைப் பிளவு'),text:L('Different parts of one slit interfere with each other. The first dark fringe is where a sin θ = λ, and the central bright band is the widest.','ஒரே பிளவின் வெவ்வேறு பகுதிகள் ஒன்றோடொன்று குறுக்கிடுகின்றன. a sin θ = λ இல் முதல் இருட்பட்டை; மையப் பிரகாசப் பட்டை அகலமானது.')}],
 objectives:[L('Use Huygens’ principle to explain refraction.','ஹைஜன்ஸ் கொள்கையால் விலகலை விளக்குதல்.'),L('Use β = λD/d and a sin θ = nλ.','β = λD/d, a sin θ = nλ ஐப் பயன்படுத்துதல்.')],
 quiz:[
  {q:L('When a wave enters a denser medium, its frequency:','அலை அடர்ந்த ஊடகத்துக்குள் நுழையும்போது அதன் அதிர்வெண்:'),o:[L('stays the same','மாறாது'),L('increases','அதிகரிக்கும்'),L('decreases','குறையும்'),L('becomes zero','பூஜ்ஜியமாகும்')],a:0,why:L('Frequency is set by the source; speed and wavelength change.','அதிர்வெண்ணை மூலம் தீர்மானிக்கிறது; வேகமும் அலைநீளமும் மாறுகின்றன.')},
  {q:L('λ = 550 nm, d = 0.5 mm, D = 1 m. The fringe width is:','λ = 550 nm, d = 0.5 mm, D = 1 m. பட்டை அகலம்:'),o:[L('1.1 mm','1.1 mm'),L('0.55 mm','0.55 mm'),L('11 mm','11 mm'),L('0.11 mm','0.11 mm')],a:0,why:L('β = λD/d = 550×10⁻⁹ × 1 / 0.5×10⁻³ = 1.1 mm.','β = λD/d = 550×10⁻⁹ × 1 / 0.5×10⁻³ = 1.1 mm.')},
  {q:L('If the slit width a of a single slit is halved, the central maximum becomes:','ஒற்றைப் பிளவின் அகலம் a பாதியானால் மைய உச்சம்:'),o:[L('twice as wide','இருமடங்கு அகலம்'),L('half as wide','பாதி அகலம்'),L('unchanged','மாறாது'),L('a point','ஒரு புள்ளி')],a:0,why:L('Width = 2λD/a, which is inversely proportional to a.','அகலம் = 2λD/a; அது a க்கு எதிர் விகிதம்.')}],
 tour:[
  {st:'hg',tag:'real',dur:22,set:{nm:'glass',inc:40},reset:true,t:L('A plane wave meets a glass surface. Huygens’ idea: the part of the wavefront that touches the glass first slows down first, so the wavefront turns. Below the surface the crests are closer together because the wave is slower. The ratio of the sines of the angles is the refractive index.','தள அலை கண்ணாடி மேற்பரப்பைச் சந்திக்கிறது. ஹைஜன்ஸ் கருத்து: அலைமுகப்பில் கண்ணாடியை முதலில் தொடும் பகுதி முதலில் மெதுவாகிறது; எனவே அலைமுகப்பு திரும்புகிறது. மேற்பரப்புக்குக் கீழே அலை மெதுவாக இருப்பதால் முகடுகள் நெருக்கமாக உள்ளன. கோணங்களின் சைன் விகிதம் ஒளிவிலகல் எண்.')},
  {st:'yg',tag:'real',dur:22,set:{lam:550,d:.5,D:1},reset:true,t:L('Young’s double slit. Two slits act as two coherent sources. On the screen, bright and dark fringes appear equally spaced, with fringe width lambda D over d. Read the real fringe width in the panel.','யங்கின் இரட்டைப் பிளவு. இரு பிளவுகள் இரு ஒருபடித்தான மூலங்களாகச் செயல்படுகின்றன. திரையில் பிரகாசமான, இருண்ட பட்டைகள் சம இடைவெளியில் தோன்றுகின்றன; பட்டை அகலம் λD/d. பலகையில் உண்மைப் பட்டை அகலத்தைப் பாருங்கள்.')},
  {st:'yg',tag:'real',dur:14,set:{lam:650,d:.25},reset:false,t:L('Red light and a smaller slit separation: the fringes spread wider apart, because the fringe width is proportional to the wavelength and inversely proportional to the separation.','சிவப்பு ஒளியும் சிறிய பிளவு இடைவெளியும்: பட்டை அகலம் அலைநீளத்துக்கு நேர்விகிதமும் இடைவெளிக்கு எதிர்விகிதமும் என்பதால் பட்டைகள் அகன்று விலகுகின்றன.')},
  {st:'sl',tag:'real',dur:20,set:{lam:550,a:.06,D:1},reset:true,t:L('A single slit. The light spreads into a broad central band with weaker bands at the sides. The first dark fringe is at the angle where a sine theta equals lambda. A narrower slit spreads the light more.','ஒற்றைப் பிளவு. ஒளி அகன்ற மையப் பட்டையாகவும் பக்கங்களில் மங்கிய பட்டைகளாகவும் பரவுகிறது. a sin θ = λ ஆகும் கோணத்தில் முதல் இருட்பட்டை. பிளவு குறுகினால் ஒளி அதிகம் பரவும்.')},
  {st:'sl',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the wavelength and the slit dimensions.','பயணம் முடிந்தது. அலைநீளத்தையும் பிளவு அளவுகளையும் மாற்றுங்கள்.')}],
 build:function(x){
  x.hgb=x.static('h15',function(m,mat){m.box(V.mul(V.mtr(C[0],C[1]-.75,C[2]-.05),V.msc(3.6,1.5,.06)),[.55,.78,.95],mat(.1,60))});
  x.hf=x.segs('h15',60,{geo:'cylG',blend:true,alpha:.95});x.hr=x.arrows('h15',2);
  x.live('h15',P(1.3,1.3),function(ta,S){var Z=S.x;return Z.r==null?'':'i = '+Z.i.toFixed(0)+'°   r = '+(Z.r*R2D).toFixed(1)+'°'},{w:1.0,W:640,px:34});
  x.text('h15','v₁, λ₁','v₁, λ₁',P(-1.5,1.35),{w:.45,W:300,px:34});x.text('h15','v₂ = v₁/n, λ₂ = λ₁/n','v₂ = v₁/n, λ₂ = λ₁/n',P(-1.15,-1.35),{w:1.0,W:600,px:34});
  var wall=function(g){return x.static(g,function(m,mat){m.box(V.mul(V.mtr(C[0],C[1]+.5,C[2]),V.msc(.08,.55,.3)),[.3,.32,.38],mat(0,30));m.box(V.mul(V.mtr(C[0],C[1]-.5,C[2]),V.msc(.08,.55,.3)),[.3,.32,.38],mat(0,30));m.box(V.mul(V.mtr(C[0],C[1]+.02,C[2]),V.msc(.08,.30,.3)),[.3,.32,.38],mat(0,30))})};
  x.wy=x.static('y15',function(m,mat){var b=[.3,.32,.38];m.box(V.mul(V.mtr(C[0],C[1]+.9,C[2]),V.msc(.08,1.3,.3)),b,mat(0,30));m.box(V.mul(V.mtr(C[0],C[1]-.9,C[2]),V.msc(.08,1.3,.3)),b,mat(0,30));m.box(V.mul(V.mtr(C[0],C[1],C[2]),V.msc(.08,.3,.3)),b,mat(0,30))});
  x.wd=x.static('d15',function(m,mat){var b=[.3,.32,.38];m.box(V.mul(V.mtr(C[0],C[1]+.95,C[2]),V.msc(.08,1.5,.3)),b,mat(0,30));m.box(V.mul(V.mtr(C[0],C[1]-.95,C[2]),V.msc(.08,1.5,.3)),b,mat(0,30))});
  x.yr=x.segs('y15',1100,{geo:'cylG',blend:true,alpha:.8});x.dr=x.segs('d15',1100,{geo:'cylG',blend:true,alpha:.8});
  var mk=function(g,pos){return x.panel(g,{pos:pos,yaw:-.35,w:1.9,pw:1100,ph:640,every:.1,draw:function(c,W,H2,ta,S){var Z=S.x,v=S.vals,single=S.station===2,N=400,xs=[],ys=[],lam=v.lam*1e-9,Dm=v.D,dd=v.d*1e-3,aa=v.a*1e-3,ymax=single?3.2*lam*Dm/aa:5.2*lam*Dm/dd;
    for(var i=0;i<N;i++){var y=-ymax+2*ymax*i/(N-1),I=single?sinc2(PI*aa*y/(lam*Dm)):Math.pow(Math.cos(PI*dd*y/(lam*Dm)),2)*sinc2(PI*aa*y/(lam*Dm));xs.push(y*1e3);ys.push(I)}
    var rgb=wl2rgb(v.lam);c.fillStyle='#050810';c.fillRect(0,0,W,H2);var sy=0,sh=130,px0=78,px1=W-24;for(var i=0;i<N-1;i++){var f=ys[i];c.fillStyle='rgb('+Math.round(rgb[0]*255*f)+','+Math.round(rgb[1]*255*f)+','+Math.round(rgb[2]*255*f)+')';c.fillRect(px0+(px1-px0)*i/(N-1),sy+6,(px1-px0)/(N-1)+1.5,sh)}
    c.fillStyle='#fff';c.font='600 26px system-ui,"Nirmala UI",sans-serif';c.fillText(ta?'திரையில் தோற்றம்':'What the screen shows',px0,sy+sh+36);
    c.save();c.translate(0,sh+42);K.plot(c,W,H2-sh-42,{title:ta?'செறிவு (திரையில் உண்மை நிலை, mm)':'Intensity along the screen (real position, mm)',xmin:xs[0],xmax:xs[N-1],ymin:0,ymax:1.05,series:[{x:xs,y:ys,color:'#'+[rgb[0],rgb[1],rgb[2]].map(function(q){var h=Math.round(80+175*q).toString(16);return h.length<2?'0'+h:h}).join('')}],xfmt:function(q){return q.toFixed(q>=10||q<=-10?0:1)},yfmt:function(q){return q.toFixed(1)},xl:'y (mm)',nx:6,ny:3});c.restore()}})};
  x.pany=mk('y15',P(1.9,.1,-.1));x.pand=mk('d15',P(1.9,.1,-.1));
  x.live('y15',P(0,1.75),function(ta,S){var Z=S.x;return Z.beta==null?'':'β = '+K.fmt(Z.beta,'m',3)},{w:.9,W:560,px:36});
  x.live('d15',P(0,1.85),function(ta,S){var Z=S.x;return Z.cw==null?'':(ta?'மையப் பட்டை அகலம் = ':'central band width = ')+K.fmt(Z.cw,'m',3)},{w:1.5,W:880,px:36})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,lam=v.lam*1e-9;Z.nn=MED[v.nm].n;Z.i=v.inc;Z.r=Math.asin(Math.sin(v.inc*D2R)/Z.nn);Z.beta=lam*v.D/(v.d*1e-3);Z.cw=2*lam*v.D/(v.a*1e-3);Z.th1=Math.asin(Math.min(1,lam/(v.a*1e-3)))},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,tau=(t*.25)%1,hf=x.hf.begin(),hr=x.hr.begin(),yr=x.yr.begin(),dr=x.dr.begin(),lam=.34;
  if(S.station===0){var i=v.inc*D2R,r=Z.r,l2=lam/Z.nn,sI=Math.sin(i),cI=Math.cos(i),sR=Math.sin(r),cR=Math.cos(r);
    for(var m=-8;m<10;m++){var s1=lam*(m+tau),f1=clipFront(sI,-cI,s1,-1.8,1.8,0,1.5);if(f1)hf.add(P(f1[0][0],f1[0][1]),P(f1[1][0],f1[1][1]),.012,[1,.9,.3]);var s2=l2*(m+tau),f2=clipFront(sR,-cR,s2,-1.8,1.8,-1.5,0);if(f2)hf.add(P(f2[0][0],f2[0][1]),P(f2[1][0],f2[1][1]),.012,[1,.6,.3])}
    hr.add(P(-sI*1.0,cI*1.0),P(0,0),.01,[.9,.9,.9],.6);hr.add(P(0,0),P(sR*1.0,-cR*1.0),.01,[.9,.9,.9],.6)}
  else{var lv=.14,N1=S.station===1?[[0,.25],[0,-.25]]:[[0,.18],[0,.09],[0,0],[0,-.09],[0,-.18]],seg=S.station===1?yr:dr,rg=wl2rgb(v.lam);
    for(var q=0;q<N1.length;q++){for(var m=0;m<11;m++){var rad=lv*(m+tau);if(rad<.02)continue;var pts=[],na=S.station===1?18:9;for(var j=0;j<=na;j++){var th=-1.35+2.7*j/na;pts.push(P(N1[q][0]+rad*Math.cos(th),N1[q][1]+rad*Math.sin(th),0))}seg.poly(pts,.006,[.4+.6*rg[0],.4+.6*rg[1],.4+.6*rg[2]],.55)}}
    for(var k=-6;k<=6;k++){seg.add(P(-.9,k*.2),P(-.05,k*.2),.004,[.7,.8,1],.5)}}
  hf.end();hr.end();yr.end();dr.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.nn==null)return;
  if(S.station===0){row('Index of the lower medium n','கீழ் ஊடகக் குறியீடு n',Z.nn.toFixed(3));row('Angle of refraction r','விலகு கோணம் r',(Z.r*R2D).toFixed(2)+'°');row('sin i / sin r','sin i / sin r',(Math.sin(v.inc*D2R)/Math.sin(Z.r||1e-9)).toFixed(3)+(v.inc===0?' (—)':''));row('Wavelength in the lower medium λ₂ = λ₁/n','கீழ் ஊடக அலைநீளம் λ₂ = λ₁/n',(100/Z.nn).toFixed(1)+' % of λ₁');row('Speed in the lower medium v₂ = v₁/n','கீழ் ஊடக வேகம் v₂ = v₁/n',(100/Z.nn).toFixed(1)+' % of v₁')}
  else if(S.station===1){row('Fringe width β = λD/d','பட்டை அகலம் β = λD/d',F(Z.beta,'m',3));row('Path difference for the n-th bright fringe','n-வது பிரகாசப் பட்டைக்கான பாதை வேறுபாடு','n λ = '+F(v.lam*1e-9,'m',3)+' × n');row('Slit separation d','பிளவு இடைவெளி d',F(v.d*1e-3,'m',3));row('Number of fringes within the central envelope','மைய உறைக்குள் பட்டைகள்',String(Math.round(2*v.d/v.a)))}
  else{row('First minimum a sin θ = λ','முதல் இருட்புள்ளி a sin θ = λ',Z.th1>=PI/2?'—':(Z.th1*R2D).toFixed(3)+'°');row('Central band width 2λD/a','மையப் பட்டை அகலம் 2λD/a',F(Z.cw,'m',3));row('Slit width a','பிளவு அகலம் a',F(v.a*1e-3,'m',3));row('Wavelength λ','அலைநீளம் λ',F(v.lam*1e-9,'m',3))}}
});

/* ================================================================ MODULE 16 */
K.make({id:'m16',unit:7,pages:'pp. 79–87',sections:'7.5',
 title:L('Polarisation of light','ஒளியின் முனைவாக்கம்'),
 board:['Light is a transverse wave: E oscillates ⊥ to the direction of travel','Malus’ law  I = I₀ cos² θ','Unpolarised light through a polariser: I = I₀ / 2','Brewster’s law  tan i_B = n'],
 stations:[
  K.st('ma','Polariser and analyser','முனைவாக்கியும் பகுப்பாய்வியும்',['th'],['m16'],{dist:5.0,yaw:.65,pitch:.2}),
  K.st('br','Polarisation by reflection','எதிரொளிப்பால் முனைவாக்கம்',['bm','bi'],['b16'],{dist:5.0,yaw:0,pitch:0})],
 params:[K.slider('th','Analyser angle θ','பகுப்பாய்வி கோணம் θ',0,180,5,0,'°',0),K.choice('bm','Lower medium','கீழ் ஊடகம்',{water:ML.water,glass:ML.glass,diam:ML.diam},'glass'),K.slider('bi','Angle of incidence i','படுகோணம் i',0,89,1,40,'°',0)],
 presets:{},
 legend:legendPair(L('REAL physics: Malus’ law and the intensities are computed. For reflection, Brewster’s law tan i_B = n is the textbook result; the amounts of the s and p components use the Fresnel formulas, which go beyond the textbook and are labelled as such.','உண்மை இயற்பியல்: மாலஸ் விதியும் செறிவுகளும் கணக்கிடப்படுகின்றன. எதிரொளிப்பில், ப்ரூஸ்டர் விதி tan i_B = n நூலிலுள்ள முடிவு; s, p கூறுகளின் அளவுகள் நூலுக்கு அப்பாற்பட்ட ஃப்ரெனெல் வாய்பாடுகளால் கணக்கிடப்பட்டவை.'),
  L('ILLUSTRATIVE: the electric field arrows are drawn for visibility, with a lengths that follow the square root of the intensity. The unpolarised light is drawn as arrows with changing random-looking directions. The markers on the reflected ray show the two components, dots for s (perpendicular to the page) and bars for p (in the page).','விளக்கத்திற்காக: மின்புல அம்புகள் தெரிவதற்காக வரையப்பட்டவை; நீளம் செறிவின் வர்க்க மூலத்தைப் பின்பற்றுகிறது. முனைவுறாத ஒளி மாறும் தற்செயல் போன்ற திசைகளுடைய அம்புகளாக வரையப்பட்டுள்ளது. எதிரொளிந்த கதிரிலுள்ள குறிகள் இரு கூறுகளைக் காட்டுகின்றன: புள்ளிகள் s (தாளுக்குச் செங்குத்து), கோடுகள் p (தாளுக்குள்).')),
 hotspots:[
  {id:'a',st:['ma'],pos:P(-1.2,.7),name:L('Unpolarised light','முனைவுறாத ஒளி'),text:L('The electric field of ordinary light points in all directions perpendicular to the beam, changing rapidly.','சாதாரண ஒளியின் மின்புலம் கற்றைக்குச் செங்குத்தான எல்லா திசைகளிலும் வேகமாக மாறிக்கொண்டு இருக்கும்.')},
  {id:'b',st:['ma'],pos:P(-.6,.7),name:L('Polariser','முனைவாக்கி'),text:L('It passes only the component of E along its transmission axis. Half of the intensity of unpolarised light gets through.','அது தன் செலுத்து அச்சின் வழிக் கூறை மட்டுமே கடத்துகிறது. முனைவுறாத ஒளியின் செறிவில் பாதி கடக்கிறது.')},
  {id:'c',st:['ma'],pos:P(.6,.7),name:L('Analyser','பகுப்பாய்வி'),text:L('The analyser passes E cos θ, so the intensity is I₀ cos² θ. At 90° no light gets through.','பகுப்பாய்வி E cos θ ஐக் கடத்துகிறது; எனவே செறிவு I₀ cos² θ. 90° இல் ஒளி கடப்பதில்லை.')},
  {id:'d',st:['br'],pos:P(1.2,.8),name:L('Brewster angle','ப்ரூஸ்டர் கோணம்'),text:L('At the angle i_B with tan i_B = n the reflected and refracted rays are at 90° and the reflected light is completely polarised, with E perpendicular to the page.','tan i_B = n ஆகும் கோணம் i_B இல் எதிரொளிந்த, விலகிய கதிர்கள் 90° இல் இருக்கும்; எதிரொளிந்த ஒளி முழுமையாக முனைவாகி E தாளுக்குச் செங்குத்தாக இருக்கும்.')}],
 objectives:[L('Apply Malus’ law.','மாலஸ் விதியைப் பயன்படுத்துதல்.'),L('Use Brewster’s law and explain polarisation by reflection.','ப்ரூஸ்டர் விதியைப் பயன்படுத்தி எதிரொளிப்பால் முனைவாக்கத்தை விளக்குதல்.')],
 quiz:[
  {q:L('Unpolarised light of intensity I₀ passes through one polariser. The intensity is:','செறிவு I₀ உள்ள முனைவுறாத ஒளி ஒரு முனைவாக்கி வழியே செல்கிறது. செறிவு:'),o:[L('I₀/2','I₀/2'),L('I₀','I₀'),L('I₀/4','I₀/4'),L('0','0')],a:0,why:L('Average of cos² over all directions is 1/2.','எல்லா திசைகளிலும் cos² இன் சராசரி 1/2.')},
  {q:L('Two polarisers are crossed (90°). The transmitted intensity is:','இரு முனைவாக்கிகள் குறுக்காக (90°) உள்ளன. கடக்கும் செறிவு:'),o:[L('zero','பூஜ்ஜியம்'),L('I₀/2','I₀/2'),L('I₀/4','I₀/4'),L('I₀','I₀')],a:0,why:L('cos² 90° = 0.','cos² 90° = 0.')},
  {q:L('The Brewster angle for glass (n = 1.5) is about:','கண்ணாடிக்கு (n = 1.5) ப்ரூஸ்டர் கோணம் ஏறத்தாழ:'),o:[L('56.3°','56.3°'),L('41.8°','41.8°'),L('45°','45°'),L('33.7°','33.7°')],a:0,why:L('tan i_B = 1.5, so i_B = 56.3°.','tan i_B = 1.5; i_B = 56.3°.')}],
 tour:[
  {st:'ma',tag:'real',dur:24,set:{th:0},reset:true,t:L('Unpolarised light has its electric field in all directions. A polariser lets through only the component along its axis, so the light becomes polarised and its intensity halves. With the analyser parallel to the polariser, nearly all of this passes through.','முனைவுறாத ஒளியின் மின்புலம் எல்லா திசைகளிலும் உள்ளது. முனைவாக்கி தன் அச்சின் வழிக் கூறை மட்டுமே கடத்துவதால் ஒளி முனைவாகி அதன் செறிவு பாதியாகிறது. பகுப்பாய்வி முனைவாக்கிக்கு இணையாக இருந்தால் இது முழுவதும் கடந்து செல்கிறது.')},
  {st:'ma',tag:'real',dur:22,set:{th:60},reset:false,t:L('Turn the analyser to sixty degrees. Only the component E cosine theta gets through, so the intensity is I naught cosine squared theta, one quarter of the polarised intensity. At ninety degrees nothing passes.','பகுப்பாய்வியை அறுபது பாகைக்குத் திருப்புங்கள். E cos θ கூறு மட்டுமே கடக்கிறது; எனவே செறிவு I₀ cos² θ, முனைவான செறிவில் கால் பங்கு. தொண்ணூறு பாகையில் எதுவும் கடப்பதில்லை.')},
  {st:'ma',tag:'real',dur:8,set:{th:90},reset:false,t:L('Crossed at ninety degrees: darkness.','தொண்ணூறு பாகையில் குறுக்கு: இருள்.')},
  {st:'br',tag:'real',dur:24,set:{bm:'glass',bi:30},reset:true,t:L('Light reflecting from glass is partly polarised. Increase the angle of incidence to the Brewster angle, where the tangent of the angle equals the refractive index. The reflected and refracted rays are at ninety degrees and the p component of the reflected light vanishes: it is fully polarised.','கண்ணாடியிலிருந்து எதிரொளிக்கும் ஒளி பகுதி முனைவாகிறது. படுகோணத்தை ப்ரூஸ்டர் கோணத்துக்கு உயர்த்துங்கள்; அங்கு கோணத்தின் டேன்ஜென்ட் ஒளிவிலகல் எண்ணுக்குச் சமம். எதிரொளிந்த, விலகிய கதிர்கள் தொண்ணூறு பாகையில் உள்ளன; எதிரொளிந்த ஒளியின் p கூறு மறைகிறது: ஒளி முழுமையாக முனைவாகிறது.')},
  {st:'br',tag:'mix',dur:6,set:{bi:56},reset:false,t:L('End of the tour. Try water and diamond.','பயணம் முடிந்தது. நீரையும் வைரத்தையும் முயலுங்கள்.')}],
 build:function(x){
  x.mp=x.static('m16',function(m,mat){m.torus(V.mul(V.mtr(C[0]-.6,C[1],C[2]),V.mrz(PI/2)),.5,.025,[.4,.4,.45],mat(.5,50),32,8);m.torus(V.mul(V.mtr(C[0]+.6,C[1],C[2]),V.mrz(PI/2)),.5,.025,[.3,.5,.85],mat(.5,50),32,8);m.cyl(V.mseg(P(-2,0),P(2,0),.006),[.6,.6,.65],mat(.2,20),6,1,false)});
  x.ea=x.arrows('m16',40);x.ax=x.segs('m16',16,{geo:'cylG',blend:true,alpha:.7});x.src=x.dots('m16',1,{geo:'sph',blend:true,alpha:.95});
  x.text('m16','Polariser','முனைவாக்கி',P(-.6,.75),{w:.65,W:400,px:34});x.text('m16','Analyser','பகுப்பாய்வி',P(.6,.75),{w:.65,W:400,px:34});
  x.live('m16',P(0,-.85),function(ta,S){var Z=S.x;return Z.I2==null?'':(ta?'செறிவு: ':'intensity: ')+(Z.I2*100).toFixed(1)+' % I₀'},{w:1.1,W:640,px:36});
  x.pm=x.panel('m16',{pos:[C[0]+2.1,C[1]+.1,C[2]-.3],yaw:-.5,w:1.4,pw:800,ph:560,every:.1,draw:function(c,W,H2,ta,S){var v=S.vals,xs=[],ys=[];for(var i=0;i<=180;i+=2){xs.push(i);ys.push(Math.pow(Math.cos(i*D2R),2))}K.plot(c,W,H2,{title:ta?'I / I₁ = cos² θ':'I / I₁ = cos² θ',xmin:0,xmax:180,ymin:0,ymax:1.05,series:[{x:xs,y:ys,color:'#6cf'}],vline:v.th,xfmt:function(q){return q.toFixed(0)+'°'},yfmt:function(q){return q.toFixed(1)},nx:4,ny:3})}});
  x.bb=x.static('b16',function(m,mat){m.box(V.mul(V.mtr(C[0],C[1]-.9,C[2]-.05),V.msc(4,1.8,.08)),[.55,.78,.95],mat(.1,60))});
  x.br=x.segs('b16',20,{geo:'cylG',blend:true,alpha:.95});x.bd=x.dots('b16',8,{geo:'sph',blend:true,alpha:.9});x.bt=x.segs('b16',20,{geo:'cylG',blend:true,alpha:.95});
  x.live('b16',P(-1.5,1.55),function(ta,S){var Z=S.x;if(Z.iB==null)return'';return(ta?'ப்ரூஸ்டர் கோணம் ':'Brewster angle ')+(Z.iB*R2D).toFixed(1)+'°'},{w:1.2,W:760,px:34});
  x.live('b16',P(1.5,1.55),function(ta,S){var Z=S.x;if(Z.iB==null)return'';return(ta?'எதிரொளி/விலகல் இடைக்கோணம் ':'angle between reflected and refracted ')+Z.between.toFixed(1)+'°'},{w:1.9,W:1180,px:32});
  x.pb=x.panel('b16',{pos:[C[0]+2.4,C[1]-.1,C[2]-.3],yaw:-.4,w:1.4,pw:800,ph:560,every:.1,draw:function(c,W,H2,ta,S){var Z=S.x,n=Z.n,xs=[],ps=[],ss=[];for(var i=0;i<=89;i+=1){var f=fres(1.0003,n,i*D2R);xs.push(i);ps.push(f.Rp*100);ss.push(f.Rs*100)}K.plot(c,W,H2,{title:ta?'எதிரொளிப்பு (%)':'Reflectance (%)',xmin:0,xmax:90,ymin:0,ymax:100,series:[{x:xs,y:ss,color:'#6cf',label:'s'},{x:xs,y:ps,color:'#fc6',label:'p'}],vline:S.vals.bi,xfmt:function(q){return q.toFixed(0)+'°'},yfmt:function(q){return q.toFixed(0)},nx:4,ny:4})}})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x;Z.n=MED[v.bm].n;Z.iB=Math.atan(Z.n/1.0003);var f=fres(1.0003,Z.n,v.bi*D2R);Z.f=f;Z.between=f.t==null?0:180-v.bi-f.t*R2D;Z.I1=.5;Z.I2=.5*Math.pow(Math.cos(v.th*D2R),2)},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,ea=x.ea.begin(),ax=x.ax.begin(),sr=x.src.begin(),br=x.br.begin(),bd=x.bd.begin(),bt=x.bt.begin();
  if(S.station===0){sr.add(P(-2.1,0),.06,[1,.95,.6],1);var A0=.3,A1=.3/Math.SQRT2*1.0,th=v.th*D2R,A2=A1*Math.cos(th),k=2*PI/.5,w=2*PI*.6;
    for(var i=0;i<6;i++){var X=-1.8+i*.2,al=i*2.399+t*(.9+.4*(i%3)),A=A0*(.6+.4*Math.sin(i*5.1+t*2));ea.add(P(X,0),P(X,A*Math.cos(al),A*Math.sin(al)),.012,[1,.9,.5])}
    for(var i=0;i<5;i++){var X=-.4+i*.2,s=Math.sin(k*X-w*t);ea.add(P(X,0),P(X,A1*s,0),.012,[.5,.9,1])}
    for(var i=0;i<5;i++){var X=.8+i*.2,s=Math.sin(k*X-w*t);if(Math.abs(A2*s)>.005)ea.add(P(X,0),P(X,A2*s*Math.cos(th),A2*s*Math.sin(th)),.012,[.5,1,.6])}
    [[-.6,0],[.6,th]].forEach(function(q){for(var j=-3;j<=3;j++){var off=j*.14,dY=Math.cos(q[1]),dZ=Math.sin(q[1]),cx=-dZ*off,cz=dY*off;ax.add(P(q[0],cx-dY*.3*0+(-dY)*.3,cz+(-dZ)*.3),P(q[0],cx+dY*.3,cz+dZ*.3),.004,q[0]<0?[.7,.7,.75]:[.4,.6,1],.8)}})}
  else{var i=v.bi*D2R,f=Z.f,Lr=1.6;br.add(P(-Math.sin(i)*Lr,Math.cos(i)*Lr),P(0,0),.022,[1,.9,.3]);br.add(P(0,0),P(Math.sin(i)*Lr,Math.cos(i)*Lr),.012+.02*f.R,[1,.9,.3],.3+.7*Math.min(1,f.R*3));
    if(f.t!=null)br.add(P(0,0),P(Math.sin(f.t)*Lr,-Math.cos(f.t)*Lr),.012+.01*(1-f.R),[1,.9,.3],.5);br.add(P(-1.9,0),P(1.9,0),.006,[.9,.9,.95],.7);
    for(var k=0;k<5;k++){var d=.4+.25*k,cx=Math.sin(i)*d,cy=Math.cos(i)*d;bd.add(P(cx,cy,0),.012+.07*Math.sqrt(f.Rs),[.4,.8,1],.9);var px=Math.cos(i),py=-Math.sin(i),l=.14*Math.sqrt(f.Rp)*1.2;if(l>.004)bt.add(P(cx-px*l,cy-py*l),P(cx+px*l,cy+py*l),.007,[1,.75,.3],.95)}
    if(Math.abs(v.bi-Z.iB*R2D)<1.5){var o=.35;br.add(P(Math.sin(i)*o,Math.cos(i)*o),P(Math.sin(i)*o+Math.sin(Math.PI/2+i)*0,Math.cos(i)*o+0),.0001,[1,1,1],0)}}
  ea.end();ax.end();sr.end();br.end();bd.end();bt.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.n==null)return;
  if(S.station===0){row('Intensity after the polariser I₁ = I₀/2','முனைவாக்கிக்குப் பின் செறிவு I₁ = I₀/2','50 % I₀');row('Intensity after the analyser I = I₁ cos² θ','பகுப்பாய்விக்குப் பின் செறிவு I = I₁ cos² θ',(Z.I2*100).toFixed(1)+' % I₀');row('cos² θ','cos² θ',Math.pow(Math.cos(v.th*D2R),2).toFixed(3));row('Field amplitude after the analyser E = E₁ cos θ','பகுப்பாய்விக்குப் பின் புல வீச்சு E = E₁ cos θ',(Math.cos(v.th*D2R)*100).toFixed(1)+' % E₁')}
  else{row('Brewster angle tan i_B = n','ப்ரூஸ்டர் கோணம் tan i_B = n',(Z.iB*R2D).toFixed(2)+'°');row('Refraction angle r','விலகு கோணம் r',Z.f.t==null?'—':(Z.f.t*R2D).toFixed(2)+'°');row('Angle between reflected and refracted rays','எதிரொளி, விலகு கதிர்களுக்கு இடைக்கோணம்',Z.between.toFixed(2)+'°');
    row('Reflectance s (perpendicular to the page) – Fresnel','எதிரொளிப்பு s (தாளுக்குச் செங்குத்து) – ஃப்ரெனெல்',(Z.f.Rs*100).toFixed(2)+' %');row('Reflectance p (in the page) – Fresnel','எதிரொளிப்பு p (தாளுக்குள்) – ஃப்ரெனெல்',(Z.f.Rp*100).toFixed(2)+' %')}}
});
})();

/* VR modules 17-18 (microscope and telescope; photoelectric effect). */
(function(){
var K=SBVR.kit,L=K.L,V=SBVR.math,C=K.C,col=K.col,PI=Math.PI,H=K.h,clamp=H.clamp,D2R=PI/180,R2D=180/PI;
function P(X,Y,Z){return[C[0]+X,C[1]+Y,C[2]+(Z||0)]}
function wl2rgb(nm){var r=0,g=0,b=0;if(nm<380){r=.55;b=.9}else if(nm<440){r=(440-nm)/60;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=(510-nm)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=(645-nm)/65}else{r=1}return[r,g,b]}
function lensDraw(s,X,h,c){s.add(P(X,-h),P(X,h),.012,c,.9);s.add(P(X-.04,h-.06),P(X,h),.009,c,.9);s.add(P(X+.04,h-.06),P(X,h),.009,c,.9);s.add(P(X-.04,-h+.06),P(X,-h),.009,c,.9);s.add(P(X+.04,-h+.06),P(X,-h),.009,c,.9)}

/* ================================================================ MODULE 17 */
var SC=.08;
K.make({id:'m17',unit:7,pages:'pp. 87–92',sections:'7.6',
 title:L('Microscope and telescope','நுண்ணோக்கியும் தொலைநோக்கியும்'),
 board:['Simple microscope: m = 1 + D / f   (image at the near point D = 25 cm)','Compound microscope: m = (v₀ / u₀)(1 + D / fₑ)','Astronomical telescope: m = β / α = f₀ / fₑ','Tube length of a telescope in normal adjustment: L = f₀ + fₑ'],
 stations:[
  K.st('mi','Compound microscope','கூட்டு நுண்ணோக்கி',['fo','fe','dl'],['i17'],{dist:4.2,yaw:0,pitch:0}),
  K.st('te','Astronomical telescope','வானியல் தொலைநோக்கி',['tfo','tfe','alp'],['t17'],{dist:6.0,yaw:0,pitch:0})],
 params:[K.slider('fo','Objective focal length f₀','பொருளருகு வில்லைக் குவியத் தொலைவு f₀',.5,2,.1,1,'cm',1),K.slider('fe','Eyepiece focal length fₑ','கண்ணருகு வில்லைக் குவியத் தொலைவு fₑ',2,8,.5,5,'cm',1),K.slider('dl','Object just beyond the focus δ','குவியத்துக்கு அப்பால் பொருள் δ',.1,.5,.05,.2,'cm',2),
  K.slider('tfo','Objective focal length f₀','பொருள் வில்லைக் குவியத் தொலைவு f₀',60,150,10,100,'cm',0),K.slider('tfe','Eyepiece focal length fₑ','கண்ணருகு வில்லைக் குவியத் தொலைவு fₑ',2,10,1,5,'cm',0),K.slider('alp','Angle α of the distant object','தொலைவுப் பொருளின் கோணம் α',1,6,.5,3,'°',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the images are found with the thin lens formula for each lens in turn, and the magnification m = (v₀/u₀)(1 + D/fₑ) for the microscope and m = f₀/fₑ for the telescope is computed from the numbers you set. The ray angles in the telescope are true to the geometry.','உண்மை இயற்பியல்: ஒவ்வொரு வில்லைக்கும் மெல்லிய வில்லை வாய்பாட்டால் பிம்பங்கள் காணப்படுகின்றன; நுண்ணோக்கிக்கு m = (v₀/u₀)(1 + D/fₑ), தொலைநோக்கிக்கு m = f₀/fₑ ஆகியவை நீங்கள் அமைக்கும் எண்களிலிருந்து கணக்கிடப்படுகின்றன. தொலைநோக்கியில் கதிர்க் கோணங்கள் வடிவவியலுக்கு ஏற்ப உண்மையானவை.')},
  {k:'illus',t:L('ILLUSTRATIVE: both drawings use a convenient scale (the microscope 1 cm is drawn as 8 cm, the telescope 1 cm as 2 cm), the lenses are drawn as thin lines, and the object and image arrows are drawn taller than real so that you can see them.','விளக்கத்திற்காக: இரு வரைபடங்களும் வசதியான அளவுகோலைப் பயன்படுத்துகின்றன (நுண்ணோக்கியில் 1 cm ஆனது 8 cm ஆகவும் தொலைநோக்கியில் 1 cm ஆனது 2 cm ஆகவும் வரையப்பட்டுள்ளது); வில்லைகள் மெல்லிய கோடுகளாகவும் பொருள், பிம்ப அம்புகள் தெரியும்படி உண்மையை விட உயரமாகவும் வரையப்பட்டுள்ளன.')}],
 hotspots:[
  {id:'a',st:['mi'],pos:P(-.2,.55),name:L('Objective lens','பொருளருகு வில்லை'),text:L('A short focal length lens. The tiny object is just beyond its focus, so it forms a real, inverted and magnified image inside the tube.','குறுகிய குவியத் தொலைவுள்ள வில்லை. சிறிய பொருள் அதன் குவியத்துக்கு சற்று அப்பால் இருப்பதால் குழாய்க்குள் மெய், தலைகீழ், பெரிதாக்கிய பிம்பம் உருவாகிறது.')},
  {id:'b',st:['mi'],pos:P(1.3,.7),name:L('Eyepiece','கண்ணருகு வில்லை'),text:L('The eyepiece acts as a simple magnifier on the first image and gives a final, virtual image at the near point.','கண்ணருகு வில்லை முதல் பிம்பத்தின் மீது எளிய உருப்பெருக்கியாகச் செயல்பட்டு, இறுதி மெய்நிகர் பிம்பத்தை அண்மைப் புள்ளியில் தருகிறது.')},
  {id:'c',st:['te'],pos:P(0,.9),name:L('Objective of the telescope','தொலைநோக்கியின் பொருள் வில்லை'),text:L('A long focal length lens collects the parallel light from a distant object and forms a real image in its focal plane.','நீண்ட குவியத் தொலைவுள்ள வில்லை தொலைவுப் பொருளின் இணை ஒளியைச் சேகரித்து அதன் குவியத் தளத்தில் மெய் பிம்பத்தை உருவாக்குகிறது.')},
  {id:'d',st:['te'],pos:P(2.3,.5),name:L('Eyepiece','கண்ணருகு வில்லை'),text:L('In normal adjustment the lenses are fo + fe apart and the rays leave the eyepiece parallel, but at a larger angle β than they entered: m = β/α.','இயல்புச் சரிசெய்கையில் வில்லைகள் f₀ + fₑ இடைவெளியில் இருக்கும்; கதிர்கள் இணையாக வெளியேறுகின்றன, ஆனால் நுழைந்ததை விடப் பெரிய கோணம் β இல்; m = β/α.')}],
 objectives:[L('Trace the rays through a compound microscope and an astronomical telescope.','கூட்டு நுண்ணோக்கி, வானியல் தொலைநோக்கி வழியாகக் கதிர்களைப் பின்தொடர்தல்.'),L('Use m = (v₀/u₀)(1 + D/fₑ) and m = f₀/fₑ.','m = (v₀/u₀)(1 + D/fₑ), m = f₀/fₑ ஐப் பயன்படுத்துதல்.')],
 quiz:[
  {q:L('A telescope has f₀ = 100 cm and fₑ = 5 cm. Its angular magnification in normal adjustment is:','தொலைநோக்கியின் f₀ = 100 cm, fₑ = 5 cm. இயல்புச் சரிசெய்கையில் அதன் கோண உருப்பெருக்கம்:'),o:[L('20','20'),L('95','95'),L('105','105'),L('0.05','0.05')],a:0,why:L('m = f₀/fₑ = 100/5 = 20.','m = f₀/fₑ = 100/5 = 20.')},
  {q:L('The final image in a compound microscope is:','கூட்டு நுண்ணோக்கியின் இறுதிப் பிம்பம்:'),o:[L('virtual, inverted and magnified','மெய்நிகர், தலைகீழ், பெரியது'),L('real and erect','மெய், நேரானது'),L('virtual and erect, smaller','மெய்நிகர், நேரானது, சிறியது'),L('real and diminished','மெய், சிறியது')],a:0,why:L('The first image is inverted and the eyepiece does not invert it again.','முதல் பிம்பம் தலைகீழ்; கண்ணருகு வில்லை அதை மீண்டும் தலைகீழாக்குவதில்லை.')},
  {q:L('To get a large magnification from a telescope you need:','தொலைநோக்கியில் பெரிய உருப்பெருக்கம் பெற வேண்டியது:'),o:[L('a long f₀ and a short fₑ','நீண்ட f₀, குறுகிய fₑ'),L('a short f₀ and a long fₑ','குறுகிய f₀, நீண்ட fₑ'),L('equal focal lengths','சம குவியத் தொலைவுகள்'),L('a concave eyepiece only','குழி கண்ணருகு வில்லை மட்டும்')],a:0,why:L('m = f₀/fₑ.','m = f₀/fₑ.')}],
 tour:[
  {st:'mi',tag:'real',dur:26,set:{fo:1,fe:5,dl:.2},reset:true,t:L('A compound microscope. The tiny object sits just outside the focus of the objective, whose focal length is 1 centimetre. The objective forms a real, inverted, magnified image. The eyepiece, used as a magnifier, turns this into a virtual image at the near point, 25 centimetres from the eye. The total magnification is in the panel.','கூட்டு நுண்ணோக்கி. சிறிய பொருள் 1 சென்டிமீட்டர் குவியத் தொலைவுள்ள பொருளருகு வில்லையின் குவியத்துக்கு சற்று வெளியே உள்ளது. அது மெய், தலைகீழ், பெரிதாக்கிய பிம்பத்தை உருவாக்குகிறது. எளிய உருப்பெருக்கியாகப் பயன்படும் கண்ணருகு வில்லை அதை கண்ணிலிருந்து 25 சென்டிமீட்டரிலுள்ள அண்மைப் புள்ளியில் மெய்நிகர் பிம்பமாக்குகிறது. மொத்த உருப்பெருக்கம் பலகையில் உள்ளது.')},
  {st:'mi',tag:'real',dur:14,set:{dl:.1},reset:false,t:L('Put the object closer to the focus. The first image goes further away and becomes larger, so the total magnification rises, and the tube must be longer.','பொருளைக் குவியத்துக்கு அருகில் வையுங்கள். முதல் பிம்பம் தொலைவில் சென்று பெரிதாகிறது; எனவே மொத்த உருப்பெருக்கம் உயர்கிறது, குழாய் நீளமாக வேண்டும்.')},
  {st:'te',tag:'real',dur:24,set:{tfo:100,tfe:5,alp:3},reset:true,t:L('An astronomical telescope. Parallel rays from a distant object arrive at an angle alpha and the objective brings them to a focus in its focal plane. The eyepiece, one focal length beyond that image, makes them parallel again, but now at a larger angle beta. The ratio beta over alpha is f naught over f e.','வானியல் தொலைநோக்கி. தொலைவுப் பொருளின் இணைக்கதிர்கள் α கோணத்தில் வந்து பொருள் வில்லையால் அதன் குவியத் தளத்தில் குவிக்கப்படுகின்றன. அந்த பிம்பத்திலிருந்து ஒரு குவியத் தொலைவில் உள்ள கண்ணருகு வில்லை அவற்றை மீண்டும் இணையாக்குகிறது, ஆனால் இப்போது பெரிய கோணம் β இல். β/α = f₀/fₑ.')},
  {st:'te',tag:'real',dur:14,set:{tfe:2.5},reset:false,t:L('A shorter eyepiece focal length gives a larger angle and a larger magnification.','குறுகிய கண்ணருகு வில்லைக் குவியத் தொலைவு பெரிய கோணத்தையும் பெரிய உருப்பெருக்கத்தையும் தருகிறது.')},
  {st:'te',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the focal lengths.','பயணம் முடிந்தது. குவியத் தொலைவுகளை மாற்றுங்கள்.')}],
 build:function(x){
  x.ax=x.static('i17',function(m,mat){m.cyl(V.mseg(P(-2.6,0),P(3.4,0),.005),[.6,.6,.65],mat(.2,20),6,1,false)});x.ax2=x.static('t17',function(m,mat){m.cyl(V.mseg(P(-1.2,0),P(4.6,0),.005),[.6,.6,.65],mat(.2,20),6,1,false)});
  x.ls=x.segs('i17',80,{geo:'cylG',blend:true,alpha:.95});x.lv=x.segs('i17',30,{geo:'cylG',blend:true,alpha:.45});x.ar=x.arrows('i17',4);
  x.live('i17',P(.5,1.35),function(ta,S){var Z=S.x;return Z.M==null?'':(ta?'மொத்த உருப்பெருக்கம் M = ':'total magnification M = ')+Z.M.toFixed(1)},{w:1.5,W:900,px:36});
  x.text('i17','objective','பொருள் வில்லை',P(0,.55),{w:.7,W:420,px:30});x.text('i17','eyepiece','கண்ணருகு வில்லை',P(1.0,.8),{w:.7,W:420,px:30});x.text('i17','first image','முதல் பிம்பம்',P(.55,-.5),{w:.7,W:420,px:30});x.text('i17','final virtual image','இறுதி மெய்நிகர் பிம்பம்',P(-1.0,-.95),{w:1.0,W:600,px:30});
  x.ts=x.segs('t17',80,{geo:'cylG',blend:true,alpha:.95});x.tv=x.segs('t17',30,{geo:'cylG',blend:true,alpha:.45});
  x.live('t17',P(1.9,1.2),function(ta,S){var Z=S.x;return Z.tM==null?'':'m = β/α = '+Z.tM.toFixed(1)+'   (β = '+(Z.beta*R2D).toFixed(1)+'°)'},{w:1.7,W:1000,px:34});
  x.text('t17','objective (f₀)','பொருள் வில்லை (f₀)',P(0,.95),{w:.8,W:480,px:30});x.text('t17','eyepiece (fₑ)','கண்ணருகு வில்லை (fₑ)',P(2.1,.5),{w:.8,W:480,px:30});x.text('t17','scale: 1 cm drawn as 2 cm','அளவு: 1 cm ஆனது 2 cm ஆக',P(2.0,-.7),{w:1.2,W:700,px:30})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,fo=v.fo,fe=v.fe,uo=fo+v.dl,vo=uo*fo/(uo-fo),D=25,ue=fe*D/(fe+D);Z.uo=uo;Z.vo=vo;Z.m0=vo/uo;Z.ue=ue;Z.L=vo+ue;Z.Me=1+D/fe;Z.M=Z.m0*Z.Me;
  var a=v.alp*D2R;Z.tfo=v.tfo;Z.tfe=v.tfe;Z.tM=Math.atan(v.tfo/v.tfe*Math.tan(a))/a;Z.beta=Math.atan(v.tfo/v.tfe*Math.tan(a));Z.tL=v.tfo+v.tfe},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,ls=x.ls.begin(),lv=x.lv.begin(),ar=x.ar.begin(),ts=x.ts.begin(),tv=x.tv.begin();
  if(S.station===0){var s=SC,fo=v.fo*s,uo=Z.uo*s,vo=Z.vo*s,Xe=Z.L*s,fe=v.fe*s,ue=Z.ue*s,h=.045,hi=h*Z.m0,Dv=25*s,c1=[1,.45,.3],c2=[.4,1,.5];
    ar.add(P(-uo,0),P(-uo,h),.008,[1,.9,.3]);ar.add(P(vo,0),P(vo,-hi),.008,[.9,.6,1]);
    lensDraw(ls,0,.4,[.7,.9,1]);lensDraw(ls,Xe,.3,[.7,.9,1]);
    ls.add(P(-uo,h),P(0,h),.006,c1);ls.add(P(0,h),P(vo,-hi),.006,c1);ls.add(P(-uo,h),P(0,0),.006,c2);ls.add(P(0,0),P(vo,-hi),.006,c2);
    var ye=-hi,sB=hi/fe,sA=hi/ue,ext=1.1;ls.add(P(vo,ye),P(Xe,ye),.006,c1);ls.add(P(Xe,ye),P(Xe+ext,ye+sB*ext),.006,c1);ls.add(P(vo,ye),P(Xe,0),.006,c2);ls.add(P(Xe,0),P(Xe+ext,sA*ext),.006,c2);
    lv.add(P(Xe,0),P(Xe-Dv,-sA*Dv),.006,c2,.55);lv.add(P(Xe,ye),P(Xe-Dv,ye-sB*Dv),.006,c1,.55);ar.add(P(Xe-Dv,0),P(Xe-Dv,-sA*Dv),.01,[.6,.6,1],.6)}
  ls.end();lv.end();ar.end();
  if(S.station===1){var a=v.alp*D2R,fo=v.tfo*.02,fe=v.tfe*.02,Xe=fo+fe,hh=[-.18,0,.18],Q=[fo,-fo*Math.tan(a)],cc=[1,.5,.3];
    lensDraw(ts,0,.5,[.7,.9,1]);lensDraw(ts,Xe,.3,[.7,.9,1]);
    hh.forEach(function(y,i){var x0=-1.1,y0=y+Math.tan(a)*(-x0)*(-1)*-1;var y0a=y+Math.tan(a)*1.1;ts.add(P(x0,y0a),P(0,y),.008,[1,.8,.3]);ts.add(P(0,y),P(Q[0],Q[1]),.008,[1,.8,.3]);var yh=Q[1]+(Q[1]-y)/fo*fe,sl=-Q[1]/fe;ts.add(P(Q[0],Q[1]),P(Xe,yh),.008,[1,.8,.3]);ts.add(P(Xe,yh),P(Xe+1.3,yh+sl*1.3),.008,[.4,1,.6])});
    tv.add(P(Q[0],Q[1]),P(Q[0],Q[1]+.0001),.0001,[1,1,1],0)}
  ts.end();tv.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.M==null)return;
  if(S.station===0){row('Object distance u₀ = f₀ + δ','பொருள் தொலைவு u₀ = f₀ + δ',Z.uo.toFixed(2)+' cm');row('First image v₀ (from 1/v − 1/u = 1/f)','முதல் பிம்பம் v₀ (1/v − 1/u = 1/f இலிருந்து)',Z.vo.toFixed(2)+' cm');row('Magnification of the objective v₀/u₀','பொருள் வில்லை உருப்பெருக்கம் v₀/u₀',Z.m0.toFixed(2));row('Eyepiece magnification 1 + D/fₑ (D = 25 cm)','கண்ணருகு வில்லை உருப்பெருக்கம் 1 + D/fₑ (D = 25 cm)',Z.Me.toFixed(2));row('Total magnification m = (v₀/u₀)(1 + D/fₑ)','மொத்த உருப்பெருக்கம் m = (v₀/u₀)(1 + D/fₑ)',Z.M.toFixed(1));row('Distance between the lenses (image at near point)','வில்லைகளுக்கிடையே தொலைவு (பிம்பம் அண்மைப் புள்ளியில்)',Z.L.toFixed(2)+' cm')}
  else{row('Angular magnification m = f₀/fₑ','கோண உருப்பெருக்கம் m = f₀/fₑ',(v.tfo/v.tfe).toFixed(1));row('Angle of the object α','பொருளின் கோணம் α',v.alp.toFixed(1)+'°');row('Angle of the image β (from the ray geometry)','பிம்பத்தின் கோணம் β (கதிர் வடிவவியலிலிருந்து)',(Z.beta*R2D).toFixed(1)+'°');row('β/α from the drawing','வரைபடத்திலிருந்து β/α',Z.tM.toFixed(1)+' (small-angle value '+(v.tfo/v.tfe).toFixed(1)+')');row('Length of the telescope L = f₀ + fₑ','தொலைநோக்கியின் நீளம் L = f₀ + fₑ',Z.tL.toFixed(0)+' cm')}}
});

/* ================================================================ MODULE 18 */
var MET=[['cs','Cesium (Cs)','சீசியம் (Cs)',2.14],['k','Potassium (K)','பொட்டாசியம் (K)',2.30],['na','Sodium (Na)','சோடியம் (Na)',2.75],['ca','Calcium (Ca)','கால்சியம் (Ca)',3.20],['cu','Copper (Cu)','செம்பு (Cu)',4.65],['pt','Platinum (Pt)','பிளாட்டினம் (Pt)',5.65]];
var ML={},MW={};MET.forEach(function(m){ML[m[0]]=L(m[1]+', φ = '+m[3].toFixed(2)+' eV',m[2]+', φ = '+m[3].toFixed(2)+' eV');MW[m[0]]=m[3]});
var HC=1240,PH=6.626e-34,QE=1.602e-19;
K.make({id:'m18',unit:8,pages:'pp. 111–116',sections:'8.2',
 title:L('Photoelectric effect','ஒளிமின் விளைவு'),
 board:['Photon energy  E = h f = h c / λ','K_max = h f − φ','Stopping potential  V₀ = K_max / e','Threshold frequency  f₀ = φ / h'],
 stations:[
  K.st('ph','Light on a metal plate','உலோகத் தகட்டின் மீது ஒளி',['met','wl','inten','volt'],['p18','pp'],{dist:4.2,yaw:.3,pitch:.15}),
  K.st('gr','Kinetic energy against frequency','இயக்க ஆற்றல் – அதிர்வெண் வரைபடம்',['met','wl'],['g18'],{dist:3.4,yaw:.15,pitch:.05})],
 params:[K.choice('met','Metal','உலோகம்',ML,'na'),K.slider('wl','Wavelength of the light λ','ஒளியின் அலைநீளம் λ',200,700,10,400,'nm',0),K.slider('inten','Intensity (relative)','செறிவு (ஒப்பீட்டு)',1,10,1,5,'',0),K.slider('volt','Anode voltage V','நேர்மின்முனை மின்னழுத்தம் V',-4,4,.1,0,'V',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the photon energy, the maximum kinetic energy K_max = hf − φ, the stopping potential and the threshold frequency are computed with the work functions of the textbook table (Table 8.1). Whether electrons are emitted depends on frequency only, not intensity.','உண்மை இயற்பியல்: ஒளியன் ஆற்றல், பெரும இயக்க ஆற்றல் K_max = hf − φ, தடுப்பு மின்னழுத்தம், தொடக்க அதிர்வெண் ஆகியவை நூல் அட்டவணையிலுள்ள (அட்டவணை 8.1) வேலைச் சார்புகளுடன் கணக்கிடப்படுகின்றன. எலக்ட்ரான்கள் வெளிவருவது அதிர்வெண்ணைப் பொறுத்தது, செறிவைப் பொறுத்ததல்ல.')},
  {k:'illus',t:L('ILLUSTRATIVE: the number of electrons shown is only proportional to the intensity, the individual energies below K_max are chosen at random for the picture, and the current curve below saturation uses a smooth shape (1 + V/V₀)². Speeds are drawn slowed down.','விளக்கத்திற்காக: காட்டப்படும் எலக்ட்ரான்களின் எண்ணிக்கை செறிவுக்கு விகிதமானது மட்டுமே; K_max க்குக் கீழுள்ள தனி ஆற்றல்கள் படத்துக்காகத் தற்செயலாகத் தேர்ந்தவை; நிறைவுக்குக் கீழான மின்னோட்ட வளைவு (1 + V/V₀)² என்ற மென்மையான வடிவம். வேகங்கள் மெதுவாக்கி வரையப்பட்டுள்ளன.')}],
 hotspots:[
  {id:'a',st:['ph'],pos:P(-1.3,.55),name:L('Metal plate (cathode)','உலோகத் தகடு (எதிர்மின்முனை)'),text:L('Light of high enough frequency frees electrons from the surface. Each photon gives all its energy hf to one electron.','போதுமான உயர் அதிர்வெண் ஒளி மேற்பரப்பிலிருந்து எலக்ட்ரான்களை விடுவிக்கிறது. ஒவ்வொரு ஒளியனும் தன் முழு ஆற்றல் hf ஐ ஓர் எலக்ட்ரானுக்குத் தருகிறது.')},
  {id:'b',st:['ph'],pos:P(1.3,.55),name:L('Collecting plate (anode)','சேகரிக்கும் தகடு (நேர்மின்முனை)'),text:L('A negative voltage on this plate repels the electrons. The voltage at which the current just stops is the stopping potential V₀.','இத்தகட்டில் எதிர் மின்னழுத்தம் எலக்ட்ரான்களை விரட்டுகிறது. மின்னோட்டம் நிற்கும் மின்னழுத்தம் தடுப்பு மின்னழுத்தம் V₀.')},
  {id:'c',st:['gr'],pos:P(1.0,1.1),name:L('Straight line','நேர்கோடு'),text:L('K_max against f is a straight line of slope h (the same for every metal). It cuts the frequency axis at the threshold frequency f₀ = φ/h.','K_max – f வரைபடம் h சாய்வுள்ள நேர்கோடு (எல்லா உலோகங்களுக்கும் ஒன்றே). இது அதிர்வெண் அச்சை தொடக்க அதிர்வெண் f₀ = φ/h இல் வெட்டுகிறது.')}],
 objectives:[L('Use K_max = hf − φ and find the stopping potential and the threshold frequency.','K_max = hf − φ ஐப் பயன்படுத்தி தடுப்பு மின்னழுத்தத்தையும் தொடக்க அதிர்வெண்ணையும் காணுதல்.'),L('Explain why intensity does not change the energy of the electrons.','செறிவு எலக்ட்ரான்களின் ஆற்றலை மாற்றாதது ஏன் என விளக்குதல்.')],
 quiz:[
  {q:L('If the intensity of light above the threshold frequency is doubled, the maximum kinetic energy of the electrons:','தொடக்க அதிர்வெண்ணுக்கு மேலான ஒளியின் செறிவை இருமடங்காக்கினால் எலக்ட்ரான்களின் பெரும இயக்க ஆற்றல்:'),o:[L('stays the same','மாறாது'),L('doubles','இருமடங்காகும்'),L('halves','பாதியாகும்'),L('becomes zero','பூஜ்ஜியமாகும்')],a:0,why:L('K_max depends only on f and φ; intensity changes the number of electrons.','K_max ஆனது f, φ ஐ மட்டுமே சார்ந்தது; செறிவு எலக்ட்ரான்களின் எண்ணிக்கையை மாற்றுகிறது.')},
  {q:L('Light of wavelength 400 nm falls on sodium (φ = 2.75 eV). The maximum kinetic energy is about:','400 nm அலைநீள ஒளி சோடியத்தின் (φ = 2.75 eV) மீது விழுகிறது. பெரும இயக்க ஆற்றல் ஏறத்தாழ:'),o:[L('0.35 eV','0.35 eV'),L('3.1 eV','3.1 eV'),L('2.75 eV','2.75 eV'),L('0 eV','0 eV')],a:0,why:L('hc/λ = 1240/400 = 3.10 eV, and 3.10 − 2.75 = 0.35 eV.','hc/λ = 1240/400 = 3.10 eV; 3.10 − 2.75 = 0.35 eV.')},
  {q:L('The slope of the K_max against f graph equals:','K_max – f வரைபடத்தின் சாய்வு சமம்:'),o:[L('Planck’s constant h','பிளாங்க் மாறிலி h'),L('the work function φ','வேலைச் சார்பு φ'),L('the charge e','மின்னூட்டம் e'),L('the threshold frequency','தொடக்க அதிர்வெண்')],a:0,why:L('K_max = hf − φ is a line of slope h.','K_max = hf − φ என்பது சாய்வு h உள்ள கோடு.')}],
 tour:[
  {st:'ph',tag:'real',dur:24,set:{met:'na',wl:400,inten:5,volt:0},reset:true,t:L('Ultraviolet-blue light of wavelength 400 nanometres falls on sodium. Each photon carries 3.1 electron-volts, more than the 2.75 electron-volts needed to free an electron, so electrons are emitted with up to 0.35 electron-volts of kinetic energy.','400 நானோமீட்டர் அலைநீள ஊதா-நீல ஒளி சோடியத்தின் மீது விழுகிறது. ஒவ்வொரு ஒளியனும் 3.1 எலக்ட்ரான்-வோல்ட் ஆற்றல் கொண்டது; எலக்ட்ரானை விடுவிக்கத் தேவையான 2.75 எலக்ட்ரான்-வோல்ட்டை விட அதிகம்; எனவே 0.35 எலக்ட்ரான்-வோல்ட் வரை இயக்க ஆற்றலுடன் எலக்ட்ரான்கள் வெளிவருகின்றன.')},
  {st:'ph',tag:'real',dur:18,set:{inten:10},reset:false,t:L('Double the intensity. There are more photons, so more electrons and a larger current, but the energy of each electron is the same.','செறிவை இருமடங்காக்குங்கள். ஒளியன்கள் அதிகம்; எனவே எலக்ட்ரான்களும் மின்னோட்டமும் அதிகம்; ஆனால் ஒவ்வொரு எலக்ட்ரானின் ஆற்றல் அதே.')},
  {st:'ph',tag:'real',dur:18,set:{wl:600,inten:5},reset:false,t:L('Now use orange light of 600 nanometres. Each photon has only about 2.1 electron-volts, below the work function. No electrons are emitted, however bright the light.','இப்போது 600 நானோமீட்டர் ஆரஞ்சு ஒளியைப் பயன்படுத்துங்கள். ஒவ்வொரு ஒளியனும் ஏறத்தாழ 2.1 எலக்ட்ரான்-வோல்ட் மட்டுமே; வேலைச் சார்புக்குக் கீழ். ஒளி எவ்வளவு பிரகாசமாக இருந்தாலும் எலக்ட்ரான்கள் வெளிவருவதில்லை.')},
  {st:'ph',tag:'real',dur:22,set:{wl:300,volt:-1.5},reset:false,t:L('With 300 nanometre light the electrons have up to 1.4 electron-volts. Make the anode negative. At minus 1.4 volts, the stopping potential, even the fastest electrons cannot reach it and the current falls to zero.','300 நானோமீட்டர் ஒளியில் எலக்ட்ரான்களுக்கு 1.4 எலக்ட்ரான்-வோல்ட் வரை ஆற்றல் உள்ளது. நேர்மின்முனையை எதிர் மின்னழுத்தமாக்குங்கள். −1.4 வோல்ட்டில், தடுப்பு மின்னழுத்தத்தில், வேகமான எலக்ட்ரான்களும் அதை அடைய முடியாமல் மின்னோட்டம் பூஜ்ஜியமாகிறது.')},
  {st:'gr',tag:'real',dur:20,set:{met:'na',wl:300},reset:true,t:L('The kinetic energy against frequency is a straight line with slope h. Different metals give parallel lines that cut the frequency axis at different threshold frequencies.','இயக்க ஆற்றல் – அதிர்வெண் வரைபடம் h சாய்வுள்ள நேர்கோடு. வெவ்வேறு உலோகங்கள் இணைகோடுகளைத் தந்து வெவ்வேறு தொடக்க அதிர்வெண்களில் அதிர்வெண் அச்சை வெட்டுகின்றன.')},
  {st:'gr',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the metal and the wavelength.','பயணம் முடிந்தது. உலோகத்தையும் அலைநீளத்தையும் மாற்றுங்கள்.')}],
 build:function(x){var cz=C[2],gap=2.0;x.gap=gap;
  x.pl=x.static('p18',function(m,mat){m.box(V.mul(V.mtr(C[0]-gap/2,C[1],cz),V.msc(.06,1.0,.8)),[.75,.55,.35],mat(.9,60));m.box(V.mul(V.mtr(C[0]+gap/2,C[1],cz),V.msc(.06,1.0,.8)),[.6,.62,.68],mat(.9,60));m.box(V.mul(V.mtr(C[0],C[1]-.55,cz),V.msc(gap+.3,.04,.9)),[.3,.35,.4],mat(.2,20))});
  x.el=x.dots('p18',40,{geo:'sph',blend:true,alpha:.95});x.ph=x.dots('p18',24,{geo:'sph',blend:true,alpha:.9});x.beam=x.segs('p18',2,{geo:'cylG',blend:true,alpha:.35});
  x.text('p18','metal plate','உலோகத் தகடு',P(-gap/2,.65),{w:.8,W:480,px:30});x.text('p18','collector','சேகரிப்பான்',P(gap/2,.65),{w:.8,W:480,px:30});
  x.live('p18',P(0,1.3),function(ta,S){var Z=S.x;if(Z.E==null)return'';return Z.K>0?(ta?'எலக்ட்ரான்கள் வெளிவருகின்றன · K_max = ':'electrons emitted · K_max = ')+Z.K.toFixed(2)+' eV':(ta?'எலக்ட்ரான்கள் வெளிவரவில்லை (hf < φ)':'no electrons (hf < φ)')},{w:1.9,W:1140,px:34});
  x.live('p18',P(0,-.9),function(ta,S){var Z=S.x;return Z.I==null?'':(ta?'ஒளிமின்னோட்டம் ':'photocurrent ')+(Z.I*100).toFixed(0)+' %'},{w:1.0,W:640,px:34});
  x.pi=x.panel('pp',{pos:[C[0]+2.2,C[1]+.1,C[2]-.2],yaw:-.45,w:1.4,pw:820,ph:560,every:.1,draw:function(c,W,H2,ta,S){var Z=S.x;if(Z.K==null)return;var xs=[],ys=[],vm=Z.V0>0?Z.V0:1;for(var q=-4;q<=4.001;q+=.1){xs.push(q);ys.push(Z.curve(q))}K.plot(c,W,H2,{title:ta?'ஒளிமின்னோட்டம் – மின்னழுத்தம்':'Photocurrent against voltage',xmin:-4,xmax:4,ymin:0,ymax:Math.max(1,S.vals.inten/5*1.15),series:[{x:xs,y:ys.map(function(i){return i*S.vals.inten/5})},],vline:S.vals.volt,xfmt:function(q){return q.toFixed(0)},yfmt:function(q){return q.toFixed(1)},xl:'V (volt)',nx:4,ny:3})}});
  x.gp=x.panel('g18',{pos:[C[0],C[1]+.15,C[2]],yaw:0,w:2.4,pw:1300,ph:760,every:.1,draw:function(c,W,H2,ta,S){var v=S.vals,f0=function(phi){return phi/4.1357e-15};var ser=[],cl=['#6cf','#fc6','#f66','#6f9','#c9f','#ccc'],fmax=1.6e15;MET.forEach(function(m,i){if(m[0]!==v.met&&['cs','na','pt'].indexOf(m[0])<0)return;var fx=[f0(m[3]),fmax],ky=[0,(fmax-f0(m[3]))*4.1357e-15];ser.push({x:[f0(m[3]),fmax].map(function(q){return q/1e14}),y:ky,color:m[0]===v.met?'#fff':cl[i],label:m[1]})});
    var f=HC/v.wl/4.1357e-15,Kp=Math.max(0,HC/v.wl-MW[v.met]);K.plot(c,W,H2,{title:ta?'K_max – அதிர்வெண் (ஒளியின் அதிர்வெண்ணுக்கான புள்ளி குறிக்கப்பட்டுள்ளது)':'K_max against frequency (the marked line shows the present light)',xmin:0,xmax:16,ymin:0,ymax:5.5,series:ser,vline:f/1e14,xfmt:function(q){return q.toFixed(0)},yfmt:function(q){return q.toFixed(0)},xl:'f (×10¹⁴ Hz)',yl:'K_max (eV)',nx:8,ny:5})}})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,phi=MW[v.met];Z.phi=phi;Z.E=HC/v.wl;Z.f=Z.E*QE/PH;Z.K=Z.E-phi;Z.V0=Z.K>0?Z.K:0;Z.f0=phi*QE/PH;Z.curve=function(V){if(Z.K<=0)return 0;if(V>=0)return 1;if(V<=-Z.V0)return 0;return Math.pow(1+V/Z.V0,2)};Z.I=Z.curve(v.volt)*v.inten/10},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,gap=x.gap,el=x.el.begin(),ph=x.ph.begin(),bm=x.beam.begin();
  if(S.station===0){var rgb=wl2rgb(v.wl),nP=Math.round(2+v.inten*1.5);bm.add(P(-gap/2-1.3,.9),P(-gap/2,.3),.12,rgb,.18);bm.add(P(-gap/2-1.3,.1),P(-gap/2,-.1),.0001,rgb,0);
    for(var i=0;i<nP;i++){var u=((t*.5+i/nP)%1),X=-gap/2-1.3+1.3*u;ph.add(P(X,.9-.6*u+(i%3-1)*.07),.035,rgb,1)}
    x.es=x.es||[];var rate=Z.K>0?v.inten*3:0;x.acc=(x.acc||0)+dt*rate*.5;while(x.acc>=1&&x.es.length<38){x.acc-=1;x.es.push({x:0,y:(Math.random()-.5)*.8,z:(Math.random()-.5)*.5,ke:Z.K*(1-Math.pow(Math.random(),1.5)*.9),d:1})}x.acc=Math.min(x.acc,2);
    var Vs=v.volt,esn=[];for(var k=0;k<x.es.length;k++){var e=x.es[k],xn=e.x/gap,u=e.ke+Vs*xn;if(u<=1e-4){e.d=-1}var sp=Math.max(.12,Math.sqrt(Math.max(u,0)))*.5;e.x+=e.d*sp*dt*1.0;e.y+=0;if(e.x<0&&e.d<0)continue;if(e.x>gap)continue;esn.push(e);el.add(P(-gap/2+e.x,e.y,e.z),.028,[.5,.8,1],1)}x.es=esn}
  el.end();ph.end();bm.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.E==null)return;
  if(S.station===0){row('Photon energy E = hc/λ','ஒளியன் ஆற்றல் E = hc/λ',Z.E.toFixed(2)+' eV');row('Work function φ','வேலைச் சார்பு φ',Z.phi.toFixed(2)+' eV');row('Frequency f','அதிர்வெண் f',F(Z.f,'Hz',3));row('Threshold frequency f₀ = φ/h','தொடக்க அதிர்வெண் f₀ = φ/h',F(Z.f0,'Hz',3));row('Threshold wavelength','தொடக்க அலைநீளம்',(HC/Z.phi).toFixed(0)+' nm');
    row('Maximum kinetic energy K_max = hf − φ','பெரும இயக்க ஆற்றல் K_max = hf − φ',Z.K>0?Z.K.toFixed(2)+' eV':(ta?'0 (எலக்ட்ரான் வெளிவரவில்லை)':'0 (no emission)'));row('Stopping potential V₀ = K_max/e','தடுப்பு மின்னழுத்தம் V₀ = K_max/e',Z.K>0?Z.V0.toFixed(2)+' V':'—')}
  else{row('Slope of the line (all metals)','கோட்டின் சாய்வு (எல்லா உலோகங்களும்)','h = 4.14×10⁻¹⁵ eV s = 6.63×10⁻³⁴ J s');row('Threshold frequency of this metal','இவ்வுலோகத்தின் தொடக்க அதிர்வெண்',F(Z.f0,'Hz',3));row('K_max for the present light','தற்போதைய ஒளிக்கு K_max',Z.K>0?Z.K.toFixed(2)+' eV':'0')}}
});
})();

/* VR modules 19-20 (matter waves; Rutherford scattering and the Bohr atom). */
(function(){
var K=SBVR.kit,L=K.L,V=SBVR.math,C=K.C,col=K.col,PI=Math.PI,H=K.h,clamp=H.clamp,D2R=PI/180,R2D=180/PI;
function P(X,Y,Z){return[C[0]+X,C[1]+Y,C[2]+(Z||0)]}
function wl2rgb(nm){var r=0,g=0,b=0;if(nm<380){r=.55;b=.9}else if(nm<440){r=(440-nm)/60;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=(510-nm)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=(645-nm)/65}else{r=1}return[r,g,b]}
var HP=6.626e-34,QE=1.602e-19,ME=9.109e-31,MP=1.673e-27;

/* ================================================================ MODULE 19 */
var OB={e:L('Electron','எலக்ட்ரான்'),p:L('Proton','புரோட்டான்'),b:L('Cricket ball (0.15 kg, 40 m/s)','கிரிக்கெட் பந்து (0.15 kg, 40 m/s)')};
var AN=2.15e-10;
K.make({id:'m19',unit:8,pages:'pp. 124–126',sections:'8.3',
 title:L('Matter waves and the Davisson–Germer experiment','பருப்பொருள் அலைகளும் டேவிசன்–ஜெர்மர் சோதனையும்'),
 board:['de Broglie wavelength  λ = h / p','Electron accelerated through V volts:  λ = 12.27 / √V  Å','Davisson–Germer: a peak of electrons at 50° for V = 54 V','The wavelength found by diffraction agrees with h / p'],
 stations:[
  K.st('db','de Broglie wavelength','டி பிராய் அலைநீளம்',['obj','V'],['d19','dp'],{dist:4.4,yaw:.25,pitch:.1}),
  K.st('dg','Electrons diffracted by a nickel crystal','நிக்கல் படிகத்தால் விளிம்பு விளைவடையும் எலக்ட்ரான்கள்',['V','det'],['g19','gp'],{dist:4.6,yaw:.2,pitch:.3})],
 params:[K.choice('obj','Particle','துகள்',OB,'e'),K.slider('V','Accelerating voltage V','முடுக்கு மின்னழுத்தம் V',20,150,1,54,'V',0),K.slider('det','Detector angle φ','உணர்வி கோணம் φ',10,90,1,50,'°',0)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the de Broglie wavelength is computed from λ = h/p with p = √(2 m e V) (and p = mv for the ball). The position of the diffraction peak follows a sin φ = nλ.','உண்மை இயற்பியல்: டி பிராய் அலைநீளம் λ = h/p இலிருந்து கணக்கிடப்படுகிறது; p = √(2 m e V) (பந்துக்கு p = mv). விளிம்பு விளைவு உச்சத்தின் இடம் a sin φ = nλ ஐப் பின்பற்றுகிறது.')},
  {k:'illus',t:L('ILLUSTRATIVE: the wave drawn on the left is not to scale (a real electron wavelength is about a ten-billionth of a metre). The height and width of the diffraction peaks are chosen for the picture. The nickel spacing a = 2.15 Å is the commonly quoted value; the textbook gives only the 50° peak at 54 V and the wavelength 1.65 Å.','விளக்கத்திற்காக: இடப்புறம் வரையப்பட்ட அலை அளவுக்கேற்ப அல்ல (உண்மை எலக்ட்ரான் அலைநீளம் மீட்டரின் பத்தாயிரம் கோடியில் ஒரு பங்கு). விளிம்பு விளைவு உச்சங்களின் உயரமும் அகலமும் படத்துக்காகத் தேர்ந்தவை. நிக்கல் இடைவெளி a = 2.15 Å பொதுவாகக் கூறப்படும் மதிப்பு; நூல் 54 V இல் 50° உச்சத்தையும் அலைநீளம் 1.65 Å ஐயும் மட்டுமே தருகிறது.')}],
 hotspots:[
  {id:'a',st:['db'],pos:P(-1.3,.8),name:L('Particle with a wave','அலையுடன் துகள்'),text:L('Every moving particle has a wavelength λ = h/p. It is large enough to notice only when the momentum is tiny, as for an electron.','நகரும் ஒவ்வொரு துகளுக்கும் λ = h/p அலைநீளம் உண்டு. எலக்ட்ரான் போல உந்தம் மிகச் சிறியதாக இருக்கும்போதே அது கவனிக்கும் அளவுக்குப் பெரிதாகிறது.')},
  {id:'b',st:['db'],pos:P(1.5,.5),name:L('Wavelength compared with sizes','அளவுகளுடன் ஒப்பிட்ட அலைநீளம்'),text:L('Diffraction is seen when the wavelength is about the size of the spacing in the target. For a cricket ball the wavelength is far too small for any effect to be seen.','இலக்கிலுள்ள இடைவெளி அளவுக்கு அலைநீளம் இருக்கும்போது விளிம்பு விளைவு தெரியும். கிரிக்கெட் பந்துக்கு அலைநீளம் எந்த விளைவையும் காண முடியாத அளவு சிறியது.')},
  {id:'c',st:['dg'],pos:P(0,.4),name:L('Nickel crystal','நிக்கல் படிகம்'),text:L('The rows of atoms in the crystal act like a diffraction grating for the electron waves.','படிகத்திலுள்ள அணு வரிசைகள் எலக்ட்ரான் அலைகளுக்கு விளிம்பு விளைவுக் கீற்றணி போலச் செயல்படுகின்றன.')},
  {id:'d',st:['dg'],pos:P(1.5,.9),name:L('Detector','உணர்வி'),text:L('The detector is moved on an arc. The count peaks at the angle where waves from neighbouring atoms add in step.','உணர்வி வில் வழியே நகர்த்தப்படுகிறது. அருகிலுள்ள அணுக்களின் அலைகள் ஒரே நிலையில் கூடும் கோணத்தில் எண்ணிக்கை உச்சமடைகிறது.')}],
 objectives:[L('Calculate the de Broglie wavelength.','டி பிராய் அலைநீளத்தைக் கணக்கிடுதல்.'),L('Explain how the Davisson–Germer experiment confirmed matter waves.','டேவிசன்–ஜெர்மர் சோதனை பருப்பொருள் அலைகளை உறுதி செய்தது எவ்வாறு என விளக்குதல்.')],
 quiz:[
  {q:L('An electron accelerated through 54 V has a wavelength of about:','54 V இல் முடுக்கப்பட்ட எலக்ட்ரானின் அலைநீளம் ஏறத்தாழ:'),o:[L('1.67 Å','1.67 Å'),L('16.7 Å','16.7 Å'),L('0.167 Å','0.167 Å'),L('167 Å','167 Å')],a:0,why:L('12.27/√54 = 1.67 Å.','12.27/√54 = 1.67 Å.')},
  {q:L('If the accelerating voltage is increased, the electron wavelength:','முடுக்கு மின்னழுத்தம் அதிகரித்தால் எலக்ட்ரான் அலைநீளம்:'),o:[L('decreases','குறையும்'),L('increases','அதிகரிக்கும்'),L('stays the same','மாறாது'),L('becomes infinite','முடிவிலியாகும்')],a:0,why:L('λ ∝ 1/√V.','λ ∝ 1/√V.')},
  {q:L('Why do we not see the wave nature of a cricket ball?','கிரிக்கெட் பந்தின் அலைப்பண்பை நாம் காணாதது ஏன்?'),o:[L('Its wavelength is extremely small','அதன் அலைநீளம் மிக மிகச் சிறியது'),L('It has no wave nature','அதற்கு அலைப்பண்பே இல்லை'),L('It moves too slowly','அது மிக மெதுவாக நகர்கிறது'),L('Its charge is zero','அதன் மின்னூட்டம் பூஜ்ஜியம்')],a:0,why:L('λ = h/(mv) ≈ 10⁻³⁴ m.','λ = h/(mv) ≈ 10⁻³⁴ m.')}],
 tour:[
  {st:'db',tag:'real',dur:22,set:{obj:'e',V:54},reset:true,t:L('de Broglie said that a moving particle has a wavelength equal to Planck’s constant divided by its momentum. An electron accelerated through 54 volts has a wavelength of about 1.67 angstroms, about the size of an atom. The scale panel places it among familiar lengths.','டி பிராய் கூறினார்: நகரும் துகளுக்கு பிளாங்க் மாறிலியை உந்தத்தால் வகுத்தால் வரும் அலைநீளம் உண்டு. 54 வோல்ட்டில் முடுக்கப்பட்ட எலக்ட்ரானின் அலைநீளம் ஏறத்தாழ 1.67 ஆங்ஸ்ட்ராம், ஓர் அணுவின் அளவு. அளவுப் பலகை அதை நாம் அறிந்த நீளங்களிடையே வைக்கிறது.')},
  {st:'db',tag:'real',dur:16,set:{obj:'b'},reset:false,t:L('Now a cricket ball. Its wavelength is about ten to the minus thirty-four metres, vastly smaller than anything we can detect. That is why we never notice the wave nature of everyday objects.','இப்போது கிரிக்கெட் பந்து. அதன் அலைநீளம் ஏறத்தாழ 10⁻³⁴ மீ; நாம் கண்டறியக்கூடிய எதையும் விட மிகமிகச் சிறியது. அன்றாடப் பொருள்களின் அலைப்பண்பை நாம் கவனிக்காததற்கு அதுவே காரணம்.')},
  {st:'dg',tag:'real',dur:24,set:{V:54,det:50},reset:true,t:L('Davisson and Germer fired electrons at a nickel crystal and measured how many were scattered at each angle. At 54 volts there is a strong peak near 50 degrees: the electrons are diffracted just as waves would be. The wavelength found this way agrees with the de Broglie value.','டேவிசனும் ஜெர்மரும் நிக்கல் படிகத்தின் மீது எலக்ட்ரான்களைச் செலுத்தி ஒவ்வொரு கோணத்திலும் எவ்வளவு சிதறுகிறது என அளந்தனர். 54 வோல்ட்டில் 50 பாகைக்கு அருகே வலுவான உச்சம் உள்ளது: எலக்ட்ரான்கள் அலைகளைப் போலவே விளிம்பு விளைவடைகின்றன. இவ்வாறு காணப்பட்ட அலைநீளம் டி பிராய் மதிப்புடன் ஒத்துப்போகிறது.')},
  {st:'dg',tag:'real',dur:16,set:{V:100},reset:false,t:L('Raise the voltage. The wavelength shortens and the peak moves to a smaller angle, as a sine phi equals lambda predicts.','மின்னழுத்தத்தை உயர்த்துங்கள். அலைநீளம் குறைந்து உச்சம் சிறிய கோணத்துக்கு நகர்கிறது; a sin φ = λ கணிப்பது இதுவே.')},
  {st:'dg',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the voltage and move the detector.','பயணம் முடிந்தது. மின்னழுத்தத்தை மாற்றி உணர்வியை நகர்த்துங்கள்.')}],
 build:function(x){var cz=C[2];
  x.wv=x.segs('d19',130,{geo:'cylG',blend:true,alpha:.95});x.pt=x.dots('d19',1,{geo:'sph',blend:true,alpha:.95});
  x.text('d19','Wave not to scale','அலை அளவுக்கேற்ப அல்ல',P(-1.2,.45),{w:1.0,W:600,px:30});
  x.live('d19',P(-.7,1.15),function(ta,S){var Z=S.x;return Z.lam==null?'':'λ = '+K.fmt(Z.lam,'m',3)+'   p = '+K.sci(Z.p,2)+' kg m/s'},{w:1.9,W:1100,px:34});
  x.sp=x.panel('dp',{pos:[C[0]+1.7,C[1]+.2,C[2]-.2],yaw:-.4,w:1.7,pw:1000,ph:560,every:.2,draw:function(c,W,H2,ta,S){var Z=S.x;if(Z.lam==null)return;c.fillStyle='rgba(10,20,34,.92)';c.fillRect(0,0,W,H2);c.fillStyle='#fff';c.font='700 32px system-ui,"Nirmala UI",sans-serif';c.fillText(ta?'அலைநீளம் (log அளவு)':'Wavelength on a log scale',28,50);
    var lo=-36,hi=-5,fx=function(m){return 60+(Math.log10(m)-lo)/(hi-lo)*(W-120)};c.strokeStyle='#789';c.lineWidth=3;c.beginPath();c.moveTo(60,300);c.lineTo(W-60,300);c.stroke();
    for(var e=-35;e<=-5;e+=5){var X=fx(Math.pow(10,e));c.beginPath();c.moveTo(X,292);c.lineTo(X,308);c.stroke();c.fillStyle='#9ab';c.font='500 22px system-ui,sans-serif';c.textAlign='center';c.fillText('10'+String(e).replace('-','⁻').replace(/[0-9]/g,function(d){return'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]}),X,338)}
    var ref=[[1e-15,ta?'அணுக்கரு':'nucleus'],[1e-10,ta?'அணு':'atom'],[5e-7,ta?'ஒளி':'light']];c.textAlign='center';ref.forEach(function(q,i){var X=fx(q[0]);c.fillStyle='#fc6';c.fillRect(X-3,230,6,70);c.font='600 24px system-ui,"Nirmala UI",sans-serif';c.fillText(q[1],X,214)});
    var X=fx(Math.max(1e-36,Z.lam));c.fillStyle='#6cf';c.beginPath();c.moveTo(X,300);c.lineTo(X-14,380);c.lineTo(X+14,380);c.closePath();c.fill();c.font='700 28px system-ui,"Nirmala UI",sans-serif';c.fillText('λ = '+K.fmt(Z.lam,'m',2),Math.min(Math.max(X,140),W-140),430);c.textAlign='left';c.fillStyle='#9ab';c.font='500 22px system-ui,"Nirmala UI",sans-serif';c.fillText(ta?'λ அணு அளவை ஒட்டியிருக்கும்போதே விளிம்பு விளைவு தெரியும்.':'Diffraction shows when λ is close to the spacing of the target.',28,H2-40)}});
  x.cry=x.static('g19',function(m,mat){for(var i=-5;i<=5;i++)for(var j=-1;j<=1;j++)m.sphere(V.mul(V.mtr(C[0]+i*.17,C[1]-.1-j*.0,C[2]+j*.17),V.msc(.07,.07,.07)),[.7,.7,.75],mat(.8,70),14,10);m.box(V.mul(V.mtr(C[0],C[1]-.2,C[2]),V.msc(2.0,.16,.6)),[.45,.5,.55],mat(.2,30))});
  x.gun=x.static('g19',function(m,mat){m.cyl(V.mseg(P(-1.6,.9),P(-1.1,.65),.07),[.5,.55,.65],mat(.6,50),12,1,true)});
  x.be=x.segs('g19',3,{geo:'cylG',blend:true,alpha:.95});x.dt=x.dots('g19',2,{geo:'sph',blend:true,alpha:.95});x.arc=x.segs('g19',40,{geo:'cylG',blend:true,alpha:.5});
  x.text('g19','Ni crystal','Ni படிகம்',P(0,-.5),{w:.6,W:340,px:30});x.text('g19','electron gun','எலக்ட்ரான் துப்பாக்கி',P(-1.4,1.05),{w:.8,W:480,px:30});
  x.live('g19',P(1.2,1.4),function(ta,S){var Z=S.x;return Z.pk==null?'':(ta?'முதல் உச்சம் φ = ':'first peak φ = ')+Z.pk.toFixed(1)+'°   λ = '+(Z.lam*1e10).toFixed(2)+' Å'},{w:1.8,W:1000,px:34});
  x.gp=x.panel('gp',{pos:[C[0]+2.1,C[1]+.2,C[2]-.3],yaw:-.5,w:1.5,pw:860,ph:560,every:.1,draw:function(c,W,H2,ta,S){var Z=S.x;if(Z.lam==null)return;var xs=[],ys=[];for(var f=0;f<=90;f+=1){xs.push(f);ys.push(Z.ang(f))}K.plot(c,W,H2,{title:ta?'சிதறிய எலக்ட்ரான் செறிவு':'Intensity of scattered electrons',xmin:0,xmax:90,ymin:0,ymax:1.1,series:[{x:xs,y:ys,color:'#6cf'}],vline:S.vals.det,xfmt:function(q){return q.toFixed(0)+'°'},yfmt:function(q){return q.toFixed(1)},xl:'φ',nx:6,ny:3})}})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,m,q=QE,Vv=v.V;if(v.obj==='b'){m=.15;Z.p=m*40;Z.lam=HP/Z.p}else{m=v.obj==='e'?ME:MP;Z.p=Math.sqrt(2*m*q*Vv);Z.lam=HP/Z.p}Z.em=12.27e-10/Math.sqrt(Vv);
  var le=HP/Math.sqrt(2*ME*QE*Vv);Z.le=le;Z.peaks=[];for(var n=1;n<=3;n++){var s=n*le/AN;if(s<1)Z.peaks.push(Math.asin(s)*R2D)}Z.pk=Z.peaks.length?Z.peaks[0]:null;Z.ang=function(f){var I=.03;Z.peaks.forEach(function(p,i){I+=Math.exp(-Math.pow((f-p)/5,2))*(i?0.5:1)});return Math.min(I,1.05)}},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,wv=x.wv.begin(),pt=x.pt.begin(),be=x.be.begin(),dt2=x.dt.begin(),arc=x.arc.begin();
  if(S.station===0){var lv=.3,pw=1.2*(Z.lam>1e-12?1:.4);var X0=-1.8,pts=[],N=60;for(var i=0;i<=N;i++){var X=X0+3.0*i/N,env=Math.exp(-Math.pow((X+.3)/1.1,2)),y=.22*env*Math.sin(2*PI*(X/(v.obj==='b'?.04:lv)-t*.5));pts.push(P(X,y))}for(var i=1;i<=N;i++)wv.add(pts[i-1],pts[i],.012,[.5,.8,1]);pt.add(P(-.3+Math.sin(t*.4)*0,0),.05,[1,.9,.5],1)}
  if(S.station===1){var ci=P(0,0),th=-.6,g0=P(-1.35,.78);be.add(g0,ci,.014,[.5,.8,1]);var R=1.5;for(var j=0;j<=36;j++){var a1=j/36*PI/2,a2=(j+1)/36*PI/2;if(j<36)arc.add(P(Math.sin(a1)*R,Math.cos(a1)*R*.0+.0+Math.cos(a1)*R),P(Math.sin(a2)*R,Math.cos(a2)*R),.006,[.6,.7,.9])}
    var ph=v.det*D2R,dp=P(Math.sin(ph)*R,Math.cos(ph)*R);be.add(ci,dp,.012,[.6,1,.7]);dt2.add(dp,.08,[1,.8,.4],1);Z.pk!=null&&dt2.add(P(Math.sin(Z.pk*D2R)*R*1.0,Math.cos(Z.pk*D2R)*R),.04,[.4,1,.5],.7);
    be.add(P(-1.35,.78),P(-1.35,.78),.0001,[1,1,1],0)}
  wv.end();pt.end();be.end();dt2.end();arc.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.lam==null)return;
  if(S.station===0){row('Momentum p','உந்தம் p',K.sci(Z.p,3)+' kg m/s');row('Wavelength λ = h/p','அலைநீளம் λ = h/p',F(Z.lam,'m',3));if(v.obj!=='b')row('Wavelength by the textbook formula 12.27/√V (electron)','நூல் வாய்பாட்டால் அலைநீளம் 12.27/√V (எலக்ட்ரான்)',(Z.em*1e10).toFixed(3)+' Å');row('Compared with an atom (0.1 nm)','அணுவுடன் ஒப்பிட (0.1 nm)',K.sci(Z.lam/1e-10,2)+' × atom size')}
  else{row('Electron wavelength λ = 12.27/√V Å','எலக்ட்ரான் அலைநீளம் λ = 12.27/√V Å',(Z.le*1e10).toFixed(3)+' Å');row('Peak from a sin φ = λ (a = 2.15 Å)','a sin φ = λ இலிருந்து உச்சம் (a = 2.15 Å)',Z.pk==null?'—':Z.pk.toFixed(1)+'°');row('Experiment at 54 V (textbook)','54 V இல் சோதனை (நூல்)','50°, λ = 1.65 Å');row('Detector at φ','உணர்வி φ இல்',v.det+'°  →  relative count '+Z.ang(v.det).toFixed(2))}}
});

/* ================================================================ MODULE 20 */
var EL={au:{Z:79,A:197,en:'Gold (Z = 79)',ta:'தங்கம் (Z = 79)'},ag:{Z:47,A:108,en:'Silver (Z = 47)',ta:'வெள்ளி (Z = 47)'},al:{Z:13,A:27,en:'Aluminium (Z = 13)',ta:'அலுமினியம் (Z = 13)'}};
var ELL={};Object.keys(EL).forEach(function(k){ELL[k]=L(EL[k].en,EL[k].ta)});
var FM=.012,KE2=1.44;
function traj(b,r0,v0){var x=-130,y=b,vx=v0,vy=0,dt=.004,pts=[[x,y]],n=0;while(n<3000){var r2=x*x+y*y,r=Math.sqrt(r2);if(r<1)r=1;var a=r0*v0*v0/(2*r2),ax=a*x/r,ay=a*y/r;vx+=ax*dt;vy+=ay*dt;x+=vx*dt;y+=vy*dt;n++;if(n%8===0)pts.push([x,y]);if(n>20&&(x*x+y*y)>130*130&&x>0)break}pts.push([x,y]);return{pts:pts,theta:Math.atan2(vy,vx)}}
function angNum(b,r0,v0){var x=-6000,y=b,vx=v0,vy=0,n=0;while(n<200000){var r2=x*x+y*y,r=Math.sqrt(r2);if(r<1)r=1;var dt=.01*Math.max(r,20)/v0,a=r0*v0*v0/(2*r2);vx+=a*x/r*dt;vy+=a*y/r*dt;x+=vx*dt;y+=vy*dt;n++;if(n>50&&x*x+y*y>36e6)break}return Math.abs(Math.atan2(vy,vx))}
var HY=HcHy();function HcHy(){return 1240}
K.make({id:'m20',unit:9,pages:'pp. 148–160',sections:'9.3',
 title:L('Rutherford scattering and the Bohr atom','ரூதர்ஃபோர்டு சிதறலும் போர் அணுவும்'),
 board:['α particles are scattered by the small, heavy, positive nucleus','Closest approach  r₀ = 2Ze² / (4πε₀ E)','Bohr: rₙ = n² a₀,  Eₙ = −13.6 / n²  eV','hν = E_i − E_f'],
 stations:[
  K.st('ru','Alpha particles near a nucleus','கரு அருகே ஆல்ஃபா துகள்கள்',['el','E','b'],['r20','rp'],{dist:3.6,yaw:0,pitch:0}),
  K.st('bo','Hydrogen atom: energy levels','ஹைட்ரஜன் அணு: ஆற்றல் மட்டங்கள்',['ni','nf'],['b20','bp'],{dist:4.2,yaw:.1,pitch:.8})],
 params:[K.choice('el','Target foil','இலக்குத் தகடு',ELL,'au'),K.slider('E','Alpha particle energy E','ஆல்ஃபா துகள் ஆற்றல் E',3,9,.5,5.5,'MeV',1),K.slider('b','Impact parameter b','தாக்க அளவு b',2,100,2,20,'fm',0),K.slider('ni','Starting level n_i','தொடக்க மட்டம் n_i',1,6,1,3,'',0),K.slider('nf','Final level n_f','இறுதி மட்டம் n_f',1,6,1,2,'',0)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: each alpha path is found by numerically solving the motion under the Coulomb repulsion of the nucleus (inverse square force). The scattering angle from the path agrees with θ = 2 tan⁻¹(r₀/2b). The distances are drawn to scale in femtometres. For hydrogen, Eₙ = −13.6/n² eV and the photon wavelength are computed from the Bohr model.','உண்மை இயற்பியல்: ஒவ்வொரு ஆல்ஃபா பாதையும் கருவின் கூலூம் விலக்கு விசையின் (தலைகீழ் இருமடி) கீழ் இயக்கத்தை எண்ணியல் முறையில் தீர்த்துக் காணப்படுகிறது. பாதையிலிருந்து பெறும் சிதறல் கோணம் θ = 2 tan⁻¹(r₀/2b) உடன் ஒத்துப்போகிறது. தொலைவுகள் ஃபெம்டோமீட்டரில் அளவுக்கேற்ப வரையப்பட்டுள்ளன. ஹைட்ரஜனுக்கு Eₙ = −13.6/n² eV, ஒளியன் அலைநீளம் ஆகியவை போர் மாதிரியிலிருந்து கணக்கிடப்படுகின்றன.')},
  {k:'illus',t:L('ILLUSTRATIVE: the picture shows one nucleus and a few alphas, not a real foil with millions of nuclei. The gold nucleus is drawn at its true size (radius 7 fm), so the alphas are shown as points. The atom view uses orbits scaled for the screen, and the electron’s jump is shown in slow motion; the model of orbits is the Bohr model, not the full quantum picture.','விளக்கத்திற்காக: படம் ஒரு கருவையும் சில ஆல்ஃபாக்களையும் காட்டுகிறது, பல மில்லியன் கருக்கள் உள்ள உண்மைத் தகட்டை அல்ல. தங்கக் கரு அதன் உண்மை அளவில் (ஆரம் 7 fm) வரையப்பட்டதால் ஆல்ஃபாக்கள் புள்ளிகளாகக் காட்டப்படுகின்றன. அணுக் காட்சியில் சுற்றுப்பாதைகள் திரைக்கேற்ப அளவிடப்பட்டுள்ளன; எலக்ட்ரான் தாவல் மெதுவான இயக்கத்தில் காட்டப்படுகிறது; சுற்றுப்பாதை மாதிரி போர் மாதிரி, முழு குவாண்டம் படம் அல்ல.')}],
 hotspots:[
  {id:'a',st:['ru'],pos:P(0,.3),name:L('Nucleus','அணுக்கரு'),text:L('The nucleus holds all the positive charge and nearly all the mass in a space about ten thousand times smaller than the atom. Alphas passing close to it are repelled strongly.','கரு அணுவை விட ஏறத்தாழ பத்தாயிரம் மடங்கு சிறிய இடத்தில் எல்லா நேர்மின்னூட்டத்தையும் கிட்டத்தட்ட எல்லா நிறையையும் கொண்டுள்ளது. அருகில் செல்லும் ஆல்ஃபாக்கள் வலுவாக விலக்கப்படுகின்றன.')},
  {id:'b',st:['ru'],pos:P(-1.0,.6),name:L('Impact parameter','தாக்க அளவு'),text:L('The impact parameter b is the perpendicular distance between the incoming path and the nucleus. A small b gives a large angle of scattering.','தாக்க அளவு b என்பது வரும் பாதைக்கும் கருவுக்கும் இடையே செங்குத்துத் தொலைவு. சிறிய b பெரிய சிதறல் கோணத்தைத் தரும்.')},
  {id:'c',st:['bo'],pos:P(0,.2),name:L('Proton','புரோட்டான்'),text:L('Hydrogen has one proton as its nucleus. The first orbit has radius a₀ = 0.529 Å.','ஹைட்ரஜனின் கரு ஒரு புரோட்டான். முதல் சுற்றுப்பாதையின் ஆரம் a₀ = 0.529 Å.')},
  {id:'d',st:['bo'],pos:P(1.5,.6),name:L('Photon','ஒளியன்'),text:L('When the electron falls to a lower level it emits a photon of energy equal to the difference of the two levels. To go up it must absorb exactly that energy.','எலக்ட்ரான் குறைந்த மட்டத்துக்கு விழும்போது இரு மட்டங்களின் வேறுபாட்டுக்குச் சமமான ஆற்றலுள்ள ஒளியனை வெளியிடுகிறது. மேலே செல்ல அதே ஆற்றலை உறிஞ்ச வேண்டும்.')}],
 objectives:[L('Explain how the scattering of alpha particles led to the nuclear model.','ஆல்ஃபா துகள் சிதறல் அணுக்கரு மாதிரிக்கு இட்டுச் சென்றது எவ்வாறு என விளக்குதல்.'),L('Calculate the energy and wavelength of a hydrogen spectral line.','ஹைட்ரஜன் நிறமாலைக் கோட்டின் ஆற்றல், அலைநீளத்தைக் கணக்கிடுதல்.')],
 quiz:[
  {q:L('Most alpha particles pass straight through a thin gold foil because:','மெல்லிய தங்கத் தகட்டை பெரும்பாலான ஆல்ஃபாக்கள் நேராகக் கடப்பதற்குக் காரணம்:'),o:[L('most of the atom is empty space','அணுவின் பெரும்பகுதி வெற்றிடம்'),L('the nucleus is large','கரு பெரிது'),L('alphas have no charge','ஆல்ஃபாக்களுக்கு மின்னூட்டம் இல்லை'),L('gold is a gas','தங்கம் ஒரு வாயு')],a:0,why:L('The nucleus is tiny, so few alphas pass close to it.','கரு மிகச் சிறியது; எனவே சில ஆல்ஃபாக்கள் மட்டுமே அதன் அருகில் செல்கின்றன.')},
  {q:L('The energy of the second orbit of hydrogen is:','ஹைட்ரஜனின் இரண்டாம் சுற்றுப்பாதையின் ஆற்றல்:'),o:[L('−3.4 eV','−3.4 eV'),L('−13.6 eV','−13.6 eV'),L('−6.8 eV','−6.8 eV'),L('−1.51 eV','−1.51 eV')],a:0,why:L('E₂ = −13.6/4 = −3.4 eV.','E₂ = −13.6/4 = −3.4 eV.')},
  {q:L('The transition n = 3 → 2 in hydrogen emits a photon of about:','ஹைட்ரஜனில் n = 3 → 2 மாற்றம் வெளியிடும் ஒளியன் ஏறத்தாழ:'),o:[L('1.89 eV (656 nm, red)','1.89 eV (656 nm, சிவப்பு)'),L('10.2 eV','10.2 eV'),L('12.1 eV','12.1 eV'),L('0.66 eV','0.66 eV')],a:0,why:L('−1.51 − (−3.40) = 1.89 eV; λ = 1240/1.89 = 656 nm.','−1.51 − (−3.40) = 1.89 eV; λ = 1240/1.89 = 656 nm.')}],
 tour:[
  {st:'ru',tag:'real',dur:24,set:{el:'au',E:5.5,b:20},reset:true,t:L('Alpha particles of 5.5 million electron-volts approach a gold nucleus. The nucleus repels them with a force that varies as the inverse square of the distance. The closer the path, the larger the angle of scattering. The thin lines show other paths for comparison.','5.5 மில்லியன் எலக்ட்ரான்-வோல்ட் ஆல்ஃபா துகள்கள் தங்கக் கருவை நெருங்குகின்றன. கரு தொலைவின் தலைகீழ் இருமடிக்கு ஏற்ப மாறும் விசையால் அவற்றை விலக்குகிறது. பாதை அருகில் இருந்தால் சிதறல் கோணம் பெரிது. மெல்லிய கோடுகள் ஒப்பிட வேறு பாதைகளைக் காட்டுகின்றன.')},
  {st:'ru',tag:'real',dur:14,set:{b:4},reset:false,t:L('With a very small impact parameter the alpha is turned through almost a hundred and eighty degrees. This surprising result convinced Rutherford that the positive charge is concentrated in a tiny nucleus.','மிகச் சிறிய தாக்க அளவில் ஆல்ஃபா கிட்டத்தட்ட நூற்று எண்பது பாகை திருப்பப்படுகிறது. இந்த வியப்பான முடிவு நேர்மின்னூட்டம் ஒரு சிறிய கருவில் குவிந்திருக்கிறது என ரூதர்ஃபோர்டை நம்ப வைத்தது.')},
  {st:'ru',tag:'real',dur:14,set:{E:9,b:20},reset:false,t:L('With more energy the alpha gets closer before it turns, and the scattering angle is smaller for the same impact parameter.','அதிக ஆற்றலுடன் ஆல்ஃபா திரும்புவதற்கு முன் அருகில் வருகிறது; அதே தாக்க அளவுக்குச் சிதறல் கோணம் சிறியது.')},
  {st:'bo',tag:'real',dur:26,set:{ni:3,nf:2},reset:true,t:L('The Bohr model of hydrogen. The electron jumps from the third orbit to the second and emits a photon of 1.89 electron-volts, a red line of wavelength 656 nanometres, the first line of the Balmer series. The level diagram shows the same jump.','ஹைட்ரஜனின் போர் மாதிரி. எலக்ட்ரான் மூன்றாம் சுற்றுப்பாதையிலிருந்து இரண்டாமுக்குத் தாவி 1.89 எலக்ட்ரான்-வோல்ட் ஒளியனை, 656 நானோமீட்டர் அலைநீளமுள்ள சிவப்புக் கோட்டை வெளியிடுகிறது; இது பால்மர் தொடரின் முதல் கோடு. மட்டங்கள் வரைபடம் அதே தாவலைக் காட்டுகிறது.')},
  {st:'bo',tag:'real',dur:18,set:{ni:2,nf:1},reset:false,t:L('A jump to the first orbit emits an ultraviolet photon of 10.2 electron-volts: the Lyman series.','முதல் சுற்றுப்பாதைக்குத் தாவல் 10.2 எலக்ட்ரான்-வோல்ட் புற ஊதா ஒளியனை வெளியிடுகிறது: லைமன் தொடர்.')},
  {st:'bo',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Try other jumps; if the final level is higher, the atom absorbs a photon.','பயணம் முடிந்தது. வேறு தாவல்களை முயலுங்கள்; இறுதி மட்டம் உயர்வாக இருந்தால் அணு ஒளியனை உறிஞ்சும்.')}],
 build:function(x){
  x.nu=x.dots('r20',1,{geo:'sph'});x.tr=x.segs('r20',900,{geo:'cylG',blend:true,alpha:.9});x.al=x.dots('r20',1,{geo:'sph',blend:true,alpha:1});x.nb=x.segs('r20',8,{geo:'cylG',blend:true,alpha:.6});
  x.live('r20',P(-.8,1.3),function(ta,S){var Z=S.x;return Z.r0==null?'':'r₀ = '+Z.r0.toFixed(1)+' fm   θ = '+(Z.th*R2D).toFixed(1)+'°'},{w:1.5,W:880,px:34});
  x.text('r20','nucleus radius (to scale)','கரு ஆரம் (அளவுக்கேற்ப)',P(0,-.35),{w:1.1,W:640,px:28});
  x.rp=x.panel('rp',{pos:[C[0]+2.2,C[1]+.1,C[2]-.3],yaw:-.45,w:1.5,pw:860,ph:560,every:.2,draw:function(c,W,H2,ta,S){var Z=S.x;if(Z.r0==null)return;var xs=[],ys=[];for(var b=1;b<=100;b+=1){xs.push(b);ys.push(2*Math.atan(Z.r0/(2*b))*R2D)}K.plot(c,W,H2,{title:ta?'சிதறல் கோணம் θ – தாக்க அளவு b':'Scattering angle θ against impact parameter b',xmin:0,xmax:100,ymin:0,ymax:180,series:[{x:xs,y:ys,color:'#6cf'}],vline:S.vals.b,xfmt:function(q){return q.toFixed(0)},yfmt:function(q){return q.toFixed(0)+'°'},xl:'b (fm)',nx:5,ny:3})}});
  x.ob=x.segs('b20',120,{geo:'cylG',blend:true,alpha:.45});x.pe=x.dots('b20',2,{geo:'sph',blend:true,alpha:1});x.pw=x.segs('b20',40,{geo:'cylG',blend:true,alpha:.95});x.pn=x.dots('b20',1,{geo:'sph',blend:true,alpha:1});
  x.live('b20',P(-1.0,1.65),function(ta,S){var Z=S.x;return Z.dE==null?'':(ta?'மட்டங்கள் ':'levels ')+S.vals.ni+' → '+S.vals.nf+'   '+(Z.dE>0?(ta?'வெளியீடு':'emission'):Z.dE<0?(ta?'உறிஞ்சல்':'absorption'):'—')},{w:1.6,W:940,px:34});
  x.bp=x.panel('bp',{pos:[C[0]+2.2,C[1]+.15,C[2]-.3],yaw:-.4,w:1.6,pw:900,ph:640,every:.2,draw:function(c,W,H2,ta,S){var Z=S.x;if(Z.dE==null)return;var v=S.vals;c.fillStyle='rgba(10,20,34,.92)';c.fillRect(0,0,W,H2);c.fillStyle='#fff';c.font='700 30px system-ui,"Nirmala UI",sans-serif';c.fillText(ta?'ஹைட்ரஜன் ஆற்றல் மட்டங்கள் (eV)':'Hydrogen energy levels (eV)',24,46);
    var y0=90,y1=H2-60,ey=function(E){return y0+(0-E)/13.6*(y1-y0)*.92};for(var n=1;n<=6;n++){var E=-13.6/(n*n),yy=ey(E);c.strokeStyle=(n===v.ni||n===v.nf)?'#fc6':'#789';c.lineWidth=(n===v.ni||n===v.nf)?5:3;c.beginPath();c.moveTo(120,yy);c.lineTo(500,yy);c.stroke();c.fillStyle='#cde';c.font='600 24px system-ui,sans-serif';c.fillText('n = '+n,24,yy+8);c.fillText(E.toFixed(2),520,yy+8)}
    if(Z.dE!==0){var xa=310,ya=ey(-13.6/(v.ni*v.ni)),yb=ey(-13.6/(v.nf*v.nf));c.strokeStyle=Z.dE>0?'#f66':'#6cf';c.lineWidth=6;c.beginPath();c.moveTo(xa,ya);c.lineTo(xa,yb);c.stroke();c.fillStyle=c.strokeStyle;c.beginPath();c.moveTo(xa,yb);c.lineTo(xa-14,yb+(yb>ya?-24:24));c.lineTo(xa+14,yb+(yb>ya?-24:24));c.closePath();c.fill();
      c.font='700 28px system-ui,"Nirmala UI",sans-serif';c.fillStyle='#fff';c.fillText('ΔE = '+Math.abs(Z.dE).toFixed(2)+' eV',600,y0+120);c.fillText('λ = '+Z.lamnm.toFixed(0)+' nm',600,y0+170);c.font='500 24px system-ui,"Nirmala UI",sans-serif';c.fillStyle='#9ab';c.fillText(Z.region,600,y0+215);var rg=wl2rgb(Z.lamnm);if(Z.lamnm>=380&&Z.lamnm<=750){c.fillStyle='rgb('+Math.round(rg[0]*255)+','+Math.round(rg[1]*255)+','+Math.round(rg[2]*255)+')';c.fillRect(600,y0+240,260,50)}}}})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,e=EL[v.el];Z.Zn=e.Z;Z.A=e.A;Z.R=1.2*Math.pow(e.A,1/3);Z.r0=2*e.Z*KE2/v.E;Z.th=2*Math.atan(Z.r0/(2*v.b));var v0=100,q=traj(v.b,Z.r0,v0);Z.tr=q.pts;Z.thNum=angNum(v.b,Z.r0,v0);Z.fan=[-80,-50,-30,-10,10,30,50,80].map(function(b){return traj(b,Z.r0,v0).pts});Z.rmin=Math.min.apply(null,q.pts.map(function(p){return Math.hypot(p[0],p[1])}));
  Z.dE=13.6*(1/(v.nf*v.nf)-1/(v.ni*v.ni));Z.lamnm=Z.dE===0?0:HY/Math.abs(Z.dE);Z.region=Z.lamnm<380?'ultraviolet':Z.lamnm>750?'infrared':'visible';Z.regionTa=Z.region==='ultraviolet'?'புற ஊதா':Z.region==='infrared'?'அகச்சிவப்பு':'கட்புலனாகும்';
  var sn={1:'Lyman',2:'Balmer',3:'Paschen',4:'Brackett',5:'Pfund',6:'Humphreys'};Z.series=sn[Math.min(v.ni,v.nf)]},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,nu=x.nu.begin(),tr=x.tr.begin(),al=x.al.begin(),nb=x.nb.begin();
  if(S.station===0){nu.add(P(0,0),Z.R*FM,[1,.35,.3],1);var fan=Z.fan;for(var k=0;k<fan.length;k++){var p=fan[k];for(var i=1;i<p.length;i++)tr.add(P(p[i-1][0]*FM,p[i-1][1]*FM),P(p[i][0]*FM,p[i][1]*FM),.004,[.4,.6,.9],.45)}
    var p=Z.tr,L=0,sg=[];for(var i=1;i<p.length;i++){var d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);sg.push(d);L+=d}for(var i=1;i<p.length;i++)tr.add(P(p[i-1][0]*FM,p[i-1][1]*FM),P(p[i][0]*FM,p[i][1]*FM),.008,[1,.85,.3],.95);
    var s=(t*.45%1)*L,acc=0;for(var i=0;i<sg.length;i++){if(s<=acc+sg[i]){var u=(s-acc)/Math.max(sg[i],1e-9);al.add(P((p[i][0]+(p[i+1][0]-p[i][0])*u)*FM,(p[i][1]+(p[i+1][1]-p[i][1])*u)*FM),.04,[1,1,.5],1);break}acc+=sg[i]}
    tr.add(P(-130*FM,v.b*FM),P(-130*FM,0),.0001,[1,1,1],0);tr.add(P(-1.4,0),P(1.5,0),.003,[.8,.8,.9],.25)}
  nu.end();tr.end();al.end();
  var ob=x.ob.begin(),pe=x.pe.begin(),pw=x.pw.begin(),pn=x.pn.begin();
  if(S.station===1){var sc=.06,cyc=9,tt=t%cyc,state=tt<3?v.ni:tt<7?v.nf:v.ni,jumping=false,j0=0;if(tt>=3&&tt<3.5){jumping=true;j0=(tt-3)/.5}else if(tt>=7&&tt<7.5){jumping=true;j0=(tt-7)/.5}
    var a=v.nf,b=v.ni;var from=tt<7?v.ni:v.nf,to=tt<7?v.nf:v.ni;
    for(var n=1;n<=6;n++){var r=sc*n*n,pts=[];for(var i=0;i<=40;i++){var an=i/40*2*PI;pts.push(P(r*Math.cos(an),r*.0+.0,r*Math.sin(an)))}for(var i=1;i<=40;i++)ob.add(pts[i-1],pts[i],n===v.ni||n===v.nf?.006:.003,n===v.ni||n===v.nf?[1,.85,.3]:[.5,.55,.7],n===v.ni||n===v.nf?.8:.4)}
    var rn=jumping?sc*(from*from+(to*to-from*from)*j0):sc*state*state,om=2*PI*.8/Math.pow(jumping?Math.max(from,to):state,1.5),ang=t*om*1.0+0;pn.add(P(0,0),.07,[1,.35,.3],1);pe.add(P(rn*Math.cos(ang),0,rn*Math.sin(ang)),.045,[.4,.7,1],1);
    var evE=(tt>=3&&tt<4.5)||(tt>=7&&tt<8.5);if(evE&&Z.dE!==0){var em=tt<7?Z.dE>0:Z.dE<0,u=tt<7?(tt-3)/1.5:(tt-7)/1.5,dir=em?1:-1,rg=wl2rgb(Z.lamnm),pr=em?u:1-u;for(var i=0;i<14;i++){var X=.7+pr*2.2-i*.03;if(X<.5)continue;pw.add(P(X,.0+Math.sin((X-pr*2.2)*40)*.04,.6),P(X+.03,.0+Math.sin((X+.03-pr*2.2)*40)*.04,.6),.012,[.4+.6*rg[0],.4+.6*rg[1],.4+.6*rg[2]],.95)}}}
  ob.end();pe.end();pw.end();pn.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.r0==null)return;
  if(S.station===0){row('Nucleus radius R = 1.2 A^(1/3) fm','கரு ஆரம் R = 1.2 A^(1/3) fm',Z.R.toFixed(2)+' fm');row('Distance of closest approach for b = 0, r₀ = 2Ze²/(4πε₀E)','b = 0 க்கு மிகக் குறைந்த தொலைவு r₀ = 2Ze²/(4πε₀E)',Z.r0.toFixed(1)+' fm');row('Scattering angle θ = 2 tan⁻¹(r₀/2b)','சிதறல் கோணம் θ = 2 tan⁻¹(r₀/2b)',(Z.th*R2D).toFixed(1)+'°');row('Scattering angle from the numerical path','எண்ணியல் பாதையிலிருந்து சிதறல் கோணம்',(Z.thNum*R2D).toFixed(1)+'°');row('Closest approach on this path','இப்பாதையில் மிகக் குறைந்த தொலைவு',Z.rmin.toFixed(1)+' fm');row('Check','சரிபார்ப்பு',Z.rmin>Z.R?(ta?'ஆல்ஃபா கருவைத் தொடுவதில்லை':'the alpha never touches the nucleus'):(ta?'ஆல்ஃபா கருவுக்குள் செல்லும் (மாதிரி செல்லாது)':'the alpha would reach the nucleus (model invalid)'))}
  else{var ni=v.ni,nf=v.nf;row('Energy of level n_i','n_i மட்டத்தின் ஆற்றல்',(-13.6/(ni*ni)).toFixed(2)+' eV');row('Energy of level n_f','n_f மட்டத்தின் ஆற்றல்',(-13.6/(nf*nf)).toFixed(2)+' eV');
    if(Z.dE===0)row('Transition','மாற்றம்',ta?'மாற்றம் இல்லை':'none (same level)');else{row('Photon energy |ΔE|','ஒளியன் ஆற்றல் |ΔE|',Math.abs(Z.dE).toFixed(3)+' eV');row('Wavelength λ = 1240/ΔE','அலைநீளம் λ = 1240/ΔE',Z.lamnm.toFixed(1)+' nm');row('Rydberg formula check 1/λ = R(1/n_f² − 1/n_i²), R = 1.097×10⁷ m⁻¹','ரிட்பெர்க் சரிபார்ப்பு 1/λ = R(1/n_f² − 1/n_i²), R = 1.097×10⁷ m⁻¹',(1e9/(1.097e7*Math.abs(1/(nf*nf)-1/(ni*ni)))).toFixed(1)+' nm');row('Process','செயல்முறை',Z.dE>0?(ta?'ஒளியன் வெளியீடு':'photon emitted'):(ta?'ஒளியன் உறிஞ்சல்':'photon absorbed'));row('Series','தொடர்',Z.series+' ('+(ta?Z.regionTa:Z.region)+')')}
    row('Radius of orbit n_i, rₙ = n² a₀ (a₀ = 0.529 Å)','n_i சுற்றுப்பாதை ஆரம் rₙ = n² a₀ (a₀ = 0.529 Å)',(0.529*ni*ni).toFixed(2)+' Å');row('Speed in orbit n_i','n_i இல் வேகம்',(2.19e6/ni).toExponential(2)+' m/s')}}
});
})();

/* VR modules 21-22 (radioactive decay and chain reaction; p-n junction). */
(function(){
var K=SBVR.kit,L=K.L,V=SBVR.math,C=K.C,col=K.col,PI=Math.PI,H=K.h,clamp=H.clamp,D2R=PI/180,R2D=180/PI;
function P(X,Y,Z){return[C[0]+X,C[1]+Y,C[2]+(Z||0)]}
function rng(seed){var s=seed>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}

/* ================================================================ MODULE 21 */
var ISO={po:{T:164e-6,u:'µs',en:'Polonium-214',ta:'பொலோனியம்-214',sec:164e-6,txt:'164 µs'},i131:{en:'Iodine-131',ta:'அயோடின்-131',sec:8.02*86400,txt:'8.02 days'},co60:{en:'Cobalt-60',ta:'கோபால்ட்-60',sec:5.27*3.156e7,txt:'5.27 years'},c14:{en:'Carbon-14',ta:'கார்பன்-14',sec:5730*3.156e7,txt:'5730 years'},ra:{en:'Radium-226',ta:'ரேடியம்-226',sec:1600*3.156e7,txt:'1600 years'},u238:{en:'Uranium-238',ta:'யுரேனியம்-238',sec:4.47e9*3.156e7,txt:'4.47×10⁹ years'}};
var ISL={};Object.keys(ISO).forEach(function(k){ISL[k]=L(ISO[k].en+' (T½ = '+ISO[k].txt+')',ISO[k].ta+' (T½ = '+ISO[k].txt+')')});
function nf(v){return v<1e4?String(Math.round(v*100)/100):K.sci(v,2)}
var TSIM=5,NN=400,GR=20;
K.make({id:'m21',unit:9,pages:'pp. 173–184',sections:'9.6 – 9.7',
 title:L('Radioactive decay, fission and chain reaction','கதிரியக்கச் சிதைவு, பிளவு, சங்கிலி வினை'),
 board:['N = N₀ e^(−λt)','Activity R = λ N  (unit: becquerel)','T½ = 0.6931 / λ','Chain reaction: k > 1 uncontrolled, k = 1 controlled'],
 stations:[
  K.st('dc','Decay of 400 nuclei','400 அணுக்கருக்களின் சிதைவு',['iso'],['c21','cp'],{dist:5.0,yaw:.2,pitch:.05}),
  K.st('ch','Chain reaction','சங்கிலி வினை',['k'],['h21'],{dist:5.0,yaw:.25,pitch:.2})],
 params:[K.choice('iso','Isotope','ஓரிடத்தான்',ISL,'c14'),K.slider('k','Neutrons per generation that cause fission, k','ஒரு தலைமுறையில் பிளவு செய்யும் நியூட்ரான்கள், k',.5,2.5,.1,1.5,'',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the half-life values of the isotopes are real data. The chance that a nucleus decays in a short time is proportional to λ, which is the physics behind N = N₀e^(−λt); the graph compares a random simulation with that law. Each fission releases about 200 MeV (textbook).','உண்மை இயற்பியல்: ஓரிடத்தான்களின் அரை ஆயுள் மதிப்புகள் உண்மைத் தரவு. ஓர் அணுக்கரு குறுகிய நேரத்தில் சிதைவடையும் வாய்ப்பு λ க்கு விகிதம்; இதுவே N = N₀e^(−λt) இன் இயற்பியல்; வரைபடம் ஒரு தற்செயல் உருவகத்தை அவ்விதியுடன் ஒப்பிடுகிறது. ஒவ்வொரு பிளவும் ஏறத்தாழ 200 MeV வெளியிடுகிறது (நூல்).')},
  {k:'illus',t:L('ILLUSTRATIVE: the simulation always runs with a half-life of 5 seconds, whatever isotope you choose, because real half-lives range from microseconds to billions of years. The panel states the real half-life and the real decay constant. In the chain reaction, k is held constant for each generation and the dots show at most 300 neutrons.','விளக்கத்திற்காக: எந்த ஓரிடத்தானைத் தேர்ந்தாலும் உருவகம் எப்போதும் 5 வினாடி அரை ஆயுளில் ஓடுகிறது; ஏனெனில் உண்மை அரை ஆயுள்கள் மைக்ரோ வினாடி முதல் பல நூறு கோடி ஆண்டுகள் வரை உள்ளன. பலகை உண்மை அரை ஆயுளையும் உண்மைச் சிதைவு மாறிலியையும் தெரிவிக்கிறது. சங்கிலி வினையில் ஒவ்வொரு தலைமுறைக்கும் k மாறாமல் வைக்கப்படுகிறது; புள்ளிகள் அதிகபட்சம் 300 நியூட்ரான்களைக் காட்டுகின்றன.')}],
 hotspots:[
  {id:'a',st:['dc'],pos:P(-1.0,1.1),name:L('Undecayed nuclei','சிதையாத அணுக்கருக்கள்'),text:L('Each yellow-green dot is a nucleus that has not decayed. Which one decays next is purely random, but on average a fixed fraction decays in each unit of time.','ஒவ்வொரு மஞ்சள்-பச்சைப் புள்ளியும் சிதையாத அணுக்கரு. அடுத்து எது சிதையும் என்பது முற்றிலும் தற்செயல்; ஆனால் சராசரியாக ஒவ்வொரு கால அலகிலும் ஒரு நிலையான பின்னம் சிதைகிறது.')},
  {id:'b',st:['dc'],pos:P(1.0,1.1),name:L('Half-life','அரை ஆயுள்'),text:L('After each half-life half of the remaining nuclei have decayed. The activity falls in the same way, R = λN.','ஒவ்வொரு அரை ஆயுளுக்குப் பிறகும் மீதமுள்ள அணுக்கருக்களில் பாதி சிதைந்துவிடும். செயல்பாடும் அதே வகையில் குறைகிறது, R = λN.')},
  {id:'c',st:['ch'],pos:P(0,1.3),name:L('Chain reaction','சங்கிலி வினை'),text:L('Each fission releases neutrons that can cause further fissions. If on average k > 1 neutron per fission causes another, the number grows rapidly; if k = 1 it stays steady, as in a reactor.','ஒவ்வொரு பிளவும் மேலும் பிளவுகளை உண்டாக்கக்கூடிய நியூட்ரான்களை வெளியிடுகிறது. சராசரியாக k > 1 நியூட்ரான் மற்றொரு பிளவை உண்டாக்கினால் எண்ணிக்கை வேகமாக உயரும்; k = 1 எனில் அணு உலையைப் போல நிலையாக இருக்கும்.')}],
 objectives:[L('Use N = N₀e^(−λt), T½ = 0.693/λ and R = λN.','N = N₀e^(−λt), T½ = 0.693/λ, R = λN ஐப் பயன்படுத்துதல்.'),L('Distinguish controlled and uncontrolled chain reactions.','கட்டுப்படுத்தப்பட்ட, கட்டுப்படுத்தப்படாத சங்கிலி வினைகளை வேறுபடுத்துதல்.')],
 quiz:[
  {q:L('After three half-lives the fraction of the nuclei remaining is:','மூன்று அரை ஆயுள்களுக்குப் பிறகு மீதமுள்ள அணுக்கருக்களின் பின்னம்:'),o:[L('1/8','1/8'),L('1/6','1/6'),L('1/3','1/3'),L('1/4','1/4')],a:0,why:L('(1/2)³ = 1/8.','(1/2)³ = 1/8.')},
  {q:L('The decay constant of an isotope with half-life 5 s is:','அரை ஆயுள் 5 s உள்ள ஓரிடத்தானின் சிதைவு மாறிலி:'),o:[L('0.139 s⁻¹','0.139 s⁻¹'),L('3.47 s⁻¹','3.47 s⁻¹'),L('5 s⁻¹','5 s⁻¹'),L('0.2 s⁻¹','0.2 s⁻¹')],a:0,why:L('λ = 0.693/5 = 0.139 s⁻¹.','λ = 0.693/5 = 0.139 s⁻¹.')},
  {q:L('In a nuclear reactor the chain reaction is kept at:','அணு உலையில் சங்கிலி வினை வைக்கப்படுவது:'),o:[L('k = 1','k = 1'),L('k > 1','k > 1'),L('k < 1 always','எப்போதும் k < 1'),L('k = 0','k = 0')],a:0,why:L('A steady, controlled reaction needs exactly one neutron per fission to cause another.','நிலையான, கட்டுப்படுத்தப்பட்ட வினைக்கு ஒரு பிளவுக்கு சரியாக ஒரு நியூட்ரான் மற்றொன்றை உண்டாக்க வேண்டும்.')}],
 tour:[
  {st:'dc',tag:'real',dur:26,set:{iso:'c14'},reset:true,t:L('Here are four hundred carbon-14 nuclei. Each one decays at random, and you cannot say which will go next. Yet the number left follows a smooth curve, N equals N naught e to the minus lambda t. The real half-life is 5730 years, but the simulation runs with a half-life of five seconds so that you can watch it.','இதோ நானூறு கார்பன்-14 அணுக்கருக்கள். ஒவ்வொன்றும் தற்செயலாகச் சிதைகிறது; எது அடுத்து சிதையும் என்று சொல்ல முடியாது. இருந்தாலும் மீதமுள்ள எண்ணிக்கை மென்மையான வளைவைப் பின்பற்றுகிறது, N = N₀ e^(−λt). உண்மை அரை ஆயுள் 5730 ஆண்டுகள்; ஆனால் நீங்கள் பார்க்க உருவகம் ஐந்து வினாடி அரை ஆயுளில் ஓடுகிறது.')},
  {st:'dc',tag:'real',dur:14,set:{iso:'po'},reset:false,t:L('Polonium-214 has a half-life of 164 microseconds, and uranium-238 has 4.5 billion years. The simulation looks the same, but the panel shows the very different real decay constants.','பொலோனியம்-214 இன் அரை ஆயுள் 164 மைக்ரோ வினாடி; யுரேனியம்-238 இன் அரை ஆயுள் 450 கோடி ஆண்டுகள். உருவகம் ஒரே மாதிரியாகத் தெரிகிறது; ஆனால் பலகை மிக வேறுபட்ட உண்மைச் சிதைவு மாறிலிகளைக் காட்டுகிறது.')},
  {st:'ch',tag:'real',dur:22,set:{k:1.5},reset:true,t:L('Fission of uranium-235 releases about 200 million electron-volts and two or three neutrons. If on average k neutrons from each fission cause another fission and k is greater than one, the number of fissions grows generation by generation: an uncontrolled chain reaction.','யுரேனியம்-235 இன் பிளவு ஏறத்தாழ 20 கோடி எலக்ட்ரான்-வோல்ட் ஆற்றலையும் இரண்டு அல்லது மூன்று நியூட்ரான்களையும் வெளியிடுகிறது. ஒவ்வொரு பிளவிலிருந்தும் சராசரியாக k நியூட்ரான்கள் மற்றொரு பிளவை உண்டாக்கி k ஒன்றை விடப் பெரிதாக இருந்தால் பிளவுகளின் எண்ணிக்கை தலைமுறை தலைமுறையாக உயரும்: கட்டுப்படுத்தப்படாத சங்கிலி வினை.')},
  {st:'ch',tag:'real',dur:14,set:{k:1},reset:false,t:L('With k equal to one, each generation has the same number of fissions: a controlled chain reaction, as in a nuclear reactor.','k = 1 எனில் ஒவ்வொரு தலைமுறையிலும் பிளவுகளின் எண்ணிக்கை சமம்: அணு உலையைப் போன்ற கட்டுப்படுத்தப்பட்ட சங்கிலி வினை.')},
  {st:'ch',tag:'mix',dur:6,set:{k:.7},reset:false,t:L('End of the tour. With k below one the reaction dies out.','பயணம் முடிந்தது. k ஒன்றுக்குக் கீழ் இருந்தால் வினை அணைந்துவிடும்.')}],
 build:function(x){var r=rng(7);x.nu=x.dots('c21',NN,{geo:'sph'});x.fl=x.dots('c21',40,{geo:'sph',blend:true,alpha:.9});x.pos=[];for(var i=0;i<NN;i++){x.pos.push(P(-.95+1.9*((i%GR)+.5)/GR,.95-1.7*(Math.floor(i/GR)+.5)/GR,0))}
  x.live('c21',P(-1.0,1.25),function(ta,S){var Z=S.x;return Z.alive==null?'':'N = '+Z.alive+' / '+NN+'   t = '+Z.tt.toFixed(1)+' s'},{w:1.2,W:720,px:34});
  x.cp=x.panel('cp',{pos:[C[0]+2.3,C[1]+.1,C[2]-.3],yaw:-.45,w:1.7,pw:980,ph:640,every:.2,draw:function(c,W,H2,ta,S){var Z=S.x;if(Z.alive==null)return;var lam=Math.LN2/TSIM,xs=[],ys=[];for(var q=0;q<=30;q+=.5){xs.push(q);ys.push(Math.exp(-lam*q))}var h=Z.hist||{t:[],n:[]};K.plot(c,W,H2,{title:ta?'N/N₀ – நேரம் (உருவகம்)':'N / N₀ against time (simulation)',xmin:0,xmax:30,ymin:0,ymax:1.05,series:[{x:xs,y:ys,color:'#fc6',label:ta?'N₀ e^(−λt)':'N₀ e^(−λt)'},{x:h.t,y:h.n,color:'#6cf',label:ta?'உருவகம்':'simulation'}],vline:Z.tt,xfmt:function(q){return q.toFixed(0)},yfmt:function(q){return q.toFixed(1)},xl:'t (s)',nx:6,ny:4})}});
  x.cd=x.dots('h21',300,{geo:'sph',blend:true,alpha:.9});x.pk=x.dots('h21',300,{geo:'sph',blend:true,alpha:.9});
  x.live('h21',P(-1.0,1.5),function(ta,S){var Z=S.x;return Z.g==null?'':(ta?'தலைமுறை ':'generation ')+Z.g+'   '+(ta?'நியூட்ரான்கள் ':'neutrons ')+K.sci(Z.Ng,2)},{w:1.7,W:1000,px:34});
  x.cq=x.panel('cq',{pos:[C[0]+2.3,C[1]+.1,C[2]-.3],yaw:-.45,w:1.5,pw:860,ph:560,every:.2,draw:function(c,W,H2,ta,S){var Z=S.x;if(Z.g==null)return;var k=S.vals.k,xs=[],ys=[];for(var q=0;q<=10;q++){xs.push(q);ys.push(Math.min(Math.pow(k,q),1e4))}K.plot(c,W,H2,{title:ta?'தலைமுறைக்கு நியூட்ரான்கள் (அளவு)':'Neutrons per generation',xmin:0,xmax:10,ymin:0,ymax:Math.max(2,Math.min(Math.pow(Math.max(k,1),10)*1.1,100)),series:[{x:xs,y:ys,color:'#f96'}],vline:Z.g,xfmt:function(q){return q.toFixed(0)},yfmt:function(q){return q.toFixed(q<10?1:0)},xl:ta?'தலைமுறை':'generation',nx:5,ny:4})}});
  x.reset2=function(){x.alive=[];for(var i=0;i<NN;i++)x.alive.push(true);x.n=NN;x.tt=0;x.hist={t:[0],n:[1]};x.hx=0;x.flash=[]}},
 reset:function(x){x.reset2&&x.reset2();x.S.x.hist=null},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,is=ISO[v.iso];Z.lamR=Math.LN2/is.sec;Z.tauR=1/Z.lamR;Z.Thalf=is.txt;if(!x.alive)x.reset2();Z.alive=x.n;Z.tt=x.tt;Z.hist=x.hist;Z.k=v.k},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,nu=x.nu.begin(),fl=x.fl.begin(),cd=x.cd.begin(),pk=x.pk.begin();
  if(S.station===0){if(!x.alive)x.reset2();var lam=Math.LN2/TSIM,p=1-Math.exp(-lam*dt*(S.speedMul||1)),sd=dt*(S.speedMul||1);x.tt+=sd;
    for(var i=0;i<NN;i++)if(x.alive[i]&&Math.random()<p){x.alive[i]=false;x.n--;x.flash.push({i:i,t:0})}
    x.hx+=sd;if(x.hx>=.5){x.hx=0;x.hist.t.push(x.tt);x.hist.n.push(x.n/NN)}
    if(x.tt>32||x.n===0&&x.tt>0){x.reset2()}
    for(var i=0;i<NN;i++){if(x.alive[i])nu.add(x.pos[i],.036,[.85,.95,.3],1);else nu.add(x.pos[i],.016,[.35,.38,.45],.5)}
    var fn=[];x.flash.forEach(function(f){f.t+=dt;if(f.t<.6){fn.push(f);if(fl.k<40)fl.add(x.pos[f.i],.05+.12*f.t,[1,.6,.3],1-f.t/.6)}});x.flash=fn;Z.alive=x.n;Z.tt=x.tt;Z.hist=x.hist}
  nu.end();fl.end();
  if(S.station===1){var k=v.k,g=Math.floor((t*.8)%11);Z.g=g;Z.Ng=Math.pow(k,g);Z.cum=0;for(var i=0;i<=g;i++)Z.cum+=Math.pow(k,i);var r=rng(11),n=Math.min(300,Math.round(Z.Ng));
    var prev=Math.min(300,Math.round(Math.pow(k,Math.max(0,g-1))));for(var i=0;i<n;i++){var u=r(),w=r(),z=r(),th=Math.acos(2*u-1),ph=2*PI*w,R=.9*Math.pow(z,1/3);var pos=P(R*Math.sin(th)*Math.cos(ph),.2+R*Math.cos(th)*.9,R*Math.sin(th)*Math.sin(ph));if(i<prev&&g>0)pk.add(pos,.035,[.5,.7,1],.9);else cd.add(pos,.045,[1,.55,.25],1)}}
  cd.end();pk.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;
  if(S.station===0){if(Z.lamR==null)return;row('Real half-life T½','உண்மை அரை ஆயுள் T½',Z.Thalf);row('Real decay constant λ = 0.6931/T½','உண்மைச் சிதைவு மாறிலி λ = 0.6931/T½',K.sci(Z.lamR,3)+' s⁻¹','(9.39)');row('Mean life 1/λ','சராசரி ஆயுள் 1/λ',Z.tauR>3.2e7?K.sci(Z.tauR/3.156e7,3)+' years':F(Z.tauR,'s',3));row('Simulation: nuclei left N','உருவகம்: மீதமுள்ள அணுக்கருக்கள் N',Z.alive+' / '+NN);row('Law N = N₀e^(−λt) at this time','விதி N = N₀e^(−λt) இந்த நேரத்தில்',(NN*Math.exp(-Math.LN2/TSIM*Z.tt)).toFixed(0),'(9.37)');row('Activity R = λN (real, per 10²⁰ nuclei)','செயல்பாடு R = λN (உண்மை, 10²⁰ அணுக்கருக்களுக்கு)',K.sci(Z.lamR*1e20,2)+' Bq','(9.38)')}
  else{if(Z.g==null)return;row('Multiplication k','பெருக்கம் k',v.k.toFixed(1));row('Neutrons in generation n = '+Z.g,'தலைமுறை n = '+Z.g+' இல் நியூட்ரான்கள்',nf(Z.Ng));row('Total fissions so far','இதுவரை மொத்தப் பிளவுகள்',nf(Z.cum));row('Energy released (200 MeV each)','வெளியான ஆற்றல் (ஒவ்வொன்றுக்கும் 200 MeV)',K.sci(Z.cum*200*1.602e-13,3)+' J');row('Type of chain reaction','சங்கிலி வினை வகை',v.k>1.05?(ta?'கட்டுப்படுத்தப்படாதது (k > 1)':'uncontrolled (k > 1)'):v.k>=.95?(ta?'கட்டுப்படுத்தப்பட்டது (k = 1)':'controlled (k = 1)'):(ta?'அணைகிறது (k < 1)':'dies out (k < 1)'))}}
});

/* ================================================================ MODULE 22 */
var SEM={si:{V0:.7,Is:1e-12,en:'Silicon',ta:'சிலிக்கான்'},ge:{V0:.3,Is:1e-8,en:'Germanium',ta:'ஜெர்மானியம்'}};
var SML={si:L('Silicon (barrier ≈ 0.7 V)','சிலிக்கான் (தடுப்பு ≈ 0.7 V)'),ge:L('Germanium (barrier ≈ 0.3 V)','ஜெர்மானியம் (தடுப்பு ≈ 0.3 V)')};
var VT=.02585,RS=100;
function diodeSolve(Vs,Is){var lo=-Math.abs(Vs)-1,hi=Math.max(Vs,0)+1;for(var i=0;i<90;i++){var m=(lo+hi)/2,f=Is*(Math.exp(Math.min(m/VT,60))-1)+(m-Vs)/RS;if(f>0)hi=m;else lo=m}var Vd=(lo+hi)/2;return{Vd:Vd,I:Is*(Math.exp(Math.min(Vd/VT,60))-1)}}
K.make({id:'m22',unit:10,pages:'pp. 202–205',sections:'10.3',
 title:L('PN junction and depletion layer','PN சந்தியும் குறைவு அடுக்கும்'),
 board:['Depletion layer: fixed ions, no free carriers','Barrier potential: Si ≈ 0.7 V, Ge ≈ 0.3 V','Forward bias: layer narrows, current flows','Reverse bias: layer widens, tiny current'],
 stations:[
  K.st('jn','The junction','சந்தி',['mat','Vs'],['j22'],{dist:4.6,yaw:.2,pitch:.25}),
  K.st('iv','Current–voltage curve','மின்னோட்டம் – மின்னழுத்த வளைவு',['mat','Vs'],['i22'],{dist:3.4,yaw:.2,pitch:.05})],
 params:[K.choice('mat','Semiconductor','குறைகடத்தி',SML,'si'),K.slider('Vs','Battery voltage (+ forward, − reverse)','மின்கல மின்னழுத்தம் (+ முன்னோக்கு, − பின்னோக்கு)',-5,3,.1,0,'V',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: the barrier voltages 0.7 V (silicon) and 0.3 V (germanium) are from the textbook. The current in the circuit with a 100 Ω resistor is found by solving the diode (Shockley) equation I = I_s (e^(V/V_T) − 1), V_T = 25.85 mV.','உண்மை இயற்பியல்: தடுப்பு மின்னழுத்தங்கள் 0.7 V (சிலிக்கான்), 0.3 V (ஜெர்மானியம்) நூலிலிருந்து. 100 Ω தடையுடனான சுற்றில் மின்னோட்டம் டையோடு (ஷாக்லி) சமன்பாடு I = I_s (e^(V/V_T) − 1), V_T = 25.85 mV ஐத் தீர்த்துக் காணப்படுகிறது.')},
  {k:'illus',t:L('ILLUSTRATIVE: the saturation currents (1 pA for silicon, 10 nA for germanium) are typical values, and the Shockley equation is beyond the textbook. The depletion width is drawn as proportional to √(V₀ − V), and the number and speed of the charge carriers are for the picture. There is no breakdown in this model.','விளக்கத்திற்காக: நிறைவு மின்னோட்டங்கள் (சிலிக்கானுக்கு 1 pA, ஜெர்மானியத்துக்கு 10 nA) வழக்கமான மதிப்புகள்; ஷாக்லி சமன்பாடு நூலுக்கு அப்பாற்பட்டது. குறைவு அடுக்கின் அகலம் √(V₀ − V) க்கு விகிதமாக வரையப்பட்டுள்ளது; மின்னூட்டத் தாங்கிகளின் எண்ணிக்கையும் வேகமும் படத்துக்கானவை. இம்மாதிரியில் முறிவு இல்லை.')}],
 hotspots:[
  {id:'a',st:['jn'],pos:P(-1.2,.7),name:L('p side','p பக்கம்'),text:L('Holes (red) are the majority carriers here. The acceptor atoms are fixed in the crystal.','இங்கு துளைகள் (சிவப்பு) பெரும்பான்மை தாங்கிகள். ஏற்பி அணுக்கள் படிகத்தில் நிலையாக உள்ளன.')},
  {id:'b',st:['jn'],pos:P(1.2,.7),name:L('n side','n பக்கம்'),text:L('Electrons (blue) are the majority carriers here. The donor atoms are fixed in the crystal.','இங்கு எலக்ட்ரான்கள் (நீலம்) பெரும்பான்மை தாங்கிகள். கொடை அணுக்கள் படிகத்தில் நிலையாக உள்ளன.')},
  {id:'c',st:['jn'],pos:P(0,.7),name:L('Depletion layer','குறைவு அடுக்கு'),text:L('Near the junction electrons and holes combine, leaving fixed ions that set up the barrier potential. Forward bias narrows the layer, reverse bias widens it.','சந்திக்கு அருகே எலக்ட்ரான்களும் துளைகளும் இணைந்து தடுப்பு மின்னழுத்தத்தை உருவாக்கும் நிலையான அயனிகளை விட்டுச் செல்கின்றன. முன்னோக்குச் சார்பு அடுக்கைக் குறுக்குகிறது; பின்னோக்குச் சார்பு விரிவாக்குகிறது.')},
  {id:'d',st:['iv'],pos:P(1.0,1.0),name:L('Knee of the curve','வளைவின் முழங்கால்'),text:L('Below the barrier voltage the forward current is tiny. Above it the current rises steeply. In reverse bias only a tiny leakage current flows.','தடுப்பு மின்னழுத்தத்துக்குக் கீழ் முன்னோக்கு மின்னோட்டம் மிகச் சிறியது; மேல் அது செங்குத்தாக உயரும். பின்னோக்குச் சார்பில் மிகச் சிறிய கசிவு மின்னோட்டம் மட்டுமே பாயும்.')}],
 objectives:[L('Explain the depletion layer and barrier potential.','குறைவு அடுக்கையும் தடுப்பு மின்னழுத்தத்தையும் விளக்குதல்.'),L('Describe the I–V characteristic in forward and reverse bias.','முன்னோக்கு, பின்னோக்குச் சார்பில் I–V பண்பை விளக்குதல்.')],
 quiz:[
  {q:L('When a p-n junction is forward biased, the depletion layer:','p-n சந்தி முன்னோக்குச் சார்பில் இருக்கும்போது குறைவு அடுக்கு:'),o:[L('becomes narrower','குறுகும்'),L('becomes wider','அகலமாகும்'),L('is unchanged','மாறாது'),L('disappears at once','உடனே மறையும்')],a:0,why:L('The applied voltage opposes the barrier potential.','பயன்படுத்தும் மின்னழுத்தம் தடுப்பு மின்னழுத்தத்தை எதிர்க்கிறது.')},
  {q:L('The barrier potential of silicon at 25 °C is about:','25 °C இல் சிலிக்கானின் தடுப்பு மின்னழுத்தம் ஏறத்தாழ:'),o:[L('0.7 V','0.7 V'),L('0.3 V','0.3 V'),L('7 V','7 V'),L('0 V','0 V')],a:0,why:L('Silicon 0.7 V, germanium 0.3 V.','சிலிக்கான் 0.7 V, ஜெர்மானியம் 0.3 V.')},
  {q:L('In reverse bias the current is:','பின்னோக்குச் சார்பில் மின்னோட்டம்:'),o:[L('very small (leakage)','மிகச் சிறியது (கசிவு)'),L('very large','மிகப் பெரியது'),L('exactly zero always','எப்போதும் சரியாகப் பூஜ்ஜியம்'),L('equal to forward','முன்னோக்குக்குச் சமம்')],a:0,why:L('Only minority carriers move, giving a tiny saturation current.','சிறுபான்மைத் தாங்கிகள் மட்டுமே நகர்வதால் மிகச் சிறிய நிறைவு மின்னோட்டம்.')}],
 tour:[
  {st:'jn',tag:'real',dur:22,set:{mat:'si',Vs:0},reset:true,t:L('A p-n junction with no battery. Holes on the left, electrons on the right. Near the junction they have combined and left a depletion layer of fixed positive and negative ions, which sets up a barrier potential of about 0.7 volt in silicon.','பேட்டரி இல்லாத p-n சந்தி. இடப்புறம் துளைகள், வலப்புறம் எலக்ட்ரான்கள். சந்திக்கு அருகே அவை இணைந்து நிலையான நேர், எதிர் அயனிகளால் ஆன குறைவு அடுக்கை விட்டுச் சென்றுள்ளன; இது சிலிக்கானில் ஏறத்தாழ 0.7 வோல்ட் தடுப்பு மின்னழுத்தத்தை உருவாக்குகிறது.')},
  {st:'jn',tag:'real',dur:20,set:{Vs:2},reset:false,t:L('Forward bias: the positive terminal to the p side. The layer shrinks, carriers cross the junction and a large current flows through the circuit.','முன்னோக்குச் சார்பு: நேர்முனை p பக்கத்துக்கு. அடுக்கு சுருங்கி, தாங்கிகள் சந்தியைக் கடந்து சுற்றில் பெரிய மின்னோட்டம் பாய்கிறது.')},
  {st:'jn',tag:'real',dur:20,set:{Vs:-4},reset:false,t:L('Reverse bias: the layer widens, the carriers are pulled away and only a tiny leakage current flows.','பின்னோக்குச் சார்பு: அடுக்கு விரிவடைந்து, தாங்கிகள் இழுக்கப்பட்டு மிகச் சிறிய கசிவு மின்னோட்டம் மட்டுமே பாய்கிறது.')},
  {st:'iv',tag:'real',dur:20,set:{Vs:1.5},reset:true,t:L('The current–voltage curve: almost nothing flows until about 0.7 volt, and then the current rises very steeply. In reverse the current is tiny. The marker shows the present state.','மின்னோட்டம் – மின்னழுத்த வளைவு: ஏறத்தாழ 0.7 வோல்ட் வரை எதுவும் பாய்வதில்லை; பிறகு மின்னோட்டம் மிகச் செங்குத்தாக உயர்கிறது. பின்னோக்கில் மின்னோட்டம் மிகச் சிறியது. குறிப்பான் தற்போதைய நிலையைக் காட்டுகிறது.')},
  {st:'iv',tag:'mix',dur:6,set:{mat:'ge'},reset:false,t:L('End of the tour. Germanium starts conducting at a lower voltage.','பயணம் முடிந்தது. ஜெர்மானியம் குறைந்த மின்னழுத்தத்தில் கடத்தத் தொடங்குகிறது.')}],
 build:function(x){var r=rng(5);x.sub=x.static('j22',function(m,mat){m.box(V.mul(V.mtr(C[0]-.75,C[1],C[2]),V.msc(1.5,.9,.7)),[.65,.3,.3],mat(.1,20));m.box(V.mul(V.mtr(C[0]+.75,C[1],C[2]),V.msc(1.5,.9,.7)),[.3,.35,.65],mat(.1,20))});
  x.dep=x.boxes('j22',1,{geo:'boxG',blend:true,alpha:.5});x.ho=x.dots('j22',50,{geo:'sph',blend:true,alpha:.95});x.el=x.dots('j22',50,{geo:'sph',blend:true,alpha:.95});x.io=x.dots('j22',24,{geo:'sph',blend:true,alpha:.95});x.ca=x.arrows('j22',1);
  x.u=[];for(var i=0;i<50;i++)x.u.push({u:r(),y:r(),z:r(),f:r()*6});
  x.live('j22',P(-.6,.85),function(ta,S){var Z=S.x;return Z.Id==null?'':'V = '+Z.Vd.toFixed(2)+' V   I = '+K.fmt(Z.Id,'A',3)},{w:1.5,W:880,px:34});
  x.live('j22',P(0,-.75),function(ta,S){var Z=S.x;return Z.W==null?'':(ta?'குறைவு அடுக்கு அகலம் ':'depletion width ')+(Z.W*100).toFixed(0)+' %'},{w:1.4,W:820,px:34});
  x.text('j22','p','p',P(-1.2,.0),{w:.3,W:160,px:50});x.text('j22','n','n',P(1.2,.0),{w:.3,W:160,px:50});
  x.ip=x.panel('i22',{pos:[C[0],C[1]+.15,C[2]],yaw:0,w:2.5,pw:1400,ph:700,every:.1,draw:function(c,W,H2,ta,S){var Z=S.x;if(Z.Id==null)return;var is=SEM[S.vals.mat].Is,xs=[],ys=[],xr=[],yr=[];for(var V2=-5;V2<=1.0001;V2+=.01){xs.push(V2);ys.push(is*(Math.exp(Math.min(V2/VT,60))-1)*1e3)}
    for(var V2=-5;V2<=0.0001;V2+=.1){xr.push(V2);yr.push(is*(Math.exp(V2/VT)-1)*1e12)}
    c.save();K.plot(c,W*.6,H2,{title:ta?'முன்னோக்கு (mA)':'Forward region (mA)',xmin:0,xmax:1,ymin:0,ymax:30,series:[{x:xs.filter(function(q){return q>=0}),y:ys.filter(function(q,i){return xs[i]>=0}),color:'#6cf'}],vline:Math.max(0,Math.min(1,Z.Vd)),xfmt:function(q){return q.toFixed(1)},yfmt:function(q){return q.toFixed(0)},xl:'V (volt)',nx:5,ny:3});c.translate(W*.6,0);
    K.plot(c,W*.4,H2,{title:ta?'பின்னோக்கு (pA)':'Reverse region (pA)',xmin:-5,xmax:0,ymin:-is*1e12*1.5,ymax:is*1e12*.5,series:[{x:xr,y:yr,color:'#f96'}],vline:Math.min(0,Z.Vd),xfmt:function(q){return q.toFixed(0)},yfmt:function(q){return q.toFixed(is*1e12<10?1:0)},xl:'V (volt)',nx:5,ny:3});c.restore()}})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,m=SEM[v.mat];var q=diodeSolve(v.Vs,m.Is);Z.Vd=q.Vd;Z.Id=q.I;Z.V0=m.V0;var rel=Math.max(.08,Math.min(2.2,Math.sqrt(Math.max(0,m.V0-q.Vd)/m.V0)));Z.W=Math.max(.08,Math.min(2.0,Math.sqrt(Math.max(.0001,m.V0-q.Vd)/m.V0)));Z.mode=v.Vs>.05?'f':v.Vs<-.05?'r':'z'},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,dep=x.dep.begin(),ho=x.ho.begin(),el=x.el.begin(),io=x.io.begin(),ca=x.ca.begin();
  if(S.station===0&&Z.W!=null){var W=Z.W*.45,fwdI=Math.log10(1+Math.max(0,Z.Id)*1e4)/2,sp=Z.Id>0?.15+.6*clamp(fwdI,0,1):.03;
    dep.add(P(0,0),[W*2,.92,.72],[.8,.75,.3]);
    for(var i=0;i<x.u.length;i++){var o=x.u[i],cross=Z.mode==='f'&&Z.Id>1e-3,uh=(o.u+sp*t*(cross?1:.15))%1,xh,ue=(o.u+sp*t*(cross?1:.15))%1,xe;
      if(cross){xh=-1.5+uh*3;xe=1.5-ue*3;ho.add(P(xh,(o.y-.5)*.8,(o.z-.5)*.1+.5),.04,[1,.35,.3],1);el.add(P(xe,(o.y-.5)*.8,(o.z-.5)*.1+.5),.03,[.35,.6,1],1)}
      else{var jit=Math.sin(t*3+o.f)*.03;xh=-1.5+(-W+1.5)*(uh*.0+o.u)+jit;xe=W+(1.5-W)*(1-o.u)+jit;if(Z.mode==='r'){xh=-1.5+(-W+1.5)*(.1+.9*o.u*Math.min(1,1))+jit}ho.add(P(xh,(o.y-.5)*.8,(o.z-.5)*.1+.5),.04,[1,.35,.3],1);el.add(P(xe,(o.y-.5)*.8,(o.z-.5)*.1+.5),.03,[.35,.6,1],1)}}
    for(var i=0;i<12;i++){var yy=-.35+.7*((i%4)+.5)/4,zz=-.2+.4*(Math.floor(i/4)+.5)/3;io.add(P(-W*.5-.0,yy,.5),.035,[.9,.3,.3],.9);io.add(P(W*.5,yy,.5),.035,[.3,.5,.9],.9)}
    if(Z.mode==='f'&&Z.Id>1e-3){var Lc=.4+.8*clamp(Math.log10(1+Z.Id*1e3)/2,0,1);ca.add(P(-Lc/2,.65),P(Lc/2,.65),.025,[1,.85,.3])}else if(Z.mode==='r'&&false){}}
  dep.end();ho.end();el.end();io.end();ca.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.Id==null)return;
  row('Barrier potential V₀ (textbook)','தடுப்பு மின்னழுத்தம் V₀ (நூல்)',Z.V0.toFixed(1)+' V');row('Battery voltage','மின்கல மின்னழுத்தம்',v.Vs.toFixed(1)+' V ('+(Z.mode==='f'?(ta?'முன்னோக்கு':'forward'):Z.mode==='r'?(ta?'பின்னோக்கு':'reverse'):(ta?'சார்பு இல்லை':'no bias'))+')');
  row('Voltage across the junction','சந்தி முழுவதும் மின்னழுத்தம்',Z.Vd.toFixed(3)+' V');row('Current (with 100 Ω in series)','மின்னோட்டம் (100 Ω தொடரில்)',F(Z.Id,'A',3));row('Depletion width relative to no bias','சார்பின்றிய நிலையுடன் ஒப்பிட்ட குறைவு அடுக்கு அகலம்',(Z.W*100).toFixed(0)+' %')}
});
})();

/* VR modules 23-24 (transistor action; journey through scales). */
(function(){
var K=SBVR.kit,L=K.L,V=SBVR.math,C=K.C,col=K.col,PI=Math.PI,H=K.h,clamp=H.clamp;
function P(X,Y,Z){return[C[0]+X,C[1]+Y,C[2]+(Z||0)]}
function rng(seed){var s=seed>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function sup(e){return String(e).replace('-','⁻').replace(/[0-9]/g,function(d){return'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]})}

/* ================================================================ MODULE 23 */
function solveQ(IBu,beta,VCC,RL){var ib=IBu*1e-6,lo=0,hi=VCC;for(var i=0;i<80;i++){var vce=(lo+hi)/2,ic=beta*ib*Math.tanh(vce/.25),f=VCC-ic*RL*1e3-vce;if(f>0)lo=vce;else hi=vce}var vce=(lo+hi)/2;return{Vce:vce,Ic:beta*ib*Math.tanh(vce/.25)}}
K.make({id:'m23',unit:10,pages:'pp. 217–222',sections:'10.4',
 title:L('Transistor action','டிரான்சிஸ்டர் செயல்பாடு'),
 board:['I_E = I_B + I_C','β = I_C / I_B,   α = I_C / I_E','A small base current controls a large collector current','Load line: V_CE = V_CC − I_C R_L'],
 stations:[
  K.st('tr','Current flow in an n-p-n transistor','n-p-n டிரான்சிஸ்டரில் மின்னோட்டப் பாய்வு',['IB','beta','VCC','RL'],['t23'],{dist:4.6,yaw:.2,pitch:.25}),
  K.st('ch','Output characteristics and load line','வெளியீட்டுப் பண்புகளும் சுமைக்கோடும்',['IB','beta','VCC','RL'],['o23'],{dist:3.4,yaw:.2,pitch:.05})],
 params:[K.slider('IB','Base current I_B','அடி மின்னோட்டம் I_B',0,100,5,40,'µA',0),K.slider('beta','Current gain β','மின்னோட்ட ஈட்டம் β',50,200,10,100,'',0),K.slider('VCC','Supply voltage V_CC','வழங்கு மின்னழுத்தம் V_CC',3,12,1,9,'V',0),K.slider('RL','Load resistance R_L','சுமை மின்தடை R_L',.5,5,.5,1,'kΩ',1)],
 presets:{},
 legend:[{k:'real',t:L('REAL physics: I_E = I_B + I_C, β = I_C/I_B and α = I_C/I_E = β/(1 + β) are computed, and V_CE = V_CC − I_C R_L from the load line. When I_B is large the transistor saturates and I_C can no longer follow β I_B.','உண்மை இயற்பியல்: I_E = I_B + I_C, β = I_C/I_B, α = I_C/I_E = β/(1 + β) ஆகியவையும் சுமைக்கோட்டிலிருந்து V_CE = V_CC − I_C R_L உம் கணக்கிடப்படுகின்றன. I_B பெரிதாக இருக்கும்போது டிரான்சிஸ்டர் நிறைவடைந்து I_C ஆல் β I_B ஐப் பின்பற்ற முடியாது.')},
  {k:'illus',t:L('ILLUSTRATIVE: the shape of the characteristic near V_CE = 0 uses a smooth I_C = β I_B tanh(V_CE / 0.25 V), which is a simple model, not a measurement. The electrons drawn are only a picture of the flow; the base is drawn thicker than a real thin base, and the number of electrons leaving by the base is shown with at least one dot.','விளக்கத்திற்காக: V_CE = 0 அருகே பண்பு வளைவின் வடிவம் I_C = β I_B tanh(V_CE / 0.25 V) என்ற மென்மையான எளிய மாதிரி, அளவீடு அல்ல. வரையப்பட்ட எலக்ட்ரான்கள் பாய்வின் படம் மட்டுமே; அடிப்பகுதி உண்மையின் மெல்லிய அடியை விடத் தடிமனாக வரையப்பட்டுள்ளது; அடிவழி வெளியேறும் எலக்ட்ரான்கள் குறைந்தது ஒரு புள்ளியாகக் காட்டப்படுகின்றன.')}],
 hotspots:[
  {id:'a',st:['tr'],pos:P(-1.3,.7),name:L('Emitter (n)','உமிழ்ப்பான் (n)'),text:L('The emitter is heavily doped and sends a stream of electrons into the base.','உமிழ்ப்பான் அதிக ஊட்டமேற்றப்பட்டது; அது அடிக்குள் எலக்ட்ரான்களின் ஓட்டத்தை அனுப்புகிறது.')},
  {id:'b',st:['tr'],pos:P(-.5,.7),name:L('Base (p)','அடி (p)'),text:L('The base is very thin and lightly doped, so only a few electrons recombine here and leave as the small base current.','அடி மிக மெல்லியது, குறைவாக ஊட்டமேற்றப்பட்டது; எனவே சில எலக்ட்ரான்கள் மட்டுமே இங்கு மீண்டும் இணைந்து சிறிய அடி மின்னோட்டமாக வெளியேறுகின்றன.')},
  {id:'c',st:['tr'],pos:P(.7,.7),name:L('Collector (n)','சேகரிப்பான் (n)'),text:L('Most of the electrons pass through the thin base and are collected here, giving the large collector current I_C = β I_B.','பெரும்பாலான எலக்ட்ரான்கள் மெல்லிய அடியைக் கடந்து இங்குச் சேகரிக்கப்படுகின்றன; இதுவே பெரிய சேகரிப்பான் மின்னோட்டம் I_C = β I_B.')},
  {id:'d',st:['ch'],pos:P(1.1,1.0),name:L('Operating point','செயல்படு புள்ளி'),text:L('The operating point is where the load line crosses the characteristic for the chosen base current.','தேர்ந்த அடி மின்னோட்டத்துக்கான பண்பு வளைவை சுமைக்கோடு வெட்டும் இடமே செயல்படு புள்ளி.')}],
 objectives:[L('Use I_E = I_B + I_C, β and α.','I_E = I_B + I_C, β, α ஐப் பயன்படுத்துதல்.'),L('Explain how a small base current controls a larger collector current.','சிறிய அடி மின்னோட்டம் பெரிய சேகரிப்பான் மின்னோட்டத்தைக் கட்டுப்படுத்துவது எவ்வாறு என விளக்குதல்.')],
 quiz:[
  {q:L('I_B = 40 µA and β = 100. The collector current in the active region is:','I_B = 40 µA, β = 100. செயல் பகுதியில் சேகரிப்பான் மின்னோட்டம்:'),o:[L('4 mA','4 mA'),L('0.4 mA','0.4 mA'),L('40 mA','40 mA'),L('0.04 mA','0.04 mA')],a:0,why:L('I_C = β I_B = 100 × 40 µA = 4 mA.','I_C = β I_B = 100 × 40 µA = 4 mA.')},
  {q:L('The emitter current of this transistor is:','இந்த டிரான்சிஸ்டரின் உமிழ்ப்பான் மின்னோட்டம்:'),o:[L('4.04 mA','4.04 mA'),L('4 mA','4 mA'),L('3.96 mA','3.96 mA'),L('0.04 mA','0.04 mA')],a:0,why:L('I_E = I_B + I_C = 0.04 + 4 = 4.04 mA.','I_E = I_B + I_C = 0.04 + 4 = 4.04 mA.')},
  {q:L('α is always:','α எப்போதும்:'),o:[L('slightly less than 1','1 ஐ விடச் சற்றுக் குறைவு'),L('greater than 1','1 ஐ விட அதிகம்'),L('equal to β','β க்குச் சமம்'),L('equal to zero','பூஜ்ஜியம்')],a:0,why:L('α = I_C/I_E and I_C < I_E.','α = I_C/I_E; I_C < I_E.')}],
 tour:[
  {st:'tr',tag:'real',dur:24,set:{IB:40,beta:100,VCC:9,RL:1},reset:true,t:L('An n-p-n transistor. Electrons stream from the emitter into the thin base. Only a tiny fraction leaves through the base lead as the base current. The rest are swept into the collector. A base current of 40 microamps controls a collector current of 4 milliamps: the current gain beta is 100.','n-p-n டிரான்சிஸ்டர். எலக்ட்ரான்கள் உமிழ்ப்பானிலிருந்து மெல்லிய அடிக்குள் பாய்கின்றன. மிகச் சிறிய பகுதி மட்டுமே அடி முனை வழியே அடி மின்னோட்டமாக வெளியேறுகிறது. மற்றவை சேகரிப்பானுக்குள் இழுக்கப்படுகின்றன. 40 மைக்ரோஆம்பியர் அடி மின்னோட்டம் 4 மில்லிஆம்பியர் சேகரிப்பான் மின்னோட்டத்தைக் கட்டுப்படுத்துகிறது: மின்னோட்ட ஈட்டம் β = 100.')},
  {st:'tr',tag:'real',dur:16,set:{IB:80},reset:false,t:L('Double the base current and the collector current doubles, until the load resistor takes most of the supply voltage and the transistor starts to saturate.','அடி மின்னோட்டத்தை இரட்டிப்பாக்கினால் சுமைத்தடை வழங்கு மின்னழுத்தத்தின் பெரும்பகுதியை எடுத்துக்கொண்டு டிரான்சிஸ்டர் நிறைவடையத் தொடங்கும் வரை சேகரிப்பான் மின்னோட்டமும் இரட்டிப்பாகும்.')},
  {st:'ch',tag:'real',dur:22,set:{IB:40},reset:true,t:L('The output characteristics: collector current against collector-emitter voltage, one curve for each base current. In the active region the curves are flat. The load line shows what the circuit allows, and the operating point is where it crosses the curve for the chosen base current.','வெளியீட்டுப் பண்புகள்: சேகரிப்பான்-உமிழ்ப்பான் மின்னழுத்தத்துக்கு எதிராக சேகரிப்பான் மின்னோட்டம்; ஒவ்வொரு அடி மின்னோட்டத்துக்கும் ஒரு வளைவு. செயல் பகுதியில் வளைவுகள் தட்டையானவை. சுற்று அனுமதிப்பதை சுமைக்கோடு காட்டுகிறது; தேர்ந்த அடி மின்னோட்டத்துக்கான வளைவை அது வெட்டும் இடமே செயல்படு புள்ளி.')},
  {st:'ch',tag:'mix',dur:6,set:null,reset:false,t:L('End of the tour. Change the base current, the gain and the load.','பயணம் முடிந்தது. அடி மின்னோட்டம், ஈட்டம், சுமையை மாற்றுங்கள்.')}],
 build:function(x){var r=rng(3);
  x.bl=x.static('t23',function(m,mat){m.box(V.mul(V.mtr(C[0]-1.25,C[1],C[2]),V.msc(1.1,.9,.6)),[.35,.45,.8],mat(.1,20));m.box(V.mul(V.mtr(C[0]-.55,C[1],C[2]),V.msc(.3,.9,.6)),[.8,.35,.35],mat(.1,20));m.box(V.mul(V.mtr(C[0]+.4,C[1],C[2]),V.msc(1.6,.9,.6)),[.35,.45,.8],mat(.1,20));m.cyl(V.mseg(P(-.55,.45),P(-.55,1.2),.02),[.7,.7,.75],mat(.8,70),8,1,false);m.cyl(V.mseg(P(-1.8,0),P(-2.2,0),.02),[.7,.7,.75],mat(.8,70),8,1,false);m.cyl(V.mseg(P(1.2,0),P(1.6,0),.02),[.7,.7,.75],mat(.8,70),8,1,false)});
  x.el=x.dots('t23',60,{geo:'sph',blend:true,alpha:.95});x.bs=x.dots('t23',8,{geo:'sph',blend:true,alpha:.95});x.ar=x.arrows('t23',3);x.fate=[];for(var i=0;i<60;i++)x.fate.push({y:(r()-.5)*.7,z:.45,p:r(),s:.7+.6*r()});
  x.text('t23','Emitter (n)','உமிழ்ப்பான் (n)',P(-1.25,-.65),{w:.8,W:480,px:32});x.text('t23','Base (p)','அடி (p)',P(-.55,-.65),{w:.55,W:340,px:32});x.text('t23','Collector (n)','சேகரிப்பான் (n)',P(.4,-.65),{w:.8,W:480,px:32});
  x.live('t23',P(-1.2,1.15),function(ta,S){var Z=S.x;return Z.Ic==null?'':'I_B = '+K.fmt(Z.IBa,'A',3)+'   I_C = '+K.fmt(Z.Ic,'A',3)+'   I_E = '+K.fmt(Z.IE,'A',3)},{w:2.4,W:1400,px:34});
  x.op=x.panel('o23',{pos:[C[0],C[1]+.15,C[2]],yaw:0,w:2.1,pw:1200,ph:760,every:.1,draw:function(c,W,H2,ta,S){var Z=S.x,v=S.vals;if(Z.Ic==null)return;var sers=[],cl=['#456','#567','#789','#89a','#abc'],imax=Math.max(1,v.beta*100e-6*1e3*1.15);
    [20,40,60,80,100].forEach(function(ib,i){var xs=[],ys=[];for(var q=0;q<=v.VCC;q+=.1){xs.push(q);ys.push(v.beta*ib*1e-6*Math.tanh(q/.25)*1e3)}sers.push({x:xs,y:ys,color:cl[i],label:ib+' µA'})});
    var xs=[],ys=[];for(var q=0;q<=v.VCC;q+=.1){xs.push(q);ys.push(v.beta*v.IB*1e-6*Math.tanh(q/.25)*1e3)}sers.push({x:xs,y:ys,color:'#6cf',label:ta?'தேர்ந்த I_B':'chosen I_B'});
    sers.push({x:[0,v.VCC],y:[v.VCC/v.RL,0],color:'#f96',label:ta?'சுமைக்கோடு':'load line'});K.plot(c,W,H2,{title:ta?'I_C – V_CE':'I_C against V_CE',xmin:0,xmax:v.VCC,ymin:0,ymax:Math.max(imax,v.VCC/v.RL*1.05),series:sers,vline:Z.Vce,xfmt:function(q){return q.toFixed(0)},yfmt:function(q){return q.toFixed(0)},xl:'V_CE (V)',yl:'I_C (mA)',nx:6,ny:5})}})},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,q=solveQ(v.IB,v.beta,v.VCC,v.RL);Z.Vce=q.Vce;Z.Ic=q.Ic;Z.IBa=v.IB*1e-6;Z.IE=Z.IBa+Z.Ic;Z.sat=v.beta*Z.IBa>1.05*Z.Ic},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,t=S.t,el=x.el.begin(),bs=x.bs.begin(),ar=x.ar.begin();
  if(S.station===0&&Z.Ic!=null){var frac=Z.IBa/Z.IE,nb=Z.IBa>0?Math.max(1,Math.round(60*frac)):0,sp=.08+.5*clamp(Z.IE/10e-3,0,1);
    for(var i=0;i<60;i++){var f=x.fate[i],u=((t*sp*f.s)+i/60)%1,X=-2.2+u*3.6;if(Z.IE<1e-7)break;var toBase=i<nb;if(toBase&&X>-.55){X=-.55;var yy=f.y*.3+(X+.55)*0;var up=((t*sp*.5)+i/60)%1;bs.add(P(-.55,.4+.8*up,.45),.03,[.5,.8,1],1)}else el.add(P(X,f.y,.45),.03,[.5,.8,1],1)}
    var Lb=.15+.5*clamp(Z.IBa/100e-6,0,1),Lc=.2+.9*clamp(Z.Ic/10e-3,0,1);ar.add(P(-.55,.5),P(-.55,.5+Lb),.02,[1,.9,.3]);ar.add(P(1.2,.0),P(1.2+Lc,.0),.025,[1,.6,.3]);ar.add(P(-1.8,.0),P(-1.8-.2-Lc,.0),.025,[.6,1,.4])}
  el.end();bs.end();ar.end()},
 readout:function(S,ta,row,x){var Z=S.x,v=S.vals,F=K.fmt;if(Z.Ic==null)return;row('Base current I_B','அடி மின்னோட்டம் I_B',F(Z.IBa,'A',3));row('Collector current I_C','சேகரிப்பான் மின்னோட்டம் I_C',F(Z.Ic,'A',3));row('Emitter current I_E = I_B + I_C','உமிழ்ப்பான் மின்னோட்டம் I_E = I_B + I_C',F(Z.IE,'A',3));
  row('β = I_C / I_B','β = I_C / I_B',Z.IBa>0?(Z.Ic/Z.IBa).toFixed(1):'—');row('α = I_C / I_E','α = I_C / I_E',(Z.IE>0?(Z.Ic/Z.IE).toFixed(4):'—'));row('V_CE = V_CC − I_C R_L','V_CE = V_CC − I_C R_L',Z.Vce.toFixed(2)+' V');row('Region','பகுதி',Z.sat?(ta?'நிறைவு (I_C < β I_B)':'saturation (I_C < β I_B)'):(ta?'செயல் பகுதி':'active'))}
});

/* ================================================================ MODULE 24 */
var OBJ=[{s:1.7,c:[.9,.7,.5],en:'Human',ta:'மனிதர்'},{s:5e-3,c:[.9,.5,.3],en:'Ant',ta:'எறும்பு'},{s:7e-5,c:[.8,.7,.6],en:'Human hair (width)',ta:'மனித முடி (அகலம்)'},{s:7e-6,c:[.9,.2,.25],en:'Red blood cell',ta:'சிவப்பணு'},{s:2e-6,c:[.5,.8,.4],en:'Bacterium',ta:'பாக்டீரியா'},{s:5.5e-7,c:[.4,.95,.4],en:'Wavelength of green light',ta:'பச்சை ஒளியின் அலைநீளம்'},{s:1e-7,c:[.8,.4,.9],en:'Virus',ta:'வைரஸ்'},{s:2e-8,c:[1,.85,.2],en:'Gold nanoparticle (20 nm)',ta:'தங்க நானோதுகள் (20 nm)'},{s:2e-9,c:[.5,.7,1],en:'DNA double helix (width)',ta:'DNA இரட்டைச் சுருள் (அகலம்)'},{s:7e-10,c:[.6,.6,.7],en:'C₆₀ fullerene',ta:'C₆₀ ஃபுல்லரீன்'},{s:1e-10,c:[.5,.9,1],en:'Hydrogen atom',ta:'ஹைட்ரஜன் அணு'},{s:13.96e-15,c:[1,.35,.3],en:'Gold nucleus (R = 6.97 fm)',ta:'தங்கக் கரு (R = 6.97 fm)'},{s:2.4e-15,c:[1,.5,.4],en:'Proton (R₀ = 1.2 fm)',ta:'புரோட்டான் (R₀ = 1.2 fm)'}];
var EL24={h:{Z:1,A:1,en:'Hydrogen (A = 1)',ta:'ஹைட்ரஜன் (A = 1)'},he:{Z:2,A:4,en:'Helium (A = 4)',ta:'ஹீலியம் (A = 4)'},c:{Z:6,A:12,en:'Carbon (A = 12)',ta:'கார்பன் (A = 12)'},fe:{Z:26,A:56,en:'Iron (A = 56)',ta:'இரும்பு (A = 56)'},au:{Z:79,A:197,en:'Gold (A = 197)',ta:'தங்கம் (A = 197)'},u:{Z:92,A:238,en:'Uranium (A = 238)',ta:'யுரேனியம் (A = 238)'}};
var EL24L={};Object.keys(EL24).forEach(function(k){EL24L[k]=L(EL24[k].en,EL24[k].ta)});
var R0=1.2e-15,UU=1.6605e-27;
K.make({id:'m24',unit:11,pages:'pp. 255, 275',sections:'11.2 (nuclear size: 9.4.4)',
 title:L('Journey through scales: from the nanoscale to particles','அளவுகள் வழிப் பயணம்: நானோ அளவிலிருந்து துகள்கள் வரை'),
 board:['Nucleus: R = R₀ A^(1/3),  R₀ = 1.2 fm','1 nm = 10⁻⁹ m,  1 fm = 10⁻¹⁵ m','Density of nuclear matter ≈ 2.3 × 10¹⁷ kg m⁻³','Atom ≈ 10⁻¹⁰ m, nucleus ≈ 10⁻¹⁵ to 10⁻¹⁴ m'],
 stations:[
  K.st('sc','Zoom through the scales','அளவுகள் வழியே பெரிதாக்கல்',['e'],['z24'],{dist:4.4,yaw:0,pitch:.05}),
  K.st('nu','Building a nucleus','அணுக்கருவை உருவாக்குதல்',['el'],['n24'],{dist:4.6,yaw:.3,pitch:.2})],
 params:[K.slider('e','Zoom: 1 m on the screen equals 10^e m','பெரிதாக்கல்: திரையில் 1 மீ = 10^e மீ',-15,0,.25,0,'',2),K.choice('el','Nucleus','அணுக்கரு',EL24L,'au')],
 presets:{},
 legend:[{k:'real',t:L('REAL physics and data: the sizes of the objects are typical measured values, and each object is drawn at its true size relative to the scale ruler, with R = R₀ A^(1/3) for the nucleus (R₀ = 1.2 fm, as in the textbook). The density of nuclear matter is computed from these numbers.','உண்மை இயற்பியலும் தரவும்: பொருள்களின் அளவுகள் வழக்கமான அளவீட்டு மதிப்புகள்; ஒவ்வொரு பொருளும் அளவுகோல் கோட்டுடன் ஒப்பிட்டு அதன் உண்மை அளவில் வரையப்படுகிறது; அணுக்கருவுக்கு R = R₀ A^(1/3) (R₀ = 1.2 fm, நூலில் உள்ளபடி). அணுக்கரு பொருளின் அடர்த்தி இவ்வெண்களிலிருந்து கணக்கிடப்படுகிறது.')},
  {k:'illus',t:L('ILLUSTRATIVE: the objects are drawn as plain coloured spheres (a virus, a DNA helix or a wavelength is not really a sphere). In the nucleus view the positions of the protons (red) and neutrons (grey) are chosen at random inside the nuclear radius; real nucleons are not at fixed spots, and their sizes are drawn smaller than the spacing.','விளக்கத்திற்காக: பொருள்கள் எளிய வண்ணக் கோளங்களாக வரையப்படுகின்றன (வைரஸ், DNA சுருள், அலைநீளம் ஆகியவை உண்மையில் கோளங்கள் அல்ல). அணுக்கருக் காட்சியில் புரோட்டான்கள் (சிவப்பு), நியூட்ரான்கள் (சாம்பல்) இடங்கள் கரு ஆரத்துக்குள் தற்செயலாகத் தேர்ந்தவை; உண்மை நியூக்ளியான்களுக்கு நிலையான இடங்கள் இல்லை; அவற்றின் அளவுகள் இடைவெளியை விடச் சிறியதாக வரையப்பட்டுள்ளன.')}],
 hotspots:[
  {id:'a',st:['sc'],pos:P(0,1.35),name:L('Scale ruler','அளவுகோல் கோடு'),text:L('The bar is always exactly one metre long on the screen. The number tells you what that metre stands for at this zoom: at 10⁻¹⁰ it stands for the size of an atom.','இக்கோடு திரையில் எப்போதும் சரியாக ஒரு மீட்டர் நீளம். இந்தப் பெரிதாக்கலில் அந்த மீட்டர் எதைக் குறிக்கிறது என்பதை எண் சொல்கிறது: 10⁻¹⁰ இல் அது ஓர் அணுவின் அளவு.')},
  {id:'b',st:['nu'],pos:P(1.5,.6),name:L('Nuclear radius','கரு ஆரம்'),text:L('R = R₀ A^(1/3): the radius grows only as the cube root of the mass number, so the density of nuclear matter is the same for all nuclei.','R = R₀ A^(1/3): ஆரம் நிறை எண்ணின் கனமூலத்தின்படி மட்டுமே வளர்கிறது; எனவே அணுக்கரு பொருளின் அடர்த்தி எல்லா கருக்களுக்கும் ஒன்றே.')}],
 objectives:[L('Compare lengths from metres to femtometres on a logarithmic scale.','மீட்டர் முதல் ஃபெம்டோமீட்டர் வரை நீளங்களை மடக்கை அளவில் ஒப்பிடுதல்.'),L('Use R = R₀A^(1/3) and understand the very high density of nuclear matter.','R = R₀A^(1/3) ஐப் பயன்படுத்தி அணுக்கரு பொருளின் மிக உயர்ந்த அடர்த்தியைப் புரிந்துகொள்ளுதல்.')],
 quiz:[
  {q:L('How many times smaller is a nucleus than an atom, roughly?','அணுக்கரு, அணுவை விட ஏறத்தாழ எத்தனை மடங்கு சிறியது?'),o:[L('10⁴ to 10⁵ times','10⁴ முதல் 10⁵ மடங்கு'),L('10 times','10 மடங்கு'),L('100 times','100 மடங்கு'),L('10⁹ times','10⁹ மடங்கு')],a:0,why:L('Atom ≈ 10⁻¹⁰ m and nucleus ≈ 10⁻¹⁵ to 10⁻¹⁴ m.','அணு ≈ 10⁻¹⁰ m; அணுக்கரு ≈ 10⁻¹⁵ முதல் 10⁻¹⁴ m.')},
  {q:L('The radius of a nucleus with A = 8 is:','A = 8 உள்ள அணுக்கருவின் ஆரம்:'),o:[L('2 R₀','2 R₀'),L('8 R₀','8 R₀'),L('4 R₀','4 R₀'),L('R₀','R₀')],a:0,why:L('R = R₀ × 8^(1/3) = 2R₀.','R = R₀ × 8^(1/3) = 2R₀.')},
  {q:L('The density of nuclear matter is about:','அணுக்கரு பொருளின் அடர்த்தி ஏறத்தாழ:'),o:[L('2×10¹⁷ kg m⁻³','2×10¹⁷ kg m⁻³'),L('2×10³ kg m⁻³','2×10³ kg m⁻³'),L('2×10⁻³ kg m⁻³','2×10⁻³ kg m⁻³'),L('2×10⁹ kg m⁻³','2×10⁹ kg m⁻³')],a:0,why:L('A u / (4/3 π R³) = u / (4/3 π R₀³).','A u / (4/3 π R³) = u / (4/3 π R₀³).')}],
 tour:[
  {st:'sc',tag:'real',dur:14,set:{e:0},reset:true,t:L('Start at human scale. The bar is one metre on the screen and here it also stands for one metre. A person is about 1.7 metres.','மனித அளவில் தொடங்குங்கள். கோடு திரையில் ஒரு மீட்டர்; இங்கு அது உண்மையிலும் ஒரு மீட்டர். ஒரு மனிதர் ஏறத்தாழ 1.7 மீட்டர்.')},
  {st:'sc',tag:'real',dur:14,set:{e:-5},reset:false,t:L('Zoom in by a factor of a hundred thousand. Now one metre on the screen stands for ten micrometres, and a red blood cell fills a good part of the view.','ஒரு லட்சம் மடங்கு பெரிதாக்குங்கள். இப்போது திரையில் ஒரு மீட்டர் பத்து மைக்ரோமீட்டரைக் குறிக்கிறது; சிவப்பணு பார்வையின் கணிசமான பகுதியை நிரப்புகிறது.')},
  {st:'sc',tag:'real',dur:14,set:{e:-8.5},reset:false,t:L('At the nanometre scale we meet a gold nanoparticle, a DNA helix and the C60 molecule. Nanotechnology works at this scale, from one to a hundred nanometres.','நானோமீட்டர் அளவில் தங்க நானோதுகள், DNA சுருள், C60 மூலக்கூறு ஆகியவற்றைச் சந்திக்கிறோம். நானோ தொழில்நுட்பம் ஒன்று முதல் நூறு நானோமீட்டர் வரையிலான இவ்வளவில் செயல்படுகிறது.')},
  {st:'sc',tag:'real',dur:14,set:{e:-10},reset:false,t:L('An atom, about ten to the minus ten metres across. Almost all of its mass is in a nucleus a hundred thousand times smaller.','ஓர் அணு, குறுக்களவு ஏறத்தாழ 10⁻¹⁰ மீட்டர். அதன் நிறையில் ஏறத்தாழ முழுவதும் அதை விட ஒரு லட்சம் மடங்கு சிறிய அணுக்கருவில் உள்ளது.')},
  {st:'sc',tag:'real',dur:14,set:{e:-14},reset:false,t:L('Zoom to ten to the minus fourteen metres. Now a gold nucleus fills the view, and a proton beside it is far smaller.','10⁻¹⁴ மீட்டருக்குப் பெரிதாக்குங்கள். இப்போது தங்கக் கரு பார்வையை நிரப்புகிறது; அருகிலுள்ள புரோட்டான் மிகச் சிறியது.')},
  {st:'nu',tag:'real',dur:22,set:{el:'au'},reset:true,t:L('A gold nucleus has 197 nucleons and its radius is 1.2 femtometres times the cube root of 197, about 7 femtometres. The density of nuclear matter is about 2.3 times ten to the 17 kilograms per cubic metre: a matchbox of it would weigh hundreds of millions of tonnes.','தங்கக் கருவில் 197 நியூக்ளியான்கள் உள்ளன; அதன் ஆரம் 1.2 ஃபெம்டோமீட்டர் × 197 இன் கனமூலம், ஏறத்தாழ 7 ஃபெம்டோமீட்டர். அணுக்கரு பொருளின் அடர்த்தி ஏறத்தாழ 2.3×10¹⁷ கிலோகிராம்/கன மீட்டர்: அதில் ஒரு தீப்பெட்டி அளவு பல நூறு கோடி கிலோகிராம் எடை இருக்கும்.')},
  {st:'nu',tag:'mix',dur:6,set:{el:'he'},reset:false,t:L('End of the tour. Choose other nuclei and compare their radii.','பயணம் முடிந்தது. வேறு அணுக்கருக்களைத் தேர்ந்து அவற்றின் ஆரங்களை ஒப்பிடுங்கள்.')}],
 build:function(x){var r=rng(9);x.obs=x.dots('z24',OBJ.length,{geo:'sphHi'});x.rul=x.segs('z24',3,{geo:'cylG',blend:true,alpha:.95});x.lbl=[];
  OBJ.forEach(function(o,i){x.lbl.push(x.live('z24',P(0,-5),function(ta,S){return ta?o.ta+' · '+K.fmt(o.s,'m',2):o.en+' · '+K.fmt(o.s,'m',2)},{w:1.3,W:760,px:30}))});
  x.live('z24',P(0,1.15),function(ta,S){var Z=S.x;return Z.e==null?'':(ta?'திரையில் 1 மீ  =  ':'1 m on the screen  =  ')+K.fmt(Math.pow(10,Z.e),'m',3)},{w:1.6,W:960,px:36});
  x.nuc=x.dots('n24',238,{geo:'sph'});x.nsh=x.dots('n24',1,{geo:'sph',blend:true,alpha:.18});x.nlab=x.live('n24',P(0,1.5),function(ta,S){var Z=S.x;return Z.Rn==null?'':'A = '+Z.A+'   Z = '+Z.Zn+'   R = '+(Z.Rn*1e15).toFixed(2)+' fm'},{w:1.7,W:1000,px:34});
  x.np=[];for(var i=0;i<238;i++){var u=r(),w=r(),z=r();x.np.push({u:u,w:w,z:z,f:r()})}},
 compute:function(x){var S=x.S,v=S.vals,Z=S.x,e=EL24[v.el];Z.e=v.e;Z.Zn=e.Z;Z.A=e.A;Z.Rn=R0*Math.pow(e.A,1/3);Z.rho=e.A*UU/(4/3*PI*Math.pow(Z.Rn,3));Z.atomRatio=1.06e-10/(2*Z.Rn)},
 frame:function(dt,x){var S=x.S,v=S.vals,Z=S.x,obs=x.obs.begin(),rl=x.rul.begin(),nuc=x.nuc.begin(),nsh=x.nsh.begin();
  if(S.station===0){var sc=Math.pow(10,v.e),vis=[];OBJ.forEach(function(o,i){var d=o.s/sc;vis.push({i:i,d:d,ok:d>.03&&d<5})});var list=vis.filter(function(q){return q.ok}).sort(function(a,b){return a.d-b.d}),tot=0;list.forEach(function(q){tot+=q.d+.5});var X=-tot/2;
    x.lbl.forEach(function(l,i){l.pos=P(0,-9)});
    list.forEach(function(q){var rr=q.d/2;X+=q.d/2;obs.add(P(X,-.1+Math.max(0,rr-.45)*0,0),rr,OBJ[q.i].c,1);x.lbl[q.i].pos=P(X,Math.min(1.0,rr+.2),.3);X+=q.d/2+.5});
    rl.add(P(-.5,-1.0),P(.5,-1.0),.012,[1,.9,.3]);rl.add(P(-.5,-1.06),P(-.5,-.94),.01,[1,.9,.3]);rl.add(P(.5,-1.06),P(.5,-.94),.01,[1,.9,.3])}
  obs.end();rl.end();
  if(S.station===1){var s=.25e15,R=Z.Rn*s,A=Z.A,r=rng(17);nsh.add(P(0,0),R,[.6,.7,1],.18);for(var i=0;i<A;i++){var o=x.np[i],th=Math.acos(2*o.u-1),ph=2*PI*o.w,rr=R*.9*Math.pow(o.z,1/3);nuc.add(P(rr*Math.sin(th)*Math.cos(ph),rr*Math.cos(th),rr*Math.sin(th)*Math.sin(ph)),R0*s*.45,o.f<Z.Zn/A?[1,.3,.3]:[.42,.44,.52],1)}}
  nuc.end();nsh.end()},
 readout:function(S,ta,row,x){var Z=S.x,F=K.fmt;if(Z.e==null)return;
  if(S.station===0){row('The metre on the screen stands for','திரையிலுள்ள மீட்டர் குறிப்பது',F(Math.pow(10,Z.e),'m',3));row('Atom compared with nucleus','அணு – அணுக்கரு ஒப்பீடு',ta?'அணு ஏறத்தாழ 10⁴ மடங்கு பெரிது (10³ – 10⁵)':'atom about 10⁴ times larger (10³ to 10⁵)');row('Orders of magnitude from human to proton','மனிதரிலிருந்து புரோட்டான் வரை பெருமை வரிசைகள்','1.7 m → 2.4 fm = '+Math.log10(1.7/2.4e-15).toFixed(1))}
  else{row('Mass number A, atomic number Z','நிறை எண் A, அணு எண் Z',Z.A+', '+Z.Zn);row('Radius R = R₀ A^(1/3)','ஆரம் R = R₀ A^(1/3)',(Z.Rn*1e15).toFixed(2)+' fm');row('Density A u / (4/3 π R³)','அடர்த்தி A u / (4/3 π R³)',K.sci(Z.rho,2)+' kg/m³');row('Atom (hydrogen, 10⁻¹⁰ m) over nucleus diameter','அணு (ஹைட்ரஜன், 10⁻¹⁰ m) / கரு விட்டம்',Z.atomRatio.toFixed(0))}}
});
})();

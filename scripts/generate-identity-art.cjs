// Generate the original NAMI identity illustration as a transparent WebP.
// This artwork is a decorative brand asset, not a portfolio project.
const sharp = require("sharp");
const path = require("node:path");
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]);
const mul=(a,s)=>a.map(v=>v*s), dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const unit=a=>mul(a,1/Math.sqrt(dot(a,a)));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function rotate([x,y,z]){
  const a=.75,b=-.42,c=-.34;
  [y,z]=[y*Math.cos(a)-z*Math.sin(a),y*Math.sin(a)+z*Math.cos(a)];
  [x,z]=[x*Math.cos(b)+z*Math.sin(b),-x*Math.sin(b)+z*Math.cos(b)];
  return [x*Math.cos(c)-y*Math.sin(c),x*Math.sin(c)+y*Math.cos(c),z];
}
const center=t=>[(2.05+.65*Math.cos(3*t))*Math.cos(2*t),(2.05+.65*Math.cos(3*t))*Math.sin(2*t),.82*Math.sin(3*t)];
function surface(t,u){
  const p=center(t), tangent=unit(sub(center(t+.0001),center(t-.0001)));
  const normal=unit(cross(tangent,[0,0,1])), binormal=unit(cross(tangent,normal));
  const twist=2*t+.32, n=add(mul(normal,Math.cos(twist)),mul(binormal,Math.sin(twist)));
  const b=add(mul(normal,-Math.sin(twist)),mul(binormal,Math.cos(twist)));
  const radial=add(mul(n,.67*Math.cos(u)),mul(b,.115*Math.sin(u)));
  return {p:rotate(add(p,radial)),radial:rotate(radial)};
}
const gauss=(x,c,w)=>Math.exp(-Math.pow((x-c)/w,2));
function shade(n){
  const [rx,ry,rz]=[2*n[2]*n[0],2*n[2]*n[1],2*n[2]*n[2]-1];
  const light=Math.max(0,Math.min(1,.19+.13*Math.max(0,rz)+.77*gauss(ry,-.48,.18)+.54*gauss(rx,.58,.22)+.38*gauss(ry,.62,.13)+Math.pow(1-Math.max(0,n[2]),3)*.25));
  const warm=gauss(rx,-.65,.28)*gauss(ry,.15,.6);
  return [Math.min(255,30+207*light+32*warm),25+204*light,Math.max(0,47+207*light-14*warm)];
}
const W=1800,H=1512, N=560,M=72, tau=2*Math.PI;
const pixels=Buffer.alloc(W*H*4), depth=new Float32Array(W*H).fill(-Infinity);
const vertices=[];
for(let i=0;i<N;i++){
  const row=[];
  for(let j=0;j<M;j++){
    const t=i*tau/N,u=j*tau/M, s=surface(t,u);
    let n=unit(cross(sub(surface(t+.0001,u).p,s.p),sub(surface(t,u+.0001).p,s.p)));
    if(dot(n,s.radial)<0)n=mul(n,-1);
    const [x,y,z]=s.p, perspective=1/(1-z*.045);
    row.push({x:(500+x*140*perspective)*W/1000,y:(420-y*140*perspective)*H/840,z,c:shade(n)});
  }
  vertices.push(row);
}
function triangle(a,b,c){
  const den=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);
  if(Math.abs(den)<.00001)return;
  const x0=Math.max(0,Math.floor(Math.min(a.x,b.x,c.x))),x1=Math.min(W-1,Math.ceil(Math.max(a.x,b.x,c.x)));
  const y0=Math.max(0,Math.floor(Math.min(a.y,b.y,c.y))),y1=Math.min(H-1,Math.ceil(Math.max(a.y,b.y,c.y)));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    const u=((b.y-c.y)*(x+.5-c.x)+(c.x-b.x)*(y+.5-c.y))/den;
    const v=((c.y-a.y)*(x+.5-c.x)+(a.x-c.x)*(y+.5-c.y))/den, w=1-u-v;
    if(u<0||v<0||w<0)continue;
    const z=u*a.z+v*b.z+w*c.z, index=y*W+x;
    if(z<depth[index])continue;
    depth[index]=z;
    for(let k=0;k<3;k++)pixels[index*4+k]=Math.round(u*a.c[k]+v*b.c[k]+w*c.c[k]);
    pixels[index*4+3]=255;
  }
}
for(let i=0;i<N;i++)for(let j=0;j<M;j++){
  const a=vertices[i][j],b=vertices[(i+1)%N][j],c=vertices[(i+1)%N][(j+1)%M],d=vertices[i][(j+1)%M];
  triangle(a,b,c);triangle(a,c,d);
}
sharp(pixels,{raw:{width:W,height:H,channels:4}}).resize(1500,1260).webp({quality:92,alphaQuality:100})
  .toFile(path.join(__dirname,"../public/nami-identity-form.webp"))
  .catch(error=>{console.error(error);process.exitCode=1});

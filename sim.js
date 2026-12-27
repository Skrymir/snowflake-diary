// Gravner–Griffeath snow crystal model, solved on one twelfth of the hexagon.
function makeSim(R){
  const start=[];let N=0;for(let m=0;m<=R;m++){start[m]=N;N+=(m>>1)+1}
  const idx=(x,z)=>{const y=-x-z,a=Math.abs(x),b=Math.abs(y),c=Math.abs(z),m=Math.max(a,b,c),j=Math.min(a,b,c);return m>R?-1:start[m]+j};
  const nb=new Int32Array(N*6),ring=new Int16Array(N),D=[[1,0],[-1,0],[0,1],[0,-1],[1,-1],[-1,1]];
  for(let m=0;m<=R;m++)for(let j=0;j<=m>>1;j++){const i=start[m]+j;ring[i]=m;D.forEach(([p,q],k)=>{const t=idx(m+p,-j+q);nb[i*6+k]=t<0?i:t})}
  const a=new Uint8Array(N),b=new Float32Array(N),c=new Float32Array(N),born=new Float32Array(N);
  let d=new Float32Array(N),e=new Float32Array(N);
  const s={R,N,start,idx,nb,a,c,born,tip:0,steps:0};
  s.reset=rho=>{a.fill(0);b.fill(0);c.fill(0);born.fill(9);d.fill(rho);a[0]=1;c[0]=1;d[0]=0;born[0]=0;s.tip=0;s.steps=0};
  s.step=P=>{
    const {rho,beta,alpha,theta,kappa,mu,gamma,vent}=P,lim=Math.min(R,s.tip+110),end=lim<R?start[lim+1]:N;
    for(let i=0,k=0;i<end;i++,k+=6){ // vapour spreads, and fresh air keeps arriving
      if(a[i]){e[i]=0;continue}
      const o=d[i];let t=o;
      for(let q=k;q<k+6;q++){const n=nb[q];t+=a[n]?o:d[n]}
      t/=7;e[i]=t+vent*(rho-t);
    }
    if(end===N)for(let i=start[R];i<N;i++)e[i]=rho;
    const w=d;d=e;e=w;
    if(end<N)for(let i=end;i<N;i++)d[i]=rho;
    const top=Math.min(N,start[Math.min(R,s.tip+2)]),add=[];
    for(let i=0,k=0;i<top;i++,k+=6){
      if(a[i])continue;
      const n=a[nb[k]]+a[nb[k+1]]+a[nb[k+2]]+a[nb[k+3]]+a[nb[k+4]]+a[nb[k+5]];
      if(!n)continue;
      let near=0;if(n===3){near=d[i];for(let q=k;q<k+6;q++)near+=d[nb[q]]}
      b[i]+=(1-kappa)*d[i];c[i]+=kappa*d[i];d[i]=0;
      if(n>3||b[i]>=(n<3?beta:1)||(n===3&&near<theta&&b[i]>=alpha)){add.push(i);continue}
      d[i]=mu*b[i]+gamma*c[i];b[i]*=1-mu;c[i]*=1-gamma;
    }
    for(const i of add){a[i]=1;c[i]+=b[i];b[i]=0;d[i]=0;if(ring[i]>s.tip)s.tip=ring[i]}
    s.steps++;return add;
  };
  return s;
}
if(typeof module!=='undefined')module.exports=makeSim;

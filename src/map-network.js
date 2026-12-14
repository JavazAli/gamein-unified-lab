// The same road graph drives route previews and vehicle markers.
export const ROAD_SEGMENTS=[[[230,445],[575,617]],[[330,308],[570,479]],[[280,625],[533,373]],[[795,630],[1090,800]],[[830,490],[1080,655]],[[925,555],[930,760]],[[1145,310],[1440,455]],[[1180,213],[1438,343]],[[1280,235],[1295,425]],[[615,546],[772,608]],[[1120,460],[1174,414]],[[575,617],[615,546]],[[772,608],[795,630]],[[1080,655],[1120,460]],[[1174,414],[1145,310]]];
const gap=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const project=(p,a,b)=>{let dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return [a[0]+dx*t,a[1]+dy*t];};
for(let [i,seg]of [...ROAD_SEGMENTS].entries())for(let p of seg){let nearest=ROAD_SEGMENTS.slice(0,15).filter((_,j)=>j!==i).map(([a,b])=>project(p,a,b)).filter(q=>gap(p,q)>.05).sort((a,b)=>gap(p,a)-gap(p,b))[0];if(nearest&&gap(p,nearest)<130)ROAD_SEGMENTS.push([p,nearest]);}
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
export function roadPath(from,to){if(gap(from,to)<.01)return [from,to];let segments=ROAD_SEGMENTS.map(([a,b])=>({a,b,points:[a,b]}));
 for(let i=0;i<segments.length;i++)for(let j=i+1;j<segments.length;j++){let a=segments[i],b=segments[j],r=[a.b[0]-a.a[0],a.b[1]-a.a[1]],q=[b.b[0]-b.a[0],b.b[1]-b.a[1]],d=cross(r,q);if(Math.abs(d)<.001)continue;let v=[b.a[0]-a.a[0],b.a[1]-a.a[1]],t=cross(v,q)/d,u=cross(v,r)/d;if(t>=0&&t<=1&&u>=0&&u<=1){let p=[a.a[0]+t*r[0],a.a[1]+t*r[1]];a.points.push(p);b.points.push(p);}}
 // Connect a terminal and a destination by their nearest road access.
 const access=p=>{let best=segments.map(s=>({s,p:project(p,s.a,s.b)})).sort((x,y)=>gap(p,x.p)-gap(p,y.p))[0];best.s.points.push(best.p);return best.p;};let start=access(from),end=access(to),nodes=new Map(),graph=new Map(),key=p=>p.map(x=>x.toFixed(4)).join(':');
 const link=(a,b)=>{let x=key(a),y=key(b);nodes.set(x,a);nodes.set(y,b);if(!graph.has(x))graph.set(x,[]);if(!graph.has(y))graph.set(y,[]);graph.get(x).push([y,gap(a,b)]);graph.get(y).push([x,gap(a,b)]);};
 for(let s of segments){s.points.sort((a,b)=>gap(s.a,a)-gap(s.a,b));for(let i=1;i<s.points.length;i++)link(s.points[i-1],s.points[i]);}link(from,start);link(end,to);
 let dist=new Map([[key(from),0]]),prev=new Map(),seen=new Set();while(true){let at=[...dist].filter(([k])=>!seen.has(k)).sort((a,b)=>a[1]-b[1])[0];if(!at)break;let[k,d]=at;if(k===key(to))break;seen.add(k);for(let[n,w]of graph.get(k)||[])if(d+w<(dist.get(n)??Infinity)){dist.set(n,d+w);prev.set(n,k);}}
 let path=[],k=key(to);if(!dist.has(k))throw Error('Road graph is disconnected');while(k){path.unshift(nodes.get(k));k=prev.get(k);}return path;
}
export function pointOnPath(path,t){if(t<=0)return path[0];if(t>=1)return path.at(-1);let lengths=path.slice(1).map((p,i)=>gap(path[i],p)),n=lengths.reduce((a,b)=>a+b,0)*Math.max(0,Math.min(1,t));for(let i=0;i<lengths.length;i++){if(n<=lengths[i]&&lengths[i]){let f=n/lengths[i];return [path[i][0]+(path[i+1][0]-path[i][0])*f,path[i][1]+(path[i+1][1]-path[i][1])*f];}n-=lengths[i];}return path.at(-1);}

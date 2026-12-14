export const DRINKS=[
{id:'o0',name:'نوشیدنی پرتقال',gen:0,flavor:'orange'},
{id:'l0',name:'نوشیدنی لیمو',gen:0,flavor:'lemon'},
{id:'b0',name:'نوشیدنی بری',gen:0,flavor:'berry'},
{id:'o1',name:'پرتقال کم‌شکر',gen:1,flavor:'orange'},
{id:'l1',name:'لیمو کم‌شکر',gen:1,flavor:'lemon'},
{id:'b1',name:'بری کم‌شکر',gen:1,flavor:'berry'},
{id:'o2',name:'پرتقال ویتامینه',gen:2,flavor:'orange',branch:'vitamin'},
{id:'l2',name:'لیمو ویتامینه',gen:2,flavor:'lemon',branch:'vitamin'},
{id:'b2',name:'بری ویتامینه',gen:2,flavor:'berry',branch:'vitamin'},
{id:'e2',name:'لیمو الکترولیتی',gen:2,flavor:'lemon',branch:'electro'}];
export const RAW_NAMES={water:'آب تصفیه‌شده',sugar:'شکر',orange:'کنسانتره پرتقال',lemon:'کنسانتره لیمو',berry:'کنسانتره بری',vitamin:'افزودنی ویتامین',electro:'افزودنی الکترولیت',pack:'بسته‌بندی'};
export const RAW_BASE={water:.2,sugar:1,orange:3,lemon:2.8,berry:3.5,vitamin:2.5,electro:3,pack:1.2};
export const drink=id=>DRINKS.find(p=>p.id===id);
export function bom(id){let p=drink(id);if(!p)throw Error('این محصول در کارخانه تولید نمی‌شود.');const b={water:6,[p.flavor]:1,sugar:p.gen===0?2:1,pack:1};if(p.gen===2)b[p.branch]=1;return b;}
export function trend(r){const points=[[1,[82,15,3]],[4,[65,30,5]],[7,[25,60,15]],[10,[8,27,65]],[12,[5,15,80]]];if(r<=1)return points[0][1];for(let i=1;i<points.length;i++)if(r<=points[i][0]){const[a,x]=points[i-1],[b,y]=points[i];return x.map((v,j)=>Math.round(v+(y[j]-v)*(r-a)/(b-a)));}return points.at(-1)[1];}
export const rawPrice=(r,k)=>Math.round(RAW_BASE[k]*(1+.02*(r-1)+.035*Math.sin(r+Object.keys(RAW_BASE).indexOf(k)))*100)/100;
export const sellPrice=(r,id)=>Math.round((drink(id).gen===0?24:drink(id).gen===1?29:38)*(.55+trend(r)[drink(id).gen]/100)*10)/10;
export const rawSpace=raw=>Object.entries(raw).reduce((n,[k,q])=>n+q*(k==='water'?.1:.2),0);
export const unlocked=(f,id)=>drink(id).gen===0||(drink(id).gen===1&&f.rd1)||(drink(id).gen===2&&f[drink(id).branch]);
export const VEHICLES={bike:{name:'موتور',cap:60,cost:1200,base:45,rate:2,speed:46},pickup:{name:'وانت',cap:200,cost:3200,base:78,rate:3,speed:76},van:{name:'کامیونت',cap:350,cost:4600,base:110,rate:4,speed:64},truck:{name:'کامیون',cap:1500,cost:12500,base:240,rate:7,speed:54}};

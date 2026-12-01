// Datos: modelos de partida, estado guardado en el móvil y su normalización. Se carga como script normal (comparte variables con los demás archivos): el orden importa, ver index.html.
const lun=()=>{const n=new Date();n.setDate(n.getDate()-(n.getDay()+6)%7);return iso(n.getFullYear(),n.getMonth(),n.getDate())};
const DEF=()=>({turnos:[{id:"i",cod:"I",nom:"Ileko",c:"#F59C24",ini:"08:00",fin:"17:00"},{id:"m",cod:"M",nom:"Mañana",c:"#2dd4ff",ini:"06:00",fin:"14:00"},{id:"t",cod:"T",nom:"Tarde",c:"#ffa94d",ini:"14:00",fin:"22:00"},{id:"n",cod:"N",nom:"Noche",c:"#b388ff",ini:"22:00",fin:"06:00"},{id:"l",cod:"L",nom:"Libre",c:"#3ddc84",libre:1},{id:"v",cod:"V",nom:"Vacaciones",c:"#ff6b9d",perm:1},{id:"f",cod:"F",nom:"Festivo",c:"#ff5a67",perm:1},{id:"c",cod:"C",nom:"Días de convenio",c:"#ffd24d",perm:1},{id:"d",cod:"LD",nom:"Libre disposición",c:"#5ad1c5",perm:1}],ref:lun(),ciclo:[...R("i",5),"l","l"],dias:{},hd:{},cfg:{modo:"d",h:8,dias:[1,1,1,1,1,0,0],ini:1,aini:0}});
const TPL=[["5 mañanas y 2 libres",[...R("m",5),...R("l",2)]],["Una semana de mañanas y otra de tardes",[...R("m",5),"l","l",...R("t",5),"l","l"]],["Mañana, tarde, noche y 2 libres",["m","t","n","l","l"]],["2 mañanas, 2 tardes, 2 noches y 2 libres",[...R("m",2),...R("t",2),...R("n",2),"l","l"]],["4 días de trabajo y 2 libres (mañanas)",[...R("m",4),"l","l"]],["Noches: 3 de trabajo y 3 libres",[...R("n",3),...R("l",3)]]];
const norm0=()=>{const c=S.cfg=S.cfg||{};if(c.h===undefined)c.h=c.sem??40;delete c.sem;c.modo=c.modo||"s";c.dias=Array.isArray(c.dias)&&c.dias.length===7?c.dias:[1,1,1,1,1,0,0];c.ini=c.ini??1;c.aini=c.aini??0;S.hd=S.hd||{};S.cb=S.cb||{};S.pd=S.pd||{};S.nt=S.nt||{};S.fe=S.fe||{};S.ex=S.ex||{}};
const HM=/^\d\d:\d\d$/,FD=/^\d{4}-\d\d-\d\d$/,objs=o=>o&&typeof o==="object"&&!Array.isArray(o)?o:{};
// Limpia los datos (guardados o importados): solo deja lo que la app sabe usar
const san=()=>{S.turnos=(Array.isArray(S.turnos)?S.turnos:[]).filter(t=>t&&typeof t==="object"&&/^[\w-]{1,20}$/.test(t.id)).map(t=>{const o={id:t.id,cod:String(t.cod??"").slice(0,3),nom:String(t.nom??"").slice(0,20),c:/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(t.c)?t.c:"#8a96a6"};
for(const k of["ini","fin","ini2","fin2"])if(HM.test(t[k]))o[k]=t[k];if(+t.desc>0)o.desc=Math.min(+t.desc,600);if(t.libre)o.libre=1;if(t.perm){o.perm=1;if(+t.cupo>0)o.cupo=Math.min(+t.cupo,366)}return o});
const ids=new Set(S.turnos.map(t=>t.id)),c=S.cfg;
S.ciclo=(Array.isArray(S.ciclo)?S.ciclo:[]).slice(0,120).map(i=>ids.has(i)?i:"");if(!FD.test(S.ref))S.ref=hoy();
const f=(m,ok)=>{for(const d in m)if(!FD.test(d)||!ok(m[d]))delete m[d]};
f(S.dias,v=>typeof v==="string"&&ids.has(v));f(S.pd,v=>typeof v==="string"&&FD.test(v));f(S.nt,v=>typeof v==="string"&&(S.nt[d]=0,1));
f(S.fe,v=>typeof v==="string");f(S.ex,v=>+v>0&&+v<=1440);f(S.cb,v=>v&&typeof v==="object"&&typeof v.con==="string"&&v.con);
f(S.hd,v=>v&&typeof v==="object"&&HM.test(v.ini)&&HM.test(v.fin));
for(const d in S.hd){const v=S.hd[d],o={ini:v.ini,fin:v.fin,desc:Math.max(0,+v.desc||0)};if(HM.test(v.ini2)&&HM.test(v.fin2)){o.ini2=v.ini2;o.fin2=v.fin2}S.hd[d]=o}
for(const d in S.cb){const v=S.cb[d];S.cb[d]={con:v.con.slice(0,30),dir:v.dir===-1?-1:1,ok:v.ok?1:0}}
for(const d in S.nt)S.nt[d]=String(S.nt[d]).slice(0,300);for(const d in S.fe)S.fe[d]=String(S.fe[d]).slice(0,40);
c.h=+c.h>0?+c.h:40;if(!["s","d","m","n"].includes(c.modo))c.modo="s";if(!(+c.perm>0))delete c.perm;c.ini=c.ini===0?0:1;c.aini=Number.isInteger(c.aini)&&c.aini>=0&&c.aini<=11?c.aini:0;c.nom=typeof c.nom==="string"?c.nom.slice(0,40):""};
const norm=()=>{S.cfg=objs(S.cfg);norm0();san()};
let S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}S=S||DEF();norm();
let po=0,tab="cal",ver=new Date(),rv=new Date(),brush=null;ver.setDate(1);rv.setDate(1);
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const T=id=>S.turnos.find(t=>t.id===id);

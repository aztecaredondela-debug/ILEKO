// Mini intermediario gratuito (Cloudflare Workers). Solo hace falta si el navegador bloquea la consulta directa (CORS).
// Despliégalo, copia su dirección en combustible.html (constante API, terminada en "/") y listo.
const BASE="https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes/EstacionesTerrestres/FiltroProvincia/";
export default{async fetch(req){const p=new URL(req.url).pathname.split("/").pop();
if(!["15","27","32","36"].includes(p))return new Response("No encontrado",{status:404});
const r=await fetch(BASE+p,{headers:{Accept:"application/json"},cf:{cacheTtl:600,cacheEverything:true}});
return new Response(r.body,{status:r.status,headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*","Cache-Control":"public,max-age=600"}})}}

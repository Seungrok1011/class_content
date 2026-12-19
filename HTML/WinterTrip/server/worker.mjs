const headers={'x-robots-tag':'noindex, nofollow','content-security-policy':"frame-ancestors 'none'; base-uri 'none'; object-src 'none'",'cache-control':'private, no-store','referrer-policy':'no-referrer','x-content-type-options':'nosniff'};
const json=(v,status=200)=>Response.json(v,{status,headers});
const key=i=>'itinerary/day-'+i+'.json';
export default {async fetch(req,env){
 const u=new URL(req.url);
 if(u.pathname==='/mode.json')return json({shared:true});
 if(!['/api/plan','/api/friends'].includes(u.pathname))return env.ASSETS.fetch(req);
 const token=req.headers.get('X-Trip-Key')||'';
 if(token.length!==32)return json({},403);
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),b=>b.toString(16).padStart(2,'0')).join('');
 if(hash!=='7a880b5b01f466691c8f149b5b369dc2fd13fed83f05e360dce86885b9e5df51')return json({},403);
 if(u.pathname==='/api/friends'){
  const who=req.headers.get('X-Member')||'';
  if(!/^[a-f0-9]{32}$/.test(who))return json({},400);
  const me=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(who))),b=>b.toString(16).padStart(2,'0')).join('');
  const k='itinerary/friends-v1.json';
  const view=s=>json({counts:Object.fromEntries(Object.entries(s.likes).map(([id,v])=>[id,v.length])),mine:Object.keys(s.likes).filter(id=>s.likes[id].includes(me)),posts:s.posts.map(({owner,...p})=>({...p,mine:owner===me}))});
  const read=req.method==='GET';
  if(!read&&(req.method!=='POST'||req.headers.get('content-type')!=='application/json'||(req.headers.has('sec-fetch-site')&&req.headers.get('sec-fetch-site')!=='same-origin')))return json({},403);
  const a=read?null:await req.json().catch(()=>null);
  for(let tries=0;tries<5;tries++){
   const file=await env.BUCKET.get(k),s=file?await file.json():{likes:{},posts:[]};
   if(read)return view(s);
   if(a?.type==='vote'&&/^p[0-9a-f]{8}$/.test(a.id)&&typeof a.on==='boolean'){
    const list=(s.likes[a.id]||[]).filter(m=>m!==me);
    if(a.on)list.push(me);
    if(list.length)s.likes[a.id]=list;else delete s.likes[a.id];
   }else if(a?.type==='post'&&typeof a.name==='string'&&a.name.trim()&&a.name.length<=20&&typeof a.body==='string'&&a.body.trim()&&a.body.length<=350&&Number.isInteger(a.day)&&a.day>=0&&a.day<=7&&['ko','ja'].includes(a.from)){
    if(s.posts.length>=500)return json({},413);
    s.posts.unshift({id:crypto.randomUUID(),owner:me,name:a.name.trim(),body:a.body.trim(),at:Date.now(),day:a.day,from:a.from});
   }else if(a?.type==='remove'&&s.posts.some(p=>p.id===a.id&&p.owner===me)){
    s.posts=s.posts.filter(p=>p.id!==a.id)
   }else return json({},400);
   if(await env.BUCKET.put(k,JSON.stringify(s),{onlyIf:file?{etagMatches:file.etag}:{etagDoesNotMatch:'*'}}))return view(s);
  }
  return json({},409)
 }
 if(u.pathname==='/api/plan'){
 if(req.method==='GET')return json(await Promise.all(Array.from({length:7},async(_,i)=>{let file=await env.BUCKET.get(key(i));return file?{rows:await file.json(),version:file.etag}:null})));
 if(req.method!=='POST'||(req.headers.has('sec-fetch-site')&&req.headers.get('sec-fetch-site')!=='same-origin')||req.headers.get('content-type')!=='application/json')return json({},403);
 let data=await req.json().catch(()=>null);if(!data)return json({},400);
 const {day,rows,version}=data;
 if(!Number.isInteger(day)||day<0||day>6||typeof version!=='string'||version.length>64||!Array.isArray(rows)||rows.length<1||rows.length>40||!rows.every(r=>Array.isArray(r)&&r.length===7&&r.every((s,i)=>typeof s==='string'&&s.length<=[35,140,140,350,350,10,9][i]&&!s.includes('|'))&&r[0]&&(r[1]||r[2])&&/^W?\d{1,9}$|^$/.test(r[5])&&/^\d{0,9}$/.test(r[6])))return json({},400);
 const obj=await env.BUCKET.put(key(day),JSON.stringify(rows),{onlyIf:version?{etagMatches:version}:{etagDoesNotMatch:'*'}});
 return obj?json({version:obj.etag}):json({},409)
 }
return json({},404)
}};

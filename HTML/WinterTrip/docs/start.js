(async()=>{
 const status=document.querySelector('[role=status]');
 async function unlock(value){
  const token=value.trim().split('#').pop();
  try{
   if(!/^[\w-]{32}$/.test(token))throw Error();
   status.textContent='불러오는 중… · 読み込み中…';
   const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(token),'AES-GCM',false,['decrypt']);
   const load=async name=>{
    const res=await fetch('./assets/'+name+'.bin');
    if(!res.ok)throw Error();
    const data=new Uint8Array(await res.arrayBuffer());
    return crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.subarray(12));
   };
   const page=new TextDecoder().decode(await load('trip'));
   const mode=await fetch('./mode.json',{cache:'no-cache'}).then(r=>r.json());
   try{sessionStorage.setItem(slot,token)}catch{}
   document.open();
   window.unsealTrip=load;window.tripShared=mode.shared===true;window.tripAccess=token;
   document.write(page);document.close();
  }catch{status.textContent='페이지를 열지 못했어. 받은 주소로 다시 접속해 줘. 受け取ったURLからもう一度開いてね。'}
 }
 const slot='winter43:'+location.pathname;
 let value=location.hash.slice(1);
 if(!value||['overview','plan','prep','top'].includes(value)){
  try{value=sessionStorage.getItem(slot)||''}catch{}
 }
 if(location.protocol==='file:')status.textContent='GitHub Pages 또는 localhost에서 열어 줘.';
 else if(value.length===32)await unlock(value);
 else status.textContent='비공개 여행 일정입니다. この旅程は非公開です。';
})();

(async()=>{
 const form=document.querySelector('form'),status=document.querySelector('[role=status]');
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
   document.open();
   window.unsealTrip=load;window.tripShared=mode.shared===true;window.tripAccess=token;
   document.write(page);document.close();
  }catch{status.textContent='초대 링크와 연결을 확인해 줘. 招待リンクと接続を確認してね。'}
 }
 form.onsubmit=e=>{e.preventDefault();unlock(document.querySelector('#access').value)};
 if(location.protocol==='file:')status.textContent='GitHub Pages 또는 localhost에서 열어 줘.';
 else if(location.hash.length===33)await unlock(location.hash);
})();

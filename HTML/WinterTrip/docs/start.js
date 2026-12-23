(async()=>{
 const bundledVersion=64;
 const status=document.querySelector('[role=status]');
 const slot='winter43:'+location.pathname;
 const params=new URL(location.href);
 const nonce=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
 async function getVersion(){
  const url=new URL('./version.json',location.href);
  url.searchParams.set('_',nonce());
  const res=await fetch(url,{cache:'no-store',credentials:'same-origin'});
  if(!res.ok)throw Error('version unavailable');
  const {version}=await res.json();
  if(!Number.isSafeInteger(version)||version<bundledVersion)throw Error('invalid version');
  return version;
 }
 function updateNotice(loadedVersion){
  let lastCheck=0,busy=false;
  async function check(){
   if(document.hidden||busy||Date.now()-lastCheck<2000)return;
   lastCheck=Date.now();busy=true;
   try{
    const latest=await getVersion();
    if(latest<=loadedVersion)return;
    if(document.getElementById('winter-update-notice'))return;
    const button=document.createElement('button');
    button.id='winter-update-notice';
    button.className='btn dark';
    button.type='button';
    button.style.cssText='position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:1000;max-width:94vw;min-height:44px;box-shadow:0 3px 24px #0004;white-space:normal';
    button.textContent='새 버전 v'+latest+' · 업데이트 / 更新';
    button.addEventListener('click',()=>{
     if(document.querySelector('dialog[open]')){
      alert('편집을 마친 뒤 업데이트해 줘. 編集が終わってから更新してね。');
      return;
     }
     const url=new URL(location.href);
     url.searchParams.set('_refresh',nonce());
     location.replace(url.href);
    });
    document.body.append(button);
   }catch{}finally{busy=false}
  }
  window.addEventListener('pageshow',e=>{if(e.persisted)check()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
  window.addEventListener('focus',check);
  setInterval(check,60000);
 }
 async function unlock(value){
  const token=value.trim().split('#').pop();
  try{
   if(!/^[\w-]{32}$/.test(token))throw Error();
   status.textContent='최신 일정 확인 중… · 最新の予定を確認中…';
   const version=await getVersion().catch(()=>bundledVersion);
   const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(token),'AES-GCM',false,['decrypt']);
   const load=async name=>{
    const url=new URL('./assets/'+name+'.bin',location.href);
    // Trip content is fetched afresh on every page opening. Keep the video cache.
    if(name==='trip'){
     url.searchParams.set('v',String(version));
     url.searchParams.set('_',nonce());
    }
    const res=await fetch(url,name==='trip'?{cache:'no-store',credentials:'same-origin'}:{credentials:'same-origin'});
    if(!res.ok)throw Error();
    const data=new Uint8Array(await res.arrayBuffer());
    return crypto.subtle.decrypt({name:'AES-GCM',iv:data.slice(0,12)},key,data.subarray(12));
   };
   const page=new TextDecoder().decode(await load('trip'))
    .replace(/(\.\/(?:style\.css|shared\.js))\?v=\d+/g,'$1?v='+version);
   try{sessionStorage.setItem(slot,token)}catch{}
   document.open();
   window.unsealTrip=load;window.tripShared=true;window.tripAccess=token;
   window.tripBuildVersion=version;
   document.write(page);document.close();
   updateNotice(version);
  }catch{
   status.textContent='페이지를 열지 못했어. 받은 주소로 다시 접속해 줘. 受け取ったURLからもう一度開いてね。';
   const retry=document.createElement('button');
   retry.textContent='다시 시도 / 再試行';
   retry.onclick=()=>{
    params.searchParams.set('_refresh',nonce());
    location.replace(params.href);
   };
   status.after(retry);
  }
 }
 let value=location.hash.slice(1);
 if(!value||['overview','plan','prep','top'].includes(value)){
  try{value=sessionStorage.getItem(slot)||''}catch{}
 }
 if(location.protocol==='file:')status.textContent='GitHub Pages 또는 localhost에서 열어 줘.';
 else if(value.length===32)await unlock(value);
 else status.textContent='비공개 여행 일정입니다. この旅程は非公開です。';
})();

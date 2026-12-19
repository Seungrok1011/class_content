import config from './firebase-config.js?v=46';
import {initializeApp} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,signInAnonymously} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js';
import {getFirestore,collection,doc,onSnapshot,serverTimestamp,runTransaction,addDoc,setDoc,deleteDoc,query,orderBy,limit} from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js';

export async function connect(token,handlers){
 if(!config?.projectId||!config.apiKey||!config.appId)throw {code:'missing-config'};
 handlers.phase('auth');
 const app=initializeApp(config,'winter43');

 const auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence]});
 const db=getFirestore(app);
 await auth.authStateReady();
 const uid=(auth.currentUser || (await signInAnonymously(auth)).user).uid;
 handlers.phase('firestore');
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('winter-room-v45:'+token));
 const room=Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
 const group=name=>collection(db,'trips',room,name);
 const club={counts:{},mine:[],posts:[]};
 const loaded=new Set();
 const watch=(name,ref,apply)=>onSnapshot(ref,{includeMetadataChanges:true},snap=>{
  if(snap.metadata.hasPendingWrites||snap.metadata.fromCache)return;
  apply(snap.docs);
  loaded.add(name);
  if(loaded.size===3)handlers.ready();
 },handlers.error);
 watch('days',group('days'),docs=>{
  for(const d of docs){
   try{
    const {rows,rev}=d.data(),data=JSON.parse(rows);
    if(!/^[0-6]$/.test(d.id)||!Array.isArray(data)||!data.length||data.length>40||
       data.some(r=>!Array.isArray(r)||r.length!==7||r.some(s=>typeof s!=='string'||s.includes('|'))||
       !/^W?\d{1,9}$|^$/.test(r[5])||!/^\d{0,9}$/.test(r[6])))continue;
    handlers.day(Number(d.id),data,String(rev));
   }catch{handlers.error(new Error('Bad day data'))}
  }
 });
 watch('votes',group('votes'),docs=>{
  club.mine=[];club.counts={};
  for(const d of docs){
   const {owner,place}=d.data();
   if(owner===uid)club.mine.push(place);
   club.counts[place]=(club.counts[place]||0)+1;
  }
  handlers.social({...club});
 });
 watch('posts',query(group('posts'),orderBy('at','desc'),limit(500)),docs=>{
  club.posts=docs.map(d=>{const {owner,name,body,day,from,at}=d.data();
   return {id:d.id,name,body,day,from,at:at.toMillis(),mine:owner===uid}});
  handlers.social({...club});
 });
 return {
  save(i,rows,old){
   const ref=doc(group('days'),String(i));
   return runTransaction(db,async tx=>{
    const before=await tx.get(ref),prev=before.exists()?before.data().rev:0;
    if(prev!==Number(old))throw Error('conflict');
    tx.set(ref,{rows:JSON.stringify(rows),rev:prev+1});
    return String(prev+1)
   })
  },
  async act(a){
   if(a.type==='vote'){
    const ref=doc(group('votes'),uid+'_'+a.id);
    return a.on?setDoc(ref,{owner:uid,place:a.id}):deleteDoc(ref)
   }
   if(a.type==='post')return addDoc(group('posts'),{name:a.name,body:a.body,from:a.from,day:a.day,owner:uid,at:serverTimestamp()});
   if(a.type==='remove')return deleteDoc(doc(group('posts'),a.id));
  }
 }
}

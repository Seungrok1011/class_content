import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import {createCipheriv,createDecipheriv,randomBytes} from 'node:crypto';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const key=Buffer.from((process.env.TRIP_LINK||'').trim().split('#').pop());
if(key.length!==32)throw Error('Set TRIP_LINK to the original invitation URL.');
const asset=name=>'docs/assets/'+name+'.bin';
function unpack(name){
 const data=read(asset(name)),cipher=createDecipheriv('aes-256-gcm',key,data.subarray(0,12));
 cipher.setAuthTag(data.subarray(-16));
 return Buffer.concat([cipher.update(data.subarray(12,-16)),cipher.final()]);
}
function pack(name,data){
 const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',key,iv);
 write(asset(name),Buffer.concat([iv,cipher.update(data),cipher.final(),cipher.getAuthTag()]));
}
const [,,action]=process.argv;
if(action==='unpack'){
 mkdirSync('private',{recursive:true});
 const html=unpack('trip').toString();
 const a=html.indexOf('<script>'),b=html.lastIndexOf('</script>');
 write('private/app.js',html.slice(a+8,b),{flag:'wx'});
 write('private/index.html',html.slice(0,a)+'<!-- APP_JS -->'+html.slice(b+9),{flag:'wx'});
 write('private/august.mp4',Buffer.concat([unpack('august-1'),unpack('august-2')]),{flag:'wx'});
}else if(action==='pack'){
 const html=read('private/index.html','utf8'),js=read('private/app.js','utf8');
 if(!html.includes('<!-- APP_JS -->'))throw Error('Missing APP_JS');
 const movie=read('private/august.mp4'),mid=Math.ceil(movie.length/2);
 pack('trip',html.replace('<!-- APP_JS -->',()=>'<script>'+js+'</script>'));
 pack('august-1',movie.subarray(0,mid));pack('august-2',movie.subarray(mid));
}else throw Error('Use unpack or pack');

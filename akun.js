// Login Google lewat Supabase Auth dan daftar warga. Email tidak pernah dibaca atau ditampilkan di sini.
const U='https://yqxaodeylssumlqkfhpy.supabase.co',K='sb_publishable_DNvdwVukSzWMjLNwLyPJEQ_72bgbd8z',G='253349802965-u6echap3g9omfasggr756jgfogapr30t.apps.googleusercontent.com',S='kampungakun',b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const baca=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}},tulis=(k,v)=>{try{v?localStorage.setItem(k,JSON.stringify(v)):localStorage.removeItem(k)}catch{}};
export class Akun{
 constructor(){this.ada=false;this.s=baca(S)}
 get login(){return !!this.s?.r}
 // tanda profil sudah lengkap, supaya tidak ditanya ke server tiap kali main
 get lengkap(){return !!baca(S+'p')} set lengkap(v){tulis(S+'p',v?1:null)}
 async minta(p,o={}){const r=await fetch(U+p,{...o,headers:{apikey:K,'Content-Type':'application/json',...o.headers}}),t=await r.text();let d=null;try{d=t?JSON.parse(t):null}catch{}if(!r.ok)throw Object.assign(new Error(d?.message||d?.msg||d?.error_description||'gagal'),{status:r.status,kode:[d?.error_code,d?.code,d?.error].find(k=>typeof k==='string')||''});return d}
 async cek(){try{this.ada=!!(await this.minta('/auth/v1/settings')).external?.google}catch{}return this.ada}
 // Token identitas langsung dari Google (tanpa client secret). nonce mengikat token ke perangkat ini, state menolak balasan yang bukan dari tombol ini.
 async masuk(){this.lengkap=false;const acak=()=>b64(crypto.getRandomValues(new Uint8Array(32))),n=acak(),s=acak(),h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(n)))].map(x=>x.toString(16).padStart(2,'0')).join('');tulis(S+'v',{n,s,h:location.hash});location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:G,redirect_uri:new URL('.',location.href).href,response_type:'id_token',scope:'openid email profile',nonce:h,state:s,prompt:'select_account'})}
 // dipanggil saat kembali dari Google
 async kembali(){const q=new URLSearchParams(location.hash.slice(1)),t=q.get('id_token'),e=q.get('error');if(!t&&!e)return '';const v=baca(S+'v');tulis(S+'v',null);history.replaceState(null,'',location.pathname+location.search+(v?.h||''));if(!t||!v?.n||q.get('state')!==v.s)return 'gagal';try{this.simpan(await this.minta('/auth/v1/token?grant_type=id_token',{method:'POST',body:JSON.stringify({provider:'google',id_token:t,nonce:v.n})}));return 'ok'}catch(x){console.warn('login',x.status,x.message);return 'gagal'}}
 simpan(d){this.s={a:d.access_token,r:d.refresh_token,e:Date.now()+(d.expires_in||3600)*1000};tulis(S,this.s)}
 // perpanjangan login bisa ditolak sementara (server sibuk) atau sudah dilakukan tab lain. Akun hanya dikeluarkan kalau tiketnya memang sudah tidak berlaku
 async token(){if(!this.s)throw Object.assign(new Error('harus login'),{status:401});if(this.s.e-Date.now()>60000)return this.s.a;this.sg??=this.minta('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:this.s.r})}).then(d=>this.simpan(d),e=>{const b=baca(S);if(b?.r&&b.r!==this.s?.r){this.s=b;if(b.e-Date.now()>60000)return}else if([400,401,403].includes(e.status)&&/refresh_token|session|user_banned|invalid_grant|bad_jwt/.test(e.kode||'')){this.s=null;tulis(S,null)}throw e}).finally(()=>this.sg=null);await this.sg;return this.s.a}
 async rpc(n,a={},o={}){return this.minta('/rest/v1/rpc/kampung_'+n,{...o,method:'POST',body:JSON.stringify(a),headers:{Authorization:'Bearer '+await this.token()}})}
 async keluar(){this.lengkap=false;const t=this.s?.a;this.s=null;tulis(S,null);if(t)await this.minta('/auth/v1/logout?scope=local',{method:'POST',headers:{Authorization:'Bearer '+t}}).catch(()=>{})}
}

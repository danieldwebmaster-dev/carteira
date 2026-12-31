/* Faz o app funcionar instalado no celular: dados só no aparelho, bloqueio pelo Face ID e cópia de segurança.
   Oferece ao app a mesma interface de banco que ele usa no Claude. Nenhum dado é enviado: a internet só serve para baixar o app e as taxas públicas. */
{
const LIDAS=/^(config\/(geral|taxas)|(gastos|entradas|credores|invest|conferir)\/[A-Za-z0-9_-]{1,80})$/;
const NUM=['vale','pag','dVale','dPag','limite','aviso','perto','tema','lay','plano','base'];
const clone=x=>JSON.parse(JSON.stringify(x));
let docs={},trava='',saiu=0,subs=[];

/* Banco: IndexedDB com uma cópia em memória */
let idb;
const abre=()=>new Promise((ok,er)=>{const r=indexedDB.open('carteira-dftv',1);r.onupgradeneeded=()=>{r.result.createObjectStore('docs');r.result.createObjectStore('meta')};r.onsuccess=()=>ok(r.result);r.onerror=()=>er(r.error)});
const grava=(loja,f)=>new Promise((ok,er)=>{const t=idb.transaction(loja,'readwrite');f(t.objectStore(loja));t.oncomplete=ok;t.onerror=t.onabort=()=>er(t.error||{code:'unavailable'})});
const le=loja=>new Promise((ok,er)=>{const o={},r=idb.transaction(loja).objectStore(loja).openCursor();r.onsuccess=()=>{const c=r.result;if(c){o[c.key]=c.value;c.continue()}else ok(o)};r.onerror=()=>er(r.error)});
const avisa=()=>subs.forEach(f=>f());
const snap=p=>({id:p.split('/').pop(),exists:Object.hasOwn(docs,p),data:()=>clone(docs[p]),metadata:{fromCache:false}});
const ouvir=f=>{subs.push(f);queueMicrotask(f);return()=>{subs=subs.filter(x=>x!==f)}};
const poe=async(p,d)=>{const v=clone(d);await grava('docs',s=>s.put(v,p));docs[p]=v;avisa()};
const db={
  /* Grava tudo ou nada. */
  lote:async l=>{const v=l.map(([p,d])=>[p,d&&clone(d)]);await grava('docs',s=>{for(const[p,d]of v)d?s.put(d,p):s.delete(p)});for(const[p,d]of v)if(d)docs[p]=d;else delete docs[p];avisa()},
  doc:p=>({set:d=>poe(p,d),update:async d=>{if(!Object.hasOwn(docs,p))throw{code:'not_found'};await poe(p,{...docs[p],...d})},delete:async()=>{await grava('docs',s=>s.delete(p));delete docs[p];avisa()},onSnapshot:f=>ouvir(()=>f(snap(p)))}),
  collection:c=>({onSnapshot:f=>ouvir(()=>f({docs:Object.keys(docs).filter(k=>k.startsWith(c+'/')).map(snap),metadata:{fromCache:false}}))})
};
const troca=async novo=>{await grava('docs',s=>{s.clear();for(const k in novo)s.put(novo[k],k)});docs=novo;avisa()};

/* Tela por cima de tudo: instalar, desbloquear, começar */
const capa=document.createElement('dialog');capa.id='capa';document.body.append(capa);
let aberta=false,acoes={};
const mostra=(html,a)=>{acoes=a||{};aberta=true;capa.innerHTML=`<div class="capa">${html}</div>`;if(capa.open)capa.close();capa.showModal()};
const fecha=()=>{aberta=false;if(capa.open)capa.close();capa.innerHTML=''};
capa.addEventListener('cancel',e=>e.preventDefault());capa.addEventListener('close',()=>{if(aberta&&!capa.open)capa.showModal()});
capa.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)acoes[b.dataset.a]?.(b)});
const logo=()=>document.querySelector('.cab .marca').outerHTML;
const erro=t=>{const e=capa.querySelector('.erro');if(e)e.textContent=t};
const bt=(a,t,p)=>`<button type="button" ${p?'class="p"':''} data-a="${a}">${t}</button>`;

/* Bloqueio: usa o Face ID ou a senha do próprio aparelho */
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),de64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),sorte=n=>crypto.getRandomValues(new Uint8Array(n));
const podeTravar=async()=>{try{return!!window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()}catch{return false}};
async function confere(){
  const c=await navigator.credentials.get({publicKey:{challenge:sorte(32),allowCredentials:[{type:'public-key',id:de64(trava),transports:['internal']}],userVerification:'required',timeout:60000}});
  if(!c||!(new Uint8Array(c.response.authenticatorData)[32]&4))throw 0;
}
async function travar(){
  if(!await podeTravar()){aviso('Este aparelho não ofereceu o desbloqueio. Confira se o Face ID ou a senha está ligado nos Ajustes.');return false}
  try{const c=await navigator.credentials.create({publicKey:{challenge:sorte(32),rp:{name:'Carteira DFTV'},user:{id:sorte(16),name:'Carteira DFTV',displayName:'Carteira DFTV'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000}});
    const id=b64(c.rawId);await grava('meta',s=>s.put(id,'trava'));trava=id;return true}
  catch{aviso('O bloqueio não foi ligado. Tente de novo quando quiser.');return false}
}
async function destravar(){try{await confere();await grava('meta',s=>s.delete('trava'));trava='';return true}catch{aviso('Não foi possível confirmar. O bloqueio continua ligado.');return false}}
const aviso=t=>{if(aberta)return erro(t);const e=document.getElementById('toast');e.querySelector('span').textContent=t;e.querySelector('button').hidden=true;e.hidden=false;setTimeout(()=>{e.hidden=true},6000)};
let esperando=null;
function bloqueia(auto){
  if(esperando)return esperando;
  return esperando=new Promise(ok=>{
    let ocupado=false;
    const tenta=async()=>{if(ocupado)return;ocupado=true;erro('');try{await confere();esperando=null;fecha();ok()}catch{erro('Ainda bloqueado. Toque em Desbloquear.')}ocupado=false};
    const tela=()=>mostra(`${logo()}<h2>Carteira DFTV</h2><p>Suas contas estão protegidas.</p>${bt('abre','Desbloquear',1)}<p class="erro" role="alert"></p>${bt('ajuda','Não consigo entrar')}`,{abre:tenta,ajuda:()=>mostra(`${logo()}<h2>Não consegue entrar?</h2><p>Se a chave do app foi apagada do celular, o único caminho é limpar o app e trazer sua cópia de segurança.</p><p><b>Sem uma cópia, os dados não voltam.</b></p>${bt('volta','Tentar de novo',1)}${bt('limpa','Limpar o app')}<p class="erro" role="alert"></p>`,{volta:tela,limpa:b=>{if(b.dataset.ok){grava('docs',s=>s.clear()).then(()=>grava('meta',s=>s.clear())).then(()=>location.reload());return}b.dataset.ok=1;b.textContent='Tocar de novo apaga tudo';}})});
    tela();if(auto)tenta();
  });
}
document.addEventListener('visibilitychange',()=>{
  if(!trava||esperando)return;
  if(document.hidden){saiu=Date.now();if(!aberta){mostra(logo());capa.dataset.veu=1}return}
  const veu=capa.dataset.veu;delete capa.dataset.veu;
  if(Date.now()-saiu>60000){if(veu||!aberta)bloqueia(true)}else if(veu)fecha();
});

/* Cópia de segurança */
function ler(t){
  let j;try{j=JSON.parse(t)}catch{throw'Isto não é uma cópia do app.'}
  if(j?.app!=='carteira-dftv'||j.v!==1||!j.docs||typeof j.docs!=='object')throw'Isto não é uma cópia do app.';
  const r={};
  for(const[k,v]of Object.entries(j.docs)){
    if(!LIDAS.test(k)||!v||typeof v!=='object'||Array.isArray(v))throw'A cópia está incompleta ou foi alterada.';
    r[k]=v;
  }
  const c=r['config/geral'];if(!c)throw'A cópia está incompleta ou foi alterada.';
  for(const n of NUM)if(n in c&&!Number.isFinite(c[n]))delete c[n];
  if(!Array.isArray(c.cats)||!c.cats.length)delete c.cats;
  return r;
}
const conta=(d,c,f=()=>1)=>Object.keys(d).filter(k=>k.startsWith(c+'/')&&f(d[k])).length;
const pl=(n,a,b)=>n+' '+(n===1?a:b);
/* Mostra o que veio na cópia e só troca depois da confirmação. */
const confirma=(t,volta,fim)=>{
  let d;try{d=ler(t)}catch(e){return erro(typeof e==='string'?e:'Não consegui ler a cópia.')}
  const tem=Object.keys(docs).some(k=>k!=='config/taxas');
  mostra(`${logo()}<h2>Trazer estes dados?</h2><p>${pl(conta(d,'gastos'),'conta lançada','contas lançadas')}, ${pl(conta(d,'conferir',x=>!x.feito),'conta para preencher','contas para preencher')} e ${pl(conta(d,'credores'),'contato','contatos')}.</p>${tem?'<p><b>O que está neste app será substituído.</b></p>':''}${bt('sim','Trazer agora',1)}${bt('nao','Voltar')}<p class="erro" role="alert"></p>`,
    {nao:volta,sim:()=>troca(d).then(()=>{navigator.clipboard?.writeText?.('').catch(()=>{});fim()}).catch(()=>erro('Não consegui guardar os dados. Tente de novo.'))});
};
const colar=async(volta,fim)=>{
  let t='';try{t=await navigator.clipboard.readText()}catch{}
  if(t.includes('carteira-dftv'))return confirma(t,volta,fim);
  mostra(`${logo()}<h2>Cole seus dados aqui</h2><p>No app antigo, abra Mais opções, <b>Levar meus dados</b> e toque em <b>Copiar meus dados</b>. Depois volte e cole abaixo.</p><textarea id="colado" rows="4" aria-label="Dados copiados"></textarea>${bt('ok','Continuar',1)}${bt('nao','Voltar')}<p class="erro" role="alert"></p>`,{nao:volta,ok:()=>confirma(document.getElementById('colado').value,volta,fim)});
};
const arquivo=(volta,fim)=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{const f=i.files[0];if(!f)return;if(f.size>2e7)return aviso('Este arquivo é grande demais para ser uma cópia do app.');const t=await f.text();if(!aberta)mostra(`${logo()}<p class="erro" role="alert"></p>${bt('nao','Voltar',1)}`,{nao:volta});confirma(t,volta,fim)};i.click()};
const trazer=como=>(como==='colar'?colar:arquivo)(fecha,()=>{fecha();aviso('Pronto. Seus dados estão neste app.')});

/* Primeira abertura */
const comeco=()=>new Promise(ok=>{
  const fim=async()=>{if(trava||!await podeTravar())return ok();mostra(`${logo()}<h2>Proteger com ${/iPhone/.test(navigator.userAgent)?'Face ID':'o bloqueio do celular'}?</h2><p>O app pede seu rosto, sua digital ou a senha do aparelho ao abrir.</p>${bt('sim','Ligar agora',1)}${bt('nao','Agora não')}<p class="erro" role="alert"></p>`,{sim:async()=>{if(await travar())ok()},nao:ok})};
  const tela=()=>mostra(`${logo()}<h2>Bem-vindo à Carteira DFTV</h2><p>Você já tem contas no app antigo ou em uma cópia?</p>${bt('colar','Colar meus dados',1)}${bt('arq','Escolher arquivo')}${bt('zero','Começar do zero')}<p class="erro" role="alert"></p>`,{colar:()=>colar(tela,fim),arq:()=>arquivo(tela,fim),zero:fim});
  tela();
});

/* No navegador do celular, primeiro ensina a instalar: fora da Tela de Início o iPhone apaga os dados depois de um tempo. */
const ua=navigator.userAgent,iphone=/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1),android=/Android/i.test(ua);
const instalado=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
let convite=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();convite=e});
const instalar=()=>new Promise(ok=>{
  const comp='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg>';
  if(iphone)mostra(`${logo()}<h2>Instale no seu iPhone</h2><ol class="pas"><li>Toque em Compartilhar ${comp}. No Safari ele pode estar dentro dos três pontos.</li><li>Toque em <b>Adicionar à Tela de Início</b>.</li><li>Toque em <b>Adicionar</b>.</li></ol><p>Depois abra a carteira que apareceu na tela do iPhone.</p>${bt('link','Copiar endereço para abrir no Safari')}<p class="erro" role="status"></p>`,{link:()=>navigator.clipboard.writeText(location.href).then(()=>erro('Endereço copiado. Cole no Safari.')).catch(()=>erro(location.href))});
  else mostra(`${logo()}<h2>Instale no seu celular</h2><p>Toque em Instalar. Se nada aparecer, abra os três pontos do Chrome e toque em <b>Adicionar à tela inicial</b>.</p>${bt('inst','Instalar',1)}${bt('usar','Usar no navegador')}<p class="erro" role="status"></p>`,{inst:()=>convite?convite.prompt():erro('Use os três pontos do Chrome.'),usar:ok});
});

async function liga(){
  if(iphone&&!instalado)await instalar();
  idb=await abre();docs=await le('docs');
  if(android&&!instalado&&!Object.keys(docs).length)await instalar();trava=(await le('meta')).trava||'';
  navigator.storage?.persist?.().catch(()=>{});
  if(trava)await bloqueia(true);else if(!Object.keys(docs).length)await comeco();
  fecha();return db;
}
const downloads={save:async({filename,data})=>{
  const tipo=filename.endsWith('.ics')?'text/calendar':filename.endsWith('.json')?'application/json':'',f=new File([data],filename,{type:tipo});
  if((iphone||android)&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return{status:'saved'}}catch(e){if(e.name==='AbortError')throw{code:'declined'};if(iphone)throw e}}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return{status:'saved'};
}};
const temNumero='setAppBadge'in navigator&&'Notification'in window&&instalado;
let ligado;
window.claude={
  use:n=>n==='db'?(ligado??=liga()):Promise.resolve(downloads),
  local:{taxas:()=>fetch('https://raw.githubusercontent.com/danieldwebmaster-dev/carteira/main/taxas.json',{cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000)}).then(r=>{if(!r.ok)throw 0;return r.json()}),
    /* Lê o texto do PDF aqui mesmo. O leitor vem junto com o app e só é carregado quando precisa. */
    pdf:async b=>{const L=await import('./pdf.min.mjs');L.GlobalWorkerOptions.workerSrc='pdf.worker.min.mjs';const d=await L.getDocument({data:new Uint8Array(b),isEvalSupported:false,disableFontFace:true}).promise,r=[];try{for(let i=1;i<=Math.min(d.numPages,60);i++){const t=await(await d.getPage(i)).getTextContent();r.push(t.items.map(x=>({s:x.str,x:x.transform[4],y:x.transform[5],w:x.width})))}}finally{d.destroy()}return r},
    travado:()=>!!trava,travar,destravar,trazer,
    numero:temNumero?()=>Notification.permission:null,pedirNumero:()=>Notification.requestPermission(),
    conta:temNumero?n=>{if(Notification.permission==='granted')(n?navigator.setAppBadge(n):navigator.clearAppBadge()).catch(()=>{})}:null}
};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}

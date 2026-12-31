{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IC={moradia:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',mercado:'<path d="M3 4h2l2.5 11h10L20 7H6"/><circle cx="9" cy="19" r="1.4"/><circle cx="16" cy="19" r="1.4"/>',casa:'<path d="M9 18h6M10 21h4M8.500 14.500a6 6 0 1 1 7 0L15 16H9z"/>',transporte:'<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M6 16v2M18 16v2"/>',saude:'<path d="M12 20S4 15 4 9.500A4 4 0 0 1 12 8a4 4 0 0 1 8 1.500C20 15 12 20 12 20z"/>',lazer:'<circle cx="12" cy="12" r="8"/><path d="M8.500 14a4 4 0 0 0 7 0M9 9.500v.1M15 9.500v.1"/>',dividas:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h3"/>',outros:'<path d="M6 12h.1M12 12h.1M18 12h.1"/>',entrada:'<path d="M12 4v13M7 12l5 5 5-5M5 21h14"/>',inicio:'<path d="M4 11l8-7 8 7v9H4z"/>',gastos:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',orc:'<path d="M4 18a8 8 0 1 1 16 0M12 18l4-6"/>',cartoes:'<path d="M3 6h18v12H3zM3 10h18M7 15h3"/>',alerta:'<path d="M12 4l9 16H3zM12 10v4M12 17v.1"/>',investir:'<path d="M4 19V9M10 19V5M16 19v-7M21 19H3"/>',plano:'<path d="M4 17l5-5 4 3 7-9M15 6h5v5"/>',juros:'<path d="M6 18L18 6M8 7.500v.1M16 16.500v.1"/><circle cx="8" cy="7.500" r="2.500"/><circle cx="16" cy="16.500" r="2.500"/>',cor:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 8l6-3M12 13l9-2M12 18l7-3"/>',hist:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',olho:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',fechado:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM4 20L20 4"/>',sino:'<path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 1.500h-15zM10 21h4"/>',seg:'<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 15v2"/>',lista:'<path d="M4 5h16v14H4zM4 10h16M4 14.500h16M10 10v9"/>',ajuda:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .9-1 1.700M12 17v.1"/>',mais:'<path d="M12 5v14M5 12h14"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const ico=(id,nome)=>`<span class="ic" aria-hidden="true">${Object.hasOwn(IC,id)?svg(id):esc((nome||'?')[0].toUpperCase())}</span>`;
$('nav').innerHTML=[['inicio','Início'],['cartoes','Cartões'],0,['dividas','Contas'],['analise','Análise']].map(x=>x?`<button data-aba="${x[0]}">${svg({dividas:'gastos',analise:'plano'}[x[0]]||x[0])}${x[1]}</button>`:`<button id="lancar" aria-label="Novo lançamento"><span>${svg('mais')}</span></button>`).join('');
$('b-lay').innerHTML=svg('cor')+'Cores';$('b-dic').innerHTML=svg('ajuda')+'Dicas';
/* Todo dinheiro é guardado em centavos inteiros, para não haver erro de arredondamento. */
let oculto=true; /* valores escondidos até tocar no olho */
const fmt=c=>oculto?'R$\u00a0••••':(c<0?'−':'')+'R$\u00a0'+(Math.abs(c)/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const veja=f=>{const o=oculto;oculto=false;try{return f()}finally{oculto=o}};
const cent=s=>Number(String(s).replace(/\D/g,'').slice(0,11));
const masc=c=>c?(c/100).toLocaleString('pt-BR',{minimumFractionDigits:2}):'';
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const hoje=()=>iso(new Date());
const diasNo=ym=>{const[a,m]=ym.split('-').map(Number);return new Date(a,m,0).getDate()};
const maisMes=(ym,n)=>{const[a,m]=ym.split('-').map(Number);return iso(new Date(a,m-1+n,1)).slice(0,7)};
const noDia=(ym,d)=>ym+'-'+String(Math.min(d,diasNo(ym))).padStart(2,'0');
const nomeMes=ym=>{const[a,m]=ym.split('-').map(Number);const s=new Date(a,m-1,1).toLocaleDateString('pt-BR',{month:'long'});return s[0].toUpperCase()+s.slice(1)+' de '+a};
const nomeDia=d=>{const[a,m,x]=d.split('-').map(Number);return new Date(a,m-1,x).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
const curto=d=>d.slice(8)+'/'+d.slice(5,7)+'/'+d.slice(0,4); /* sempre dia, mês e ano */
const novoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const PADRAO={vale:0,pag:0,dVale:15,dPag:30,limite:0,aviso:80,perto:3,tema:1,lay:1,dicas:{},plano:0,base:0,inicio:'',cats:[['moradia','Moradia'],['mercado','Mercado'],['casa','Contas da casa'],['transporte','Transporte'],['saude','Saúde'],['lazer','Lazer'],['dividas','Dívidas'],['outros','Outros']].map(([id,nome])=>({id,nome,lim:0}))};

const LOCAL=window.claude?.local||null; /* app instalado no celular, com os dados só no aparelho */
let db=null,cfg=PADRAO,gastos=[],entradas=[],conferir=[],credores=[],invest=[],taxas=null,ok={},erroDb='',lento=false;
let aba='inicio',mes=hoje().slice(0,7),ed=null,rasc=null,sujo=false,salvando=false;
const pronto=()=>ok.c&&ok.g&&ok.e&&ok.f&&ok.k&&ok.i;
const soma=(l,f)=>l.reduce((t,x)=>t+(f?f(x):x.valor),0);
const rendaEm=(k,ym)=>cfg.exc?.[k+'-'+ym]??cfg[k]; /* um mês pode ter valor diferente */
const limTotal=(ym=hoje().slice(0,7))=>cfg.limite||rendaEm('vale',ym)+rendaEm('pag',ym);
const nivel=(g,l)=>!l?0:g>l?2:g*100>=l*cfg.aviso?1:0;
const doMes=(l,ym)=>l.filter(x=>x.data.startsWith(ym));
/* Mês em que a conta pesa: o do vencimento; se atrasou, o mês em que foi paga ou o mês atual. */
const ref=g=>{const v=g.data.slice(0,7),m=(g.pagoEm||hoje()).slice(0,7);return m>v?m:v};
const doMesG=(l,ym)=>l.filter(g=>ref(g)===ym);
const dias=(a,b)=>{const u=d=>{const[y,m,x]=d.split('-').map(Number);return Date.UTC(y,m-1,x)};return Math.round((u(b)-u(a))/864e5)};
const sit=g=>{if(g.pagoEm)return['pago','Pago'];const n=dias(hoje(),g.data);return n<0?['atraso','Em atraso']:n<=(cfg.perto??3)?['vencer','Pendente']:['pagar','Pendente']};
const cred=id=>credores.find(c=>c.id===id);
const pagoDesde=(c,ts)=>soma(gastos.filter(g=>g.cred===c.id&&g.pagoEm&&(g.pagoTs||0)>(ts||0)));
const deve=c=>Math.max(0,(c.total||0)-pagoDesde(c,c.totalTs)),usado=c=>Math.max(0,(c.usado||0)-pagoDesde(c,c.usadoTs));
const nomeCat=id=>cfg.cats.find(c=>c.id===id)?.nome||'Sem categoria';
const movs=(ini,ate=hoje())=>soma(entradas.filter(e=>e.data>=ini&&e.data<=ate))-soma(gastos.filter(g=>g.pagoEm&&g.pagoEm>=ini&&g.pagoEm<=ate));
const caixa=()=>cfg.inicio?cfg.base+movs(cfg.inicio):0,caixaCom=l=>caixa()+soma(gastos.filter(contaCx))-soma(l.filter(contaCx)),contaCx=g=>g.pagoEm&&g.pagoEm>=cfg.inicio&&g.pagoEm<=hoje();
const situ=(l,ym)=>{const m=doMesG(l,ym),r=[{id:'',nome:'Total do mês',g:soma(m),l:limTotal(ym)}];
  for(const c of cfg.cats)r.push({id:c.id,nome:c.nome,g:soma(m.filter(x=>x.cat===c.id)),l:c.lim});
  return r.map(x=>({...x,n:nivel(x.g,x.l)}))};
const frase=x=>!x.id&&!cfg.limite?x.n===2?`As contas do mês somam ${fmt(x.g-x.l)} a mais do que você recebe.`:`As contas do mês somam ${fmt(x.g)}, e você recebe ${fmt(x.l)}.`:x.n===2?`${x.nome}: você passou ${fmt(x.g-x.l)} do limite de ${fmt(x.l)}.`:`${x.nome}: ${x.g===x.l?'o limite acabou':'faltam só '+fmt(x.l-x.g)+' para chegar ao limite'} de ${fmt(x.l)}.`;

/* Entradas previstas (dias 15 e 30) que já venceram e ainda não foram confirmadas */
function pendentes(){
  if(!cfg.inicio)return[];
  const h=hoje(),r=[];
  for(let ym=cfg.inicio.slice(0,7);ym<=h.slice(0,7);ym=maisMes(ym,1))
    for(const[k,nome,dia]of[['vale','Vale',cfg.dVale||15],['pag','Pagamento',cfg.dPag||30]]){
      const d=noDia(ym,dia),id=k+'-'+ym;
      if(cfg[k]&&d>=cfg.inicio&&d<=h&&!entradas.some(e=>e.id===id))r.push({id,nome,data:d,valor:rendaEm(k,ym)});
    }
  return r.slice(-4);
}

const VS=['inicio','gastos','conferir','orc','ajuda','cartoes','dividas','investir','ficha','rel','plano','juros','cor','avisos','seg','fichas','copia','analise','parcelas'];
/* Dízimo: uma conta para cada vale e pagamento, com o valor fixo que a pessoa definiu. */
let sincando=false;
async function sincDiz(){
  if(sincando||salvando||!pronto())return;const z=cfg.diz,h=hoje(),ops=[],tem=gastos.filter(g=>g.id.startsWith('diz-')&&!g.pagoEm);const on=z&&(z.vale||z.pag);if(!on&&!tem.length)return;const fica=new Set();
  if(on)for(let i=0,ym=h.slice(0,7);i<6;i++,ym=maisMes(ym,1))for(const[k,dia]of[['vale',cfg.dVale||15],['pag',cfg.dPag||30]]){const data=noDia(ym,dia),id=`diz-${k}-${ym}`,g=gastos.find(g=>g.id===id);if(data<z.de||g?.pagoEm)continue;
    const v=z[k+'-'+ym]??z[k];if(!v)continue;fica.add(id);if(!g||g.valor!==v||g.data!==data)ops.push(['gastos/'+id,{valor:v,data,desc:'Dízimo',cat:g?.cat||(cfg.cats.find(c=>c.id==='outros')||cfg.cats[0]).id,emp:false,pagoEm:null,em:g?.em||Date.now()}])}
  for(const g of tem)if(!fica.has(g.id)&&(!on||g.data>=h))ops.push(['gastos/'+g.id,null]);
  if(!ops.length)return;sincando=true;try{await lote(ops)}catch(e){console.warn(e)}sincando=false;
}
function render(){
  $('mesn').textContent=nomeMes(mes);
  document.documentElement.dataset.tema=cfg.tema||1;document.documentElement.dataset.lay=cfg.lay||1;
  document.documentElement.toggleAttribute('data-oc',oculto);$('olho').innerHTML=svg(oculto?'fechado':'olho');$('olho').setAttribute('aria-label',oculto?'Mostrar valores':'Esconder valores');
  const dc=pronto()&&!cfg.dicas?.[aba]&&DICAS[aba]||'';if($('dica').dataset.t!==dc){$('dica').dataset.t=dc;$('dica').innerHTML=dc?`<div class="dica"><p><b>Dica:</b> ${dc}</p><button data-dica="${aba}">Entendi</button></div>`:''}
  if(aba==='ajuda')vOnde();
  for(const v of VS)$('v-'+v).hidden=v!==aba;
  document.querySelectorAll('[data-aba]').forEach(b=>b.dataset.aba===(['gastos','fichas','ficha','conferir','parcelas'].includes(aba)?'dividas':aba==='plano'?'analise':aba)?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  $('topo').hidden=!['inicio','gastos'].includes(aba);$('resumo').hidden=pronto()?aba!=='inicio':aba==='ajuda';
  if(!pronto()){
    $('resumo').innerHTML=`<div class="card"><p>${erroDb?esc(erroDb):lento?'Está demorando para abrir seus dados. Verifique a internet; eu continuo tentando.':'Abrindo suas contas…'}</p></div>`;
    for(const v of VS)if(v==='gastos')$('lista').innerHTML='';else if(v!=='ajuda')$('v-'+v).innerHTML='';return;
  }
  const h=hoje();LOCAL?.conta?.(gastos.filter(g=>['atraso','vencer'].includes(sit(g)[0])).length);
  if(aba==='inicio')vInicio(situ(gastos,mes),h);
  if(aba==='gastos'){$('seg-g').innerHTML=segC();vLista(h)}
  if(aba==='conferir'&&!salvando&&!$('v-conferir').contains(document.activeElement?.closest?.('input,select')))vConferir();
  if(aba==='orc'&&!sujo)vOrc();
  const dig=document.activeElement?.closest?.('main input');
  if(VN[aba]&&!(dig&&$('v-'+aba).contains(dig)))VN[aba](h);
  sincDiz();
}
let abertos={},sf=''; /* sf: filtro de situação no layout 9 */
const det=(k,t,v,corpo,ini)=>`<details class="card det" data-k="${k}" ${abertos[k]??ini?'open':''}><summary><span>${t}</span>${v?`<b class="n">${v}</b>`:''}</summary>${corpo}</details>`;
/* Verde com dinheiro em caixa, vermelho sem. Cinza enquanto o saldo não foi informado. */
const temCaixa=()=>!!cfg.inicio&&(cfg.base!==0||entradas.length>0||gastos.some(g=>g.pagoEm&&g.pagoEm>=cfg.inicio));
const corCx=v=>temCaixa()?v>0?'pos':'neg':'';
const somaDias=(d,n)=>{const[a,m,x]=d.split('-').map(Number);return iso(new Date(a,m-1,x+n))};
/* Situação com um toque: Pendente ou Em atraso vira Pago, e Pago volta. */
const chip=g=>{const[k,n]=sit(g);return `<button class="st ${k}" data-st="${esc(g.id)}" aria-label="${esc(g.desc||nomeCat(g.cat))}: ${n}. ${g.pagoEm?'Toque para desfazer':'Toque para marcar como paga'}"><i aria-hidden="true">${g.pagoEm?'✓':''}</i>${n}</button>`};
const conta=(g,h,i)=>{const[k]=sit(g);return `<div class="li ${i?'':'f'}">${ico(g.cat,nomeCat(g.cat)).replace('"ic"','"ic '+k+'"')}<button class="l" ${g.pagoEm?`data-ed="${esc(g.id)}" data-tp="gasto"`:`data-pagar="${esc(g.id)}"`}><b>${esc(g.desc||nomeCat(g.cat))}</b><span class="n">${fmt(g.valor)}</span>${g.pagoEm?`<span class="m">${quandoPg(g)}</span>`:quando(g.data,h)}${g.de>1?` <span class="m">· parcela ${g.n} de ${g.de}${g.est?', valor estimado':''}</span>`:''}${g.emp?' <span class="m">· empresa</span>':''}</button>${chip(g)}</div>`};
/* Paga antes do primeiro saldo informado: mostra só o vencimento, porque o dia exato não é conhecido. */
const quandoPg=g=>g.pagoEm===g.data&&cfg.inicio&&g.pagoEm<cfg.inicio?`Venceu em ${curto(g.data)}, já paga`:`Paga em ${curto(g.pagoEm)}`;
const pagasRec=h=>gastos.filter(g=>g.pagoEm&&g.pagoEm>=somaDias(h,-45)).sort((a,b)=>b.pagoEm.localeCompare(a.pagoEm)||b.data.localeCompare(a.data));
async function trocaSit(id){
  const g=gastos.find(x=>x.id===id);if(!g||salvando)return;
  if(g.pagoEm){const{hist,...c}=corpo(g),v=cfg.inicio&&g.pagoEm>=cfg.inicio,n=sit({...g,pagoEm:null})[1];return db.doc('gastos/'+id).set({...c,pagoEm:null,pagoTs:0}).then(()=>toast(`Voltou para ${n}.${v?' O valor voltou para o caixa.':''}`,async()=>{await db.doc('gastos/'+id).set(corpo(g));toast('Desfeito.')})).catch(x=>toast(msgErro(x)))}
  if(g.est||(cfg.inicio&&g.data<cfg.inicio))return abrirPagar(id);
  pagaJa(g,g.valor,hoje());
}
const pagaJa=(g,v,dt)=>db.doc('gastos/'+g.id).set({...corpo(g),valor:v,...(g.est?{est:false}:{}),pagoEm:dt,pagoTs:Date.now()}).then(()=>toast(cfg.inicio&&dt<cfg.inicio?'Paga. O caixa não muda.':veja(()=>`Paga. Saíram ${fmt(v)} do caixa.`),async()=>{await db.doc('gastos/'+g.id).set(corpo(g));toast('Desfeito.')})).catch(x=>toast(msgErro(x)));
const quando=(d,h)=>{const n=Math.round((Date.UTC(...d.split('-').map((v,i)=>i===1?v-1:+v))-Date.UTC(...h.split('-').map((v,i)=>i===1?v-1:+v)))/864e5);
  return n<0?`<span class="venc">Venceu ${curto(d)}, há ${n===-1?'1 dia':-n+' dias'}</span>`:`<span class="m">${n===0?'Vence hoje':n===1?'Vence amanhã':'Vence em '+curto(d)}</span>`};
/* Livre é só o que está na conta hoje, depois das contas que vencem até o próximo dinheiro. Salário que não caiu nunca entra. */
function dinheiro(){
  const cx=caixa(),j=janelas()[0],p=rendas(1)[0],h=hoje();let livre=cx>0?Math.min(cx,j.dd+(j.nao.length?0:j.d)):0;
  if(cfg.limite){const t=situ(gastos,h.slice(0,7))[0];livre=Math.min(livre,Math.max(0,t.l-t.g))}
  const n=Math.max(1,dias(h,j.fim));return{cx,livre,p,n,fim:j.fim,
    txt:!temCaixa()?'Diga quanto tem na conta para ver o que está livre.':cx<=0?'Você não tem dinheiro livre agora.':!livre?'O que está na conta já está comprometido com as contas.':`Até ${curto(j.fim)}, dá cerca de ${fmt(Math.floor(livre/n))} por dia.`,
    prox:p?`Próximo dinheiro: ${p.nm} de ${fmt(p.valor)}, só em ${curto(p.data)}.`:''};
}
/* Uma só contagem para o Início e os 6 layouts. Mês atual: todo atraso, o que vence em 45 dias e o que foi pago há até 45. Outro mês: só as contas dele. */
function contagem(h){
  const at=mes===h.slice(0,7),l=at?gastos.filter(g=>!g.pagoEm&&g.data<=somaDias(h,45)):doMesG(gastos,mes),v=(a,b)=>a.data.localeCompare(b.data),ab=l.filter(g=>!g.pagoEm).sort(v);
  return{at,atraso:ab.filter(g=>g.data<h),pagar:ab.filter(g=>g.data>=h),pago:at?pagasRec(h):l.filter(g=>g.pagoEm).sort(v),depois:at?gastos.filter(g=>!g.pagoEm&&g.data>somaDias(h,45)).sort(v)[0]:null};
}
function vInicio(s,h){
  const t=s[0],cx=caixa(),ab=gastos.filter(g=>!g.pagoEm).sort((a,b)=>a.data.localeCompare(b.data)),fim=noDia(h.slice(0,7),31),ap=ab.filter(g=>g.data<=fim),atual=mes===h.slice(0,7);
  const pagos=soma(doMesG(gastos,mes).filter(g=>g.pagoEm)),falta=t.g-pagos;
  const fl=faltam(),nc=temCaixa()?fmt(cx):'Informar',D=dinheiro(),tm=soma(doMesG(gastos,mes)),pp=tm?pagos*100/tm:0,mn=nomeMes(mes).split(' ')[0].toLowerCase();
  $('resumo').innerHTML=(cfg.lay||1)>1&&cfg.lay!==9?resumoLay(cfg.lay,{cx,ab,h,nc,D,pagos,tm,pp,mn}):`<div class="card heroi"><div class="g2"><button class="l" data-ir="orc"><span class="m">Em caixa hoje</span><b class="n ${corCx(cx)}">${nc}</b></button><button class="l" data-ir="analise" data-an="plano"><span class="m">Livre para gastar</span><b class="n">${temCaixa()?fmt(D.livre):'—'}</b></button></div><p style="margin-top:12px"><b>${D.txt}</b></p>${D.prox?`<p class="m">${D.prox}</p>`:''}${tm&&cfg.lay!==9?`<div class="b" aria-hidden="true"><i style="width:${pp}%"></i></div><p class="m">Contas de ${mn}: pagou ${fmt(pagos)} de ${fmt(tm)}.</p>`:''}</div>`;
  /* Tudo que pede uma ação fica em uma lista só. */
  const lin=(ic,b,m,at,c='')=>`<button class="l li ${c}" style="width:100%" ${at}>${ico(ic)}<span style="flex:1"><b>${b}</b><span class="m">${m}</span></span><span aria-hidden="true">›</span></button>`,f=[];
  for(const p of pendentes())f.push(`<div class="li" style="display:block"><b>O ${p.nome.toLowerCase()} de ${fmt(p.valor)} já caiu?</b><p class="m">Previsto para ${curto(p.data)}.</p><div class="bts"><button class="p" data-rec="${p.id}">Sim, caiu</button><button data-dif="${p.id}">Outro valor</button><button data-ign="${p.id}">Já contei</button></div></div>`);
  if(atual&&!limTotal())f.push(lin('orc','Diga quanto você recebe','Vale e pagamento do mês','data-ir="orc"'));
  if(atual&&!temCaixa())f.push(lin('entrada','Diga quanto tem na conta hoje','Copie o saldo do banco','data-ir="orc"'));
  if(atual&&semData().length)f.unshift(lin('alerta','Confira as datas de vencimento',semData().length===1?'1 conta foi lançada só com o dia':semData().length+' contas foram lançadas só com o dia','data-ir="conferir"','n1'));
  if(atual&&fl.length)f.push(lin('lista',`Contas para completar: ${fl.length===1?'falta 1':'faltam '+fl.length}`,'Veja nome e descrição e coloque o valor','data-ir="conferir"'));
  if(atual&&!gastos.length)f.push(lin('mais','Lance o primeiro gasto','Também pelo botão + embaixo','data-novo'));
  for(const x of s.filter(x=>x.n).sort((p,q)=>q.n-p.n))f.push(lin('alerta',!x.id&&!cfg.limite?x.n===2?'As contas do mês passam da sua renda':'As contas já usam quase toda a renda do mês':x.n===2?`${esc(x.nome)}: passou do limite`:`${esc(x.nome)}: perto do limite`,!x.id&&!cfg.limite?x.n===2?`São ${fmt(x.g-x.l)} a mais do que você recebe no mês`:`Somam ${fmt(x.g)}, e você recebe ${fmt(x.l)}`:x.n===2?`${fmt(x.g-x.l)} acima de ${fmt(x.l)}`:`Faltam ${fmt(x.l-x.g)} para o limite de ${fmt(x.l)}`,x.id?`data-cat="${esc(x.id)}"`:'data-ir="gastos"','n'+x.n));
  if(temCaixa()&&ap.length&&soma(ap)>cx)f.push(lin('alerta','O caixa não cobre as contas do mês',`Faltam ${fmt(soma(ap)-cx)}`,'data-ir="analise"','n1'));
  if(LOCAL&&gastos.length&&(diasCop()??99)>=30)f.push(lin('entrada','Salve uma cópia de segurança',cfg.copTs?`A última foi há ${diasCop()} dias`:'Se apagar o app, só ela traz tudo de volta','data-ir="copia"'));
  const jan=somaDias(h,45),px=ab.filter(g=>g.data<=jan);
  let o=LOCAL&&!cfg.trouxe?`<div class="card"><h2>Colocar meus dados</h2><p>Copiou o texto na conversa com o Claude? Toque aqui e suas contas entram de uma vez.</p><div class="bts"><button class="p" data-meus style="flex:1;min-height:54px">Colocar meus dados</button><button data-nmeus>Não preciso</button></div></div>`:'';
  const G=contagem(h),qv=G.pagar.some(g=>sit(g)[0]==='vencer'),mm=nomeMes(mes).toLowerCase(),semC=!gastos.some(g=>!g.pagoEm);
  const n9=cfg.lay===9;if(!n9&&!cfg.nv9&&gastos.length)o+=`<div class="card"><h2>Novo layout: tudo na primeira tela</h2><p>O caixa e as contas juntos. As cores você troca em Cores, no alto.</p><div class="bts"><button class="p" data-lay="9">Usar este</button><button data-nlay>Agora não</button></div></div>`;
  const faz=f.length?`<div class="card faz"><h2>Precisa de você</h2>${f.slice(0,3).join('')}${f.length>3?det('faz','Ver mais '+(f.length-3),'',f.slice(3).join('')):''}</div>`:'';
  if(n9){const k=sf||(G.atraso.length?'atraso':'pagar'),l=G[k],mx=abertos.l9?l.length:6;
    if(pendentes().length)o+=faz;
    o+=`<div class="card seg3" role="group" aria-label="Situação das contas">${[['atraso','Em atraso'],['pagar','Pendentes'],['pago','Pagas']].map(x=>`<button class="${x[0]}" data-sf="${x[0]}" aria-pressed="${k===x[0]}"><b class="n">${G[x[0]].length}</b>${x[1]}<span class="n vs">${G[x[0]].length?fmt(soma(G[x[0]])):'—'}</span></button>`).join('')}</div><div class="card" id="l9">${l.length?`<p class="row"><span>${!G.at?`${{pago:'Pagas',atraso:'Em atraso',pagar:'Pendentes'}[k]} de ${mm}`:k==='pago'?'Pagas nos últimos 45 dias':k==='atraso'?'Total em atraso':'Vencem em até 45 dias'}</span><b class="n">${fmt(soma(l))}</b></p>`:''}${l.slice(0,mx).map((g,i)=>conta(g,h,i)).join('')||`<p>${G.at&&semC&&k!=='pago'?`<b>O app ainda não tem contas a pagar.</b> ${LOCAL?'Os números aparecem depois que você colocar seus dados ou lançar uma conta no botão +.':'Lance uma conta no botão +.'}`:!G.at?`Nenhuma conta ${{pago:'paga',atraso:'em atraso',pagar:'pendente'}[k]} em ${mm}.`:k==='atraso'?'Nada em atraso.':k==='pagar'?`Nada vence nos próximos 45 dias.${G.depois?` A próxima é ${esc(nomeG(G.depois))}, em ${curto(G.depois.data)}.`:''}`:'Nenhuma conta paga nos últimos 45 dias.'}</p>`}${l.length>mx?`<div class="bts"><button data-l9 style="width:100%">Ver mais ${l.length-mx}</button></div>`:''}${l.length?`<p class="m ln">${k==='pago'?'Marcou errado? Toque em Pago.':`Pagou? Toque em ${k==='atraso'?'Em atraso':'Pendente'}.`}</p>`:''}</div>`}
  else o+=`<div class="sem">${[['atraso','Em atraso',G.atraso.length,'atraso'],[qv?'vencer':'pagar',G.pagar.length===1?'Pendente':'Pendentes',G.pagar.length,qv?'vencer':'pagar'],['pago','Pagas',G.pago.length,'pago']].map(([k,n,q,a])=>`<button class="${q?k:'zero'}" data-ir="${G.at?'dividas':'gastos'}" data-abre="d-${a}"><b class="n">${q}</b>${n}</button>`).join('')}</div>${semC&&LOCAL&&!cfg.trouxe?'<p class="m" style="margin:0 4px 14px">Os números aparecem depois que você colocar seus dados ou lançar uma conta no botão +.</p>':''}`;
  o+=cardDica();
  if(!n9||!pendentes().length)o+=faz;
  if(!n9)o+=`<div class="card"><h2>Próximas contas</h2>${px.length?'<p class="m">Pagou? Toque em Pendente ou Em atraso.</p>':''}${px.slice(0,3).map((g,i)=>conta(g,h,i)).join('')||'<p class="m" style="margin-top:8px">Nenhuma conta esperando pagamento.</p>'}${px.length>3?`<div class="bts"><button data-ir="dividas">Ver todas as ${px.length}</button></div>`:''}</div>`;
  const l=s.slice(1).filter(x=>x.g||x.l).sort((p,q)=>q.g-p.g);
  o+=det('mes','Para onde vai o dinheiro','',`<div class="ct3">${t.l?`<p><span>${cfg.limite?'Limite do mês':'Você recebe no mês'}</span><b class="n">${fmt(t.l)}</b></p>`:''}<p><span><i class="pt"></i>Já pagou</span><b class="n">${fmt(pagos)}</b></p><p><span><i class="pt b2"></i>Falta pagar</span><b class="n">${fmt(falta)}</b></p>${temCaixa()?`<p><span>Livre para gastar hoje</span><b class="n">${fmt(D.livre)}</b></p>`:''}${temCaixa()?`<p><span>Em caixa depois de pagar tudo</span><b class="n ${corCx(cx-soma(ap))}">${fmt(cx-soma(ap))}</b></p>`:''}</div>`+(l.map((x,i)=>`<button class="l li ${i?'':'f'} n${x.n}" style="width:100%" data-cat="${esc(x.id)}">${ico(x.id,x.nome)}<span style="flex:1"><span class="row"><b>${esc(x.nome)}</b><b class="n">${fmt(x.g)}</b></span>${x.l?`<span class="lm"><u style="width:${Math.min(100,x.g*100/x.l)}%"></u></span>`:''}<span class="m">${x.l?(x.g>x.l?'Passou '+fmt(x.g-x.l)+' do limite':'Faltam '+fmt(x.l-x.g)+' para o limite'):'Sem limite'}</span></span></button>`).join('')||'<p class="m">Nada lançado neste mês.</p>'));
  const at=l=>`<div class="at">${l.map(x=>`<button ${x[0]?`data-ir="${x[0]}"`:'data-meus'}>${svg(x[1])}${x[2]}</button>`).join('')}</div>`;
  o+=at([['hist','hist','Histórico e gráficos'],['orc','orc','Limites e saldo'],['investir','investir','Investir'],['avisos','sino','Avisos no celular']]);
  o+=det('mais','Mais opções','',at([...(LOCAL?[['','entrada','Colocar meus dados']]:[]),...(conferir.length?[['conferir','lista','Contas da planilha']]:[]),['parcelas','gastos','Lançar parcelas'],['plano','plano','Sair do vermelho'],['juros','juros','Calcular juros'],['copia','entrada',LOCAL?'Cópia de segurança':'Levar meus dados'],['seg','seg','Privacidade'],['cor','cor','Layout e cores'],['ajuda','ajuda','Dicas e ajuda']]));
  $('v-inicio').innerHTML=o;
}
/* Início nos layouts 2 a 5. O layout 1 fica em vInicio. */
function resumoLay(n,{cx,ab,h,nc,D,pagos,tm,pp,mn}){
  const at=ab.filter(g=>g.data<h),vat=soma(at),pe=ab.filter(g=>g.data>=h&&g.data<=somaDias(h,45)),px=pe[0],neg=corCx(cx)==='neg',lv=temCaixa()?fmt(D.livre):'—';
  const cs=credores.filter(c=>c.cartao).map(c=>({c,s:cartaoSit(c)})),liv=soma(cs,x=>Math.max(0,x.s.liv)),bom=cs.filter(x=>x.s.k==='ok').sort((a,b)=>b.s.max-a.s.max)[0],nl=cs.some(x=>x.c.limite)?fmt(liv):'Informar',na=at.length?at.length===1?'1 conta':at.length+' contas':'Nenhuma conta';
  const pn=D.p?`${D.p.nm[0].toUpperCase()+D.p.nm.slice(1)}, só em ${curto(D.p.data)}`:'Diga quanto você recebe',pv=D.p?fmt(D.p.valor):'Informar';
  const tl=(ir,c,x)=>`<button class="tl ${c}" data-ir="${ir}">${x}</button>`;
  if(n===2)return `<div class="anel"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="an" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6e8ff"/><stop offset="1" stop-color="var(--p)"/></linearGradient></defs><circle cx="60" cy="60" r="53" fill="none" stroke="var(--line)" stroke-width="11"/><circle cx="60" cy="60" r="53" fill="none" class="arco" stroke="url(#an)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${pp*3.330} 333" transform="rotate(-90 60 60)" ${pp?'':'opacity="0"'}/></svg><div><p>Em caixa hoje</p><p class="n ${corCx(cx)}">${nc}</p>${tm?`<p>Pagou ${Math.round(pp)}% das contas de ${mn}</p>`:''}</div></div><div class="card"><p><b>${D.txt}</b></p>${D.prox?`<p class="m">${D.prox}</p>`:''}</div><div class="tri">${tl('analise','',`<span class="m">Livre</span><b class="n">${lv}</b>`)}${tl('dividas','',`<span class="m">Em atraso</span><b class="n ${vat?'neg':''}">${fmt(vat)}</b>`)}${tl('dividas','',`<span class="m">Pendente</span><b class="n">${fmt(soma(pe))}</b>`)}</div>`;
  if(n===3){const l=(ir,ic,a,b,c,k='')=>`<button class="l li ${ic==='inicio'?'f':''}" style="width:100%" data-ir="${ir}">${ico(ic)}<span style="flex:1"><b>${a}</b><span class="m">${b}</span></span><b class="n ${k}">${c}</b></button>`;
    return `<div class="card"><h2>Hoje</h2>${l('orc','inicio','Em caixa hoje','Saldo da sua conta',nc,corCx(cx))}${l('analise','gastos','Livre para gastar',D.txt,lv)}${l('orc','entrada','Próximo dinheiro',pn,pv)}${l('dividas','alerta','Em atraso',na,fmt(vat),vat?'neg':'')}${l('cartoes','cartoes','Limite dos cartões','Não é dinheiro seu',nl)}</div>`}
  if(n===4)return `<div class="wd">${tl('orc','larg '+(neg?'wv':corCx(cx)?'wg':'wz'),`<span>Em caixa hoje</span><b class="n">${nc}</b><span>${cx>0&&D.livre?`Livre para gastar: ${lv}. `:''}${D.txt}</span>`)}${tl('dividas',at.length?'wv':'wc',`<b>Em atraso</b><b class="n">${na}</b><span>${fmt(vat)}</span>`)}${tl('orc','wz',`<b>Próximo dinheiro</b><b class="n">${pv}</b><span>${pn}</span>`)}${tl('cartoes','wb',`<b>Use este cartão</b><b class="n">${bom?esc(bom.c.nome):'Nenhum'}</b><span>${bom?'Até '+fmt(bom.s.max):cs.length?'Evite usar por enquanto':'Cadastre seus cartões'}</span>`)}${tl('dividas','wc',`<b>Próxima conta</b><b class="n">${px?fmt(px.valor):'Nenhuma'}</b><span>${px?esc(px.desc||nomeCat(px.cat))+', dia '+curto(px.data):'Nada a vencer'}</span>`)}</div>`;
  return `<div class="pilha">${[['orc',{pos:'kg',neg:'kr'}[corCx(cx)]||'k1','Em caixa hoje',nc,cx>0&&D.livre?`Livre para gastar: ${lv}`:D.txt],['orc','k2','Próximo dinheiro',pv,pn],['cartoes','k1','Limite dos cartões',nl,'Não é dinheiro seu'],['dividas','k3','Em atraso',fmt(vat),na]].map(x=>tl(x[0],x[1],`<span class="row"><b>${x[2]}</b><b class="n">${x[3]}</b></span><span>${x[4]}</span>`)).join('')}</div>`;
}
const faltam=()=>conferir.filter(x=>!x.feito);
let abC='';
let rc={}; /* o que foi digitado em cada conta e ainda não foi salvo */
function vConferir(){
  const l=faltam(),f=conferir.filter(x=>x.feito),n=conferir.length;
  const linha=x=>{const v=rc[x.id]??=x.sug?{v:masc(x.sug),r:/^todo m[eê]s/i.test(x.info||'')?12:1}:{};if(x.id!==abC)return `<button class="l li" style="width:100%" data-conf="${esc(x.id)}">${ico(x.cat,nomeCat(x.cat))}<span style="flex:1"><b>${esc(x.nome)}</b><span class="m">${esc(x.info||'')}</span></span><span aria-hidden="true">›</span></button>`;return `<div class="cta" data-cta="${esc(x.id)}"><div class="li f" style="padding:0">${ico(x.cat,nomeCat(x.cat))}<div style="flex:1"><h3>${esc(x.nome)}</h3><p class="m">${esc(x.info||'')}${x.valor?` Valor antigo: ${fmt(x.valor)}.`:''}</p></div></div>
    <div class="g2" style="margin-top:12px"><label>Valor atual<input id="cv-${esc(x.id)}" data-cv inputmode="numeric" autocomplete="off" placeholder="R$ 0,00" value="${esc(v.v||'')}"></label><label>Vencimento<input id="cd-${esc(x.id)}" data-cd type="date" value="${esc(ehData(v.d)?v.d:'')}"></label></div>
    ${x.dia>=1&&x.dia<=31?`<div class="bts">${perto2(x.dia).map(d=>`<button type="button" data-dt="${d}">${curto(d)}</button>`).join('')}</div>`:''}
    <label style="margin-top:10px">Repete?<select id="cr-${esc(x.id)}" data-cr>${[12,9,6,3,1].map(n=>`<option value="${n}" ${Number(v.r||12)===n?'selected':''}>${n===1?'Não, só uma vez':`Todo mês, por ${n} meses`}</option>`).join('')}</select></label><p class="m" id="cm-${esc(x.id)}" style="margin-top:10px" aria-live="polite">${resumoDt(v)}</p>
    <div class="bts"><button class="p" data-cs="${esc(x.id)}">Salvar</button><button data-cx="${esc(x.id)}">Não tenho mais</button></div></div>`};
  const trocaDt=x=>`<label style="margin-top:10px">Primeiro vencimento<input id="cc-${esc(x.id)}" type="date" value="${esc(x.venc||priDt(x))}"></label><div class="bts"><button class="p" data-mdt="${esc(x.id)}">Salvar data</button></div>`,sd=semData();
  $('v-conferir').innerHTML=(sd.length?`<div class="card"><h2>Confira ${sd.length===1?'esta data':'estas '+sd.length+' datas'}</h2><p class="m">Antes o app pedia só o dia e escolhia o mês sozinho. Diga qual é a data certa do primeiro vencimento. As parcelas seguintes acompanham.</p>${sd.map((x,i)=>{const p=priDt(x),a=naSerie(p,0);return `<div class="li ${i?'':'f'}" style="display:block"><b>${esc(x.nome)}</b><p class="m">Está como ${curto(p)}.</p>${crD===x.id?trocaDt(x):`<div class="bts"><button data-mdt="${esc(x.id)}" data-d="${a}">É ${curto(a)}</button><button data-mdt="${esc(x.id)}" data-d="${p}">Está certa</button><button data-crd="${esc(x.id)}">Outra data</button></div>`}</div>`}).join('')}</div>`:'')+`<h2 style="margin:12px 2px 4px">Contas da sua planilha</h2><p class="m" style="margin:0 2px 12px">${l.length?'Toque em uma conta para colocar o valor atual. Sem valor, ela não entra nos cálculos.':'Todas preenchidas.'}</p>
    ${n?`<div class="card"><p class="row"><b>${f.length} de ${n} preenchidas</b><span class="m">faltam ${l.length}</span></p><span class="lm"><u style="width:${f.length*100/n}%"></u></span></div>`:''}
    ${cfg.cats.concat({id:null,nome:'Outras'}).map(c=>{const g=l.filter(x=>c.id===null?!cfg.cats.some(k=>k.id===x.cat):x.cat===c.id);return g.length?`<div class="card"><h2>${esc(c.nome)}</h2>${g.map(linha).join('')}</div>`:''}).join('')}
    ${f.length?det('feitas','Já preenchidas',String(f.length),f.map((x,i)=>`<div class="li ${i?'':'f'}">${ico(x.cat,nomeCat(x.cat))}<div style="flex:1"><b>${esc(x.nome)}</b><p class="m">${esc(x.info||'')} ${fmt(x.valor)}${ehData(x.venc||priDt(x))?', vencimento em '+curto(x.venc||priDt(x)):''}${Number(x.rep)>1?`, por ${Number(x.rep)} meses`:''}</p>${crD===x.id?trocaDt(x):serie(x.id).length?`<div class="bts"><button data-crd="${esc(x.id)}">Corrigir data</button></div>`:''}</div></div>`).join('')):''}
    <div class="bts" style="margin-bottom:14px"><button data-ir="inicio">Voltar ao início</button></div>`;
}
const ehData=d=>/^20\d\d-\d\d-\d\d$/.test(d||'');
/* O dia sozinho não diz o mês: oferece o último vencimento e o próximo, com a data completa. */
const perto2=dia=>{const h=hoje(),ym=h.slice(0,7),a=noDia(ym,dia);return a<h?[a,noDia(maisMes(ym,1),dia)]:[noDia(maisMes(ym,-1),dia),a]};
const naSerie=(d,n)=>noDia(maisMes(d.slice(0,7),n-1),Number(d.slice(8)));
const resumoDt=v=>{if(!ehData(v.d))return'Escolha a data completa: dia, mês e ano.';const n=Number(v.r||12),l=Array.from({length:n},(_,i)=>naSerie(v.d,i+1)),a=l.filter(d=>d<hoje()).length;return (n>1?`${n} vencimentos, de ${curto(l[0])} a ${curto(l[n-1])}.`:`Vencimento em ${curto(v.d)}.`)+(a?` ${a===1?(n>1?'1 já venceu e vai':'Já venceu e vai'):a+' já venceram e vão'} aparecer em atraso.`:'')};
/* Contas da planilha já lançadas: todas as parcelas saem do mesmo primeiro vencimento. */
const serie=id=>gastos.filter(g=>(g.grupo||g.id.replace(/-1$/,''))==='c-'+id);
const priDt=x=>{const g=serie(x.id).sort((a,b)=>(a.n||1)-(b.n||1))[0];return g?naSerie(g.data,2-(g.n||1)):''};
const semData=()=>conferir.filter(x=>x.feito&&!x.venc&&serie(x.id).length);
async function mudarDt(id,d){
  const x=conferir.find(x=>x.id===id),de=x&&priDt(x);if(!x||!de||salvando)return;if(!ehData(d))return toast('Escolha a data completa: dia, mês e ano.');
  const l=serie(id).filter(g=>d!==de&&g.data===naSerie(de,g.n||1));salvando=true;
  try{for(const g of l)await db.doc('gastos/'+g.id).set({...corpo(g),data:naSerie(d,g.n||1)});await db.doc('conferir/'+id).set({...semDt(x),venc:d,dia:Number(d.slice(8))});crD='';
    toast(l.length?'Vencimento corrigido para '+curto(d)+'.':'Data confirmada.',async()=>{for(const g of l)await db.doc('gastos/'+g.id).set(corpo(g));await db.doc('conferir/'+id).set(semDt(x));toast('Desfeito.')})}catch(e){toast(msgErro(e))}
  salvando=false;render();
}
const semDt=x=>{const{data,...c}=corpo(x);return c};
let crD='';
async function salvarConta(id){
  const x=conferir.find(x=>x.id===id),v=cent($('cv-'+id).value),dt=$('cd-'+id).value,dia=Number(dt.slice(8)),rep=$('cr-'+id).value;
  if(!x||salvando)return;
  if(!v){toast('Digite o valor atual.');return $('cv-'+id).focus()}
  if(!ehData(dt)){toast('Escolha o vencimento, com dia, mês e ano.');return $('cd-'+id).focus()}
  const ym=ref({data:dt});
  const n=Number(rep),g='c-'+id,cat=cfg.cats.some(c=>c.id===x.cat)?x.cat:cfg.cats[0].id;
  const l=Array.from({length:n},(_,i)=>({id:g+'-'+(i+1),valor:v,data:naSerie(dt,i+1),desc:x.nome,cat,cred:id,emp:!!x.emp,pagoEm:null,em:Date.now(),...(n>1?{grupo:g,n:i+1,de:n}:{})}));
  const antes=situ(gastos,ym),d=situ(aplicar(gastos,l),ym),av=d.filter((y,i)=>(!y.id||y.id===cat)&&y.n>antes[i].n).map(y=>({...y,ym}));
  salvando=true;
  try{for(const y of l)await db.doc('gastos/'+y.id).set(corpo(y));if(!cred(id))await db.doc('credores/'+id).set({nome:x.nome,emp:!!x.emp,cartao:/^cartão/i.test(x.nome)});await db.doc('conferir/'+id).set({...semDt(x),valor:v,dia,venc:dt,rep,feito:true});delete rc[id];
    if(av.length)alertar(av);else toast(n>1?'Pronto. Conta lançada em '+n+' meses.':'Pronto, conta lançada.')}catch(e){toast(msgErro(e))}
  salvando=false;render();
}
function vLista(h){
  const f=$('filtro'),v=f.value;
  f.innerHTML='<option value="">Tudo</option><option value="@a">Falta pagar</option><option value="@e">Recebidos</option><option value="@g">Só gastos</option><option value="@p">Pessoal</option><option value="@m">Empresa</option>'+cfg.cats.map(c=>`<option value="${esc(c.id)}">${esc(c.nome)}</option>`).join('');f.value=v;if(f.selectedIndex<0)f.value='';
  const q=$('busca').value.trim().toLowerCase(),k=f.value;
  const g=k==='@e'?[]:doMesG(gastos,mes).filter(x=>k==='@a'?!x.pagoEm:k==='@p'?!x.emp:k==='@m'?!!x.emp:!k||k==='@g'||x.cat===k);
  const e=k&&k!=='@e'?[]:doMes(entradas,mes).filter(x=>!x.ignorada).map(x=>({...x,ent:1}));
  const l=[...g,...e].filter(x=>!q||(x.desc+' '+(x.ent?'':nomeCat(x.cat))).toLowerCase().includes(q)).sort((a,b)=>b.data.localeCompare(a.data)||(b.em||0)-(a.em||0));
  let dia='',o='';const atr=x=>!x.ent&&!x.pagoEm&&x.data<h,la=l.filter(atr).reverse();
  if(la.length)o+=`<h3 class="dia venc">Em atraso</h3>${la.map((x,i)=>conta(x,h,i)).join('')}`;
  for(const x of l.filter(x=>!atr(x))){
    if(x.data!==dia){dia=x.data;o+=`<h3 class="dia">${nomeDia(dia)}</h3>`}
    o+=`<div class="li">${x.ent?ico('entrada'):ico(x.cat,nomeCat(x.cat))}<button class="l" data-ed="${esc(x.id)}" data-tp="${x.ent?'entrada':'gasto'}"><b>${esc(x.desc||(x.ent?'Recebido':nomeCat(x.cat)))}</b><span class="n">${x.ent?'+ ':''}${fmt(x.valor)}</span><span class="m">${[x.ent?'Recebido':x.pagoEm?quandoPg(x):'',x.de?`parcela ${x.n} de ${x.de}`:'',x.est?'valor estimado':'',x.emp?'empresa':''].filter(Boolean).join(', ')}</span></button>${x.ent?'':chip(x)}</div>`;
  }
  const fora=gastos.filter(g=>g.data.startsWith(mes)&&ref(g)!==mes).length;
  const tg=soma(l.filter(x=>!x.ent)),te=soma(l.filter(x=>x.ent));
  $('lista').innerHTML=(fora?`<p class="aviso n1" style="margin:14px 0 0">${fora===1?'1 conta deste mês não foi paga no mês e passou':fora+' contas deste mês não foram pagas no mês e passaram'} para o mês seguinte.</p>`:'')+(l.length?`<p style="margin-top:16px"><b>${fmt(tg)}</b> em gastos${te?`, <b>${fmt(te)}</b> recebidos`:''}</p>`+o:'<p class="m" style="margin-top:20px">Nenhum lançamento encontrado neste mês.</p>')+(faltam().length?`<div class="bts"><button class="p" data-ir="conferir">Ver as contas da planilha (${faltam().length})</button></div>`:'');
}
function vOrc(){
  if(!rasc)rasc={...JSON.parse(JSON.stringify(cfg)),cx:cfg.inicio?caixa():null};
  const r=rasc,mi=(id,t,v)=>`<label>${t}<input id="${id}" data-d inputmode="numeric" autocomplete="off" placeholder="0,00" value="${masc(v)}"></label>`;
  $('v-orc').innerHTML=`<form id="fo"><h2 style="margin:12px 2px 14px">Meus limites</h2>
    <div class="card fm"><div><h3>Quanto você recebe?</h3><p class="m">O valor que cai na conta, já com descontos.</p></div>${[['vale','Vale','dVale',15],['pag','Pagamento','dPag',30]].map(x=>`<div class="g3" style="margin:0">${mi('o-'+x[0],x[1],r[x[0]])}<label>Cai no dia<input id="o-d${x[0]}" type="number" inputmode="numeric" min="1" max="31" value="${Number(r[x[2]])||x[3]}"></label></div>`).join('')}${Object.entries(cfg.exc||{}).filter(([k])=>k.slice(-7)>=hoje().slice(0,7)).map(([k,v])=>`<p class="row"><span>Só em ${mesAno(k.slice(-7)+'-01')}: ${k.startsWith('vale')?'vale':'pagamento'} de ${veja(()=>fmt(v))}</span><button type="button" class="x" data-exc="${k}">Tirar</button></p>`).join('')}</div>
    <div class="card fm"><div><h3>Quanto você tem na conta hoje?</h3><p class="m">Olhe o saldo do banco e copie aqui.</p></div>${mi('o-cx','Dinheiro na conta',Math.abs(r.cx||0))}<label style="display:flex;gap:12px;align-items:center;font-weight:400"><input type="checkbox" id="o-neg" style="width:24px;min-height:24px;margin:0;accent-color:var(--p)" ${r.cx<0?'checked':''}> Estou no negativo (cheque especial)</label></div>
    <div class="card fm"><div><h3>Quer gastar menos do que recebe?</h3><p class="m">Digite um limite menor. Vazio, o limite é tudo que você recebe.</p></div>${mi('o-lim','Limite do mês',r.limite)}${mi('o-dia','Separar por mês para mercado, transporte e remédios',r.dia||0)}${mi('o-dzv','Dízimo que sai do vale',r.diz?.vale||0)}${mi('o-dzp','Dízimo que sai do pagamento',r.diz?.pag||0)}<label>Quando avisar que está perto?<select id="o-av">${[50,60,70,80,90].map(v=>`<option value="${v}" ${v===r.aviso?'selected':''}>Quando usar ${v}% do limite</option>`).join('')}</select></label><label>Conta fica laranja, a vencer, quando faltarem<select id="o-pt">${[2,3,5,7,10].map(v=>`<option value="${v}" ${v===(r.perto??3)?'selected':''}>${v} dias ou menos</option>`).join('')}</select></label></div>
    <div class="card"><h3>Limite para cada tipo de gasto</h3><p class="m" style="margin:3px 0 12px">Digite o máximo por mês. Deixe vazio se não quiser limite.</p>
    ${r.cats.map((c,i)=>`<div class="ct"><input id="cn-${i}" data-n="${i}" aria-label="Nome do tipo" maxlength="30" value="${esc(c.nome)}"><input id="cl-${i}" data-l="${i}" aria-label="Limite" inputmode="numeric" placeholder="0,00" value="${masc(c.lim)}">${gastos.some(g=>g.cat===c.id)?'':`<button type="button" data-rc="${i}" aria-label="Remover ${esc(c.nome)}">×</button>`}</div>`).join('')}
    <button type="button" id="maisc">Adicionar tipo</button><p id="o-soma" class="m" style="margin-top:12px"></p></div>
    <button class="p" id="o-salvar" style="width:100%;min-height:54px;font-size:18px">Salvar</button></form>`;
  somaCat();
}
function somaCat(){const s=soma(rasc.cats,c=>c.lim),l=rasc.limite||rasc.vale+rasc.pag;$('o-soma').textContent=s?`Os limites somam ${fmt(s)}${l?s>l?`, ${fmt(s-l)} acima do limite do mês.`:`, dentro do limite de ${fmt(l)}.`:'.'}`:''}
function lerOrc(e){
  const t=e.target;if(!rasc||!t.id)return;sujo=true;
  if(t.dataset.d!==undefined||t.dataset.l)t.value=masc(cent(t.value));
  const v=cent(t.value);
  if(t.id==='o-vale')rasc.vale=v;if(t.id==='o-pag')rasc.pag=v;if(t.id==='o-lim')rasc.limite=v;if(t.id==='o-dia')rasc.dia=v;if(t.id==='o-dzv'||t.id==='o-dzp'){const z={de:hoje(),...rasc.diz,vale:cent($('o-dzv').value),pag:cent($('o-dzp').value)};rasc.diz=z.vale||z.pag?Object.fromEntries(Object.entries(z).filter(([k])=>['vale','pag','de'].includes(k))):null}
  if(t.id==='o-cx'||t.id==='o-neg'){rasc.cx=cent($('o-cx').value)*($('o-neg').checked?-1:1);rasc.mexeu=true}
  if(t.id==='o-dvale')rasc.dVale=Math.min(31,Math.max(1,Math.floor(Number(t.value))||15));if(t.id==='o-dpag')rasc.dPag=Math.min(31,Math.max(1,Math.floor(Number(t.value))||30));
  if(t.id==='o-pt')rasc.perto=Number(t.value);
  if(t.id==='o-av')rasc.aviso=Number(t.value);
  if(t.dataset.n)rasc.cats[t.dataset.n].nome=t.value;if(t.dataset.l)rasc.cats[t.dataset.l].lim=v;
  somaCat();
}
async function salvarOrc(e){
  e.preventDefault();if(salvando||!pronto())return;
  const{cx,mexeu,...c}=rasc;
  c.cats=c.cats.map(k=>({...k,nome:k.nome.trim()})).filter(k=>k.nome||gastos.some(g=>g.cat===k.id)).map(k=>({...k,nome:k.nome||'Sem nome'}));
  if(!c.cats.length)return toast('Mantenha pelo menos um tipo de gasto.');
  for(const k of['tema','lay','dicas','plano','calTs','calAte','mostra','exc','trouxe','copTs','calDic','dd','ext','exIg','passos','fat','nv9'])if(k in cfg)c[k]=cfg[k];
  if(!c.inicio){c.inicio=hoje();c.base=(cx||0)-movs(c.inicio)}else if(mexeu)c.base=cx-movs(c.inicio);
  salvando=true;
  try{await db.doc('config/geral').set(c);cfg=c;rasc=null;sujo=false;aba='inicio';toast('Limites salvos.');scrollTo(0,0)}catch(x){toast(msgErro(x))}
  salvando=false;render();
}

/* Folha de lançamento */
const msgErro=x=>x?.code==='quota_exceeded'?'O espaço do aplicativo está cheio. Nada foi salvo.':'Não consegui salvar. Verifique a internet e tente de novo.';
function abrir(tipo,x,v){
  if(!pronto())return toast('Aguarde seus dados abrirem.');
  ed={tipo,id:x?.id||null,novo:x?.novo||false,g:novoId(),dt:!!x};
  $('cat').innerHTML=cfg.cats.map(c=>`<option value="${esc(c.id)}">${esc(c.nome)}</option>`).join('');
  $('valor').value=masc(x?.valor||0);$('desc').value=x?.desc||'';$('data').value=x?.data||hoje();
  $('cred').innerHTML='<option value="">Nenhum</option>'+credores.map(c=>`<option value="${esc(c.id)}">${esc(c.nome)}</option>`).join('');$('cred').value=x?.cred||'';if($('cred').selectedIndex<0)$('cred').value='';$('emp').value=x?.emp?'1':'';$('mais').open=!!(x?.cred||x?.emp||v?.cred||v?.emp);
  if(x?.cat)$('cat').value=x.cat;
  $('chips').innerHTML=cfg.cats.map(c=>`<button type="button" data-chip="${esc(c.id)}">${ico(c.id,c.nome)}${esc(c.nome)}</button>`).join('');$('modo').value='1';$('qtd').value=2;$('pago').checked=x?!!x.pagoEm:true;
  if(v){for(const k in v)if(k==='pago')$(k).checked=v[k];else $(k).value=v[k]}
  const o=ed.id&&!ed.novo&&acha();
  $('exc').hidden=!o;$('excn').hidden=!(o&&o.grupo&&gastos.some(g=>g.grupo===o.grupo&&g.n>o.n));
  $('lpx').hidden=$('excn').hidden;$('prx').checked=false;
  $('erro').hidden=true;tela();$('folha').showModal();if(!x&&!v)$('valor').focus();
}
const acha=()=>(ed.tipo==='gasto'?gastos:entradas).find(x=>x.id===ed.id);
function tela(){
  $('mais').hidden=ed.tipo!=='gasto';$('lcr').hidden=!credores.length;
  const g=ed.tipo==='gasto',m=$('modo').value,pg=$('pago').checked;
  $('ft').textContent=ed.id&&!ed.novo?'Corrigir lançamento':'Novo lançamento';$('tipo').hidden=!!ed.id;
  document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===ed.tipo));
  document.querySelectorAll('[data-pago]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.pago==='1')===pg));
  document.querySelectorAll('[data-chip]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.chip===$('cat').value));
  $('lc').hidden=$('lp').hidden=!g;$('rep').hidden=!g||!!ed.id;$('lq').hidden=m==='1';
  $('lv').textContent=g&&!ed.id&&m==='p'?'Qual é o valor total da compra?':g&&!ed.id&&m==='f'?'Qual é o valor por mês?':'Qual é o valor?';
  $('ld').textContent=g?'O que é?':'De onde veio?';$('desc').placeholder=g?'Ex.: conta de luz':'Ex.: hora extra';
  $('lqt').textContent=m==='p'?'Em quantas vezes?':'Por quantos meses?';
  $('lp').querySelector('.q').textContent=!ed.id&&m!=='1'?'Já pagou a primeira?':'Já pagou?';
  $('lt').textContent=!g?'Quando caiu?':pg?'Qual é a data?':'Quando vence?';
  previa();
}
function montar(){ /* devolve os lançamentos que serão gravados */
  const v=cent($('valor').value),d=$('data').value,desc=$('desc').value.trim(),h=hoje();
  if(!v||!/^\d{4}-\d\d-\d\d$/.test(d))return[];
  const o=ed.id&&!ed.novo?acha():null;
  if(ed.tipo==='entrada')return[{...(o||{em:Date.now()}),id:ed.id||ed.g,valor:v,data:d,desc}];
  const min=d<h?d:h,pago=$('pago').checked,cat=$('cat').value,cr=$('cred').value||null,emp=!!$('emp').value;
  if(o)return[{...o,...(o.est&&(v!==o.valor||pago)?{est:false}:{}),valor:v,data:d,desc,cat,cred:cr,emp,pagoEm:pago?(o.pagoEm?(o.pagoEm===o.data?min:o.pagoEm):h):null,pagoTs:pago?(o.pagoEm?o.pagoTs||0:Date.now()):0},...($('prx').checked&&o.grupo?gastos.filter(g=>g.grupo===o.grupo&&g.n>o.n&&!g.pagoEm).map(g=>({...g,valor:v})):[])];
  const m=$('modo').value,n=m==='1'?1:Math.min(600,Math.max(2,Math.floor(Number($('qtd').value))||2));
  const base=Math.floor(v/n),resto=v-base*n;
  return Array.from({length:n},(_,i)=>{const di=i?noDia(maisMes(d.slice(0,7),i),Number(d.slice(8))):d;
    return{id:n>1?ed.g+'-'+(i+1):ed.g,valor:m==='p'?base+(i<resto?1:0):v,data:di,desc,cat,cred:cr,emp,pagoEm:pago&&!i?min:null,pagoTs:pago&&!i?Date.now():0,em:Date.now(),...(n>1?{grupo:ed.g,n:i+1,de:n}:{})}});
}
const aplicar=(l,novos)=>[...l.filter(x=>!novos.some(n=>n.id===x.id)),...novos];
const previa=()=>veja(previa_),alertar=av=>veja(()=>alertar_(av)),abrirPagar=id=>veja(()=>abrirPagar_(id)),resJuros=()=>veja(resJuros_);
function previa_(){
  const p=$('previa'),l=montar();p.className='';
  if(!l.length){p.textContent=ed.tipo==='gasto'?'Digite o valor para ver como fica o seu dinheiro.':'Digite o valor que você recebeu.';return}
  const x=l[0];
  if(ed.tipo==='entrada'){p.textContent=cfg.inicio&&x.data<cfg.inicio?`Esta data é anterior a ${curto(cfg.inicio)}, quando você informou o saldo. O dinheiro na conta não muda.`:'O valor entra no dinheiro na conta.';return}
  const s=situ(aplicar(gastos,l),ref(x)),t=s[0],c=s.find(y=>y.id===x.cat);
  const r=(n,y)=>y.g>y.l?`${n} você passa ${fmt(y.g-y.l)} do limite`:`${n} faltam ${fmt(y.l-y.g)} para o limite`,dep=caixaCom(aplicar(gastos,l)),sai=x.pagoEm&&cfg.inicio&&x.pagoEm>=cfg.inicio&&temCaixa(),lm=[c?.l?r('em '+c.nome,c):'',cfg.limite?r('no mês',t):''].filter(Boolean).join(', e ');
  p.className='n'+Math.max(cfg.limite||t.n===2?t.n:0,c?.n||0,sai&&dep<0?2:0);
  p.textContent=(l.length>1?ed.id?`Muda esta e mais ${l.length-1}. `:`São ${l.length} vezes de ${fmt(x.valor)}. `:'')+(sai?`No caixa ${dep<0?'fica faltando':'ficam'} ${fmt(Math.abs(dep))}. `:x.pagoEm?'':'Fica como Pendente. Só sai do caixa quando você pagar. ')+(!cfg.limite&&t.n===2?`As contas do mês passam ${fmt(t.g-t.l)} da sua renda. `:'')+(lm?lm[0].toUpperCase()+lm.slice(1)+'.':'')
    +(x.pagoEm&&cfg.inicio&&x.pagoEm<cfg.inicio?` Como foi pago antes de ${curto(cfg.inicio)}, não muda o dinheiro na conta.`:'');
}
const corpo=({id,ent,...r})=>r;
async function salvar(e){
  e.preventDefault();if(salvando)return;
  const l=montar(),er=t=>{$('erro').textContent=t;$('erro').hidden=false};
  if(!l.length)return er(cent($('valor').value)?'Informe a data.':'Informe o valor.');
  salvando=true;$('salvar').disabled=true;$('salvar').textContent='Salvando…';
  const g=ed.tipo==='gasto',antes=gastos,avisos=[];
  if(g){const dep=aplicar(antes.filter(x=>!l.some(n=>n.id===x.id&&!ed.id)),l),base=ed.id?antes:antes.filter(x=>!l.some(n=>n.id===x.id));
    for(const ym of new Set(l.map(ref))){const a=situ(base,ym),d=situ(dep,ym);
      d.forEach((x,i)=>{if((!x.id||x.id===l[0].cat)&&x.n&&(x.n>a[i].n||(x.n===2&&x.g>a[i].g)))avisos.push({...x,ym})})}}
  try{await lote(l.map(x=>[(g?'gastos/':'entradas/')+x.id,corpo(x)]));
    $('folha').close();mes=g?ref(l[0]):l[0].data.slice(0,7);
    if(g)gastos=aplicar(gastos,l);else entradas=aplicar(entradas,l);
    if(avisos.length)alertar(avisos);else toast(l.length>1?ed.id?`Pronto, ${l.length} parcelas corrigidas.`:`Pronto, ${l.length} meses lançados.`:'Pronto, salvo.');
    ed=null;
  }catch(x){er(msgErro(x))}
  salvando=false;$('salvar').disabled=false;$('salvar').textContent='Salvar';render();
}
function alertar_(av){
  const n=Math.max(...av.map(x=>x.n));$('alerta').className='n'+n;
  $('at').textContent=n===2?'Você passou do limite':'Você está perto do limite';
  $('ab').innerHTML=av.sort((a,b)=>b.n-a.n).slice(0,5).map(x=>`<p style="margin-bottom:8px">${x.ym!==hoje().slice(0,7)?esc(nomeMes(x.ym))+'. ':''}${esc(frase(x))}</p>`).join('')+(av.length>5?`<p>E mais ${av.length-5} avisos nos próximos meses.</p>`:'');
  $('alerta').showModal();
}
async function excluir(prox){
  const o=acha();if(!o||salvando)return;const c=ed.tipo==='gasto'?'gastos/':'entradas/';
  const l=prox?gastos.filter(g=>g.grupo===o.grupo&&g.n>=o.n):[o];salvando=true;
  try{await lote(l.map(x=>[c+x.id,null]));$('folha').close();ed=null;
    toast(l.length>1?`${l.length} lançamentos excluídos.`:'Lançamento excluído.',async()=>{await lote(l.map(x=>[c+x.id,corpo(x)]));toast('Restaurado.')});
  }catch(x){$('erro').textContent='Não consegui excluir tudo. Tente de novo.';$('erro').hidden=false}
  salvando=false;
}
let rs='mes',per=3,ano=0,cal={v:0,e:0,n:0,p:0},fid='',de='dividas',dg=null,voltaDg=null,po='juros';
let tt;
function toast(t,desf){
  const e=$('toast'),b=e.lastElementChild;e.firstElementChild.textContent=t;b.hidden=!desf;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,desf?8000:3500);
  b.onclick=()=>{e.hidden=true;desf().catch(()=>toast('Não consegui restaurar.'))};
}
const grava=(p,d,t)=>db.doc(p).set(d).then(()=>toast(t)).catch(x=>toast(msgErro(x)));

$('lancar').onclick=()=>abrir('gasto');$('fechar').onclick=()=>$('folha').close();
$('folha').addEventListener('close',()=>{if(!salvando)ed=null});
$('fl').addEventListener('submit',salvar);$('exc1').onclick=()=>excluir(false);$('excn').onclick=()=>excluir(true);
$('fl').addEventListener('input',e=>{if(!ed)return;const t=e.target;if(t.id==='valor')t.value=masc(cent(t.value));
  if(t.id==='data'){ed.dt=true;if(!ed.id)$('pago').checked=t.value<=hoje()}if(t.id==='modo'&&t.value==='x'){const d=$('data').value;pc=novaPc({cid:$('cred').value,nome:$('desc').value.trim(),cat:$('cat').value,valor:cent($('valor').value),data:ed.dt?d:'',volta:aba});$('folha').close();aba='parcelas';scrollTo(0,0);return render()}$('erro').hidden=true;tela()});
$('olho').onclick=()=>{oculto=!oculto;render()};
document.addEventListener('toggle',e=>{const k=e.target.dataset?.k;if(k)abertos[k]=e.target.open},true);
$('ant').onclick=()=>{mes=maisMes(mes,-1);render()};$('prox').onclick=()=>{mes=maisMes(mes,1);render()};
$('busca').oninput=$('filtro').onchange=()=>render();
$('v-conferir').addEventListener('input',e=>{const id=e.target.closest('[data-cta]')?.dataset.cta;if(!id)return;if('cv'in e.target.dataset)e.target.value=masc(cent(e.target.value));rc[id]={v:$('cv-'+id).value,d:$('cd-'+id).value,r:$('cr-'+id).value};$('cm-'+id).textContent=resumoDt(rc[id])});
$('v-orc').addEventListener('input',lerOrc);$('v-orc').addEventListener('submit',salvarOrc);
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  const ir=a=>{if(a==='hist'){a='rel';rs='hist'}else if(a==='rel')rs='mes';if(a!=='ficha')de=a;if(a==='ajuda'&&aba!=='ajuda')antesAj=aba;aba=a;scrollTo(0,0);render();const m=document.querySelector('main');m.classList.remove('entra');void m.offsetWidth;m.classList.add('entra')};
  if(d.abre)abertos[d.abre]=true;if('l9'in d){abertos.l9=true;render()}
  if(d.aba)ir(d.aba);if(d.ir)ir(d.ir);
  if(d.cat){vLista(hoje());$('filtro').value=d.cat;$('busca').value='';ir('gastos')}
  if('novo'in d)abrir('gasto');
  if('todas'in d){vLista(hoje());$('filtro').value='@a';ir('gastos')}
  if(d.chip&&ed){$('cat').value=d.chip;tela()}
  if(d.pago&&ed){$('pago').checked=d.pago==='1';tela()}
  if(d.cs)salvarConta(d.cs);
  if(d.dt){const i=b.closest('[data-cta]').querySelector('[data-cd]');i.value=d.dt;i.dispatchEvent(new Event('input',{bubbles:true}))}
  if(d.crd){crD=d.crd;render()}
  if(d.mdt)mudarDt(d.mdt,d.d||$('cc-'+d.mdt).value);
  if(d.cx){const x=conferir.find(x=>x.id===d.cx);if(x)db.doc('conferir/'+x.id).delete().then(()=>toast('Conta removida da lista.',async()=>{await db.doc('conferir/'+x.id).set(corpo(x));toast('Restaurada.')})).catch(()=>toast('Não consegui remover. Tente de novo.'))}
  if(d.t&&ed){ed.tipo=d.t;tela()}
  if(d.ed){const x=(d.tp==='gasto'?gastos:entradas).find(x=>x.id===d.ed);if(x)abrir(d.tp,x)}
  if(d.an){an=d.an;ir('analise')}else if(d.aba==='analise'){an='hoje';render()}
  if(d.ex)acaoEx(d.ex);if(d.exi)gravaCfg({exIg:{...cfg.exIg,[d.exi]:1}}).then(render);
  if(d.exp){abrirPagar(d.exp);if($('pg-d'))$('pg-d').value=d.d}
  if(d.exl){const x=ex?.rep.find(x=>x.k===d.exl),k=x&&faltam().find(c=>parecido(x.r,c.nome));if(k){abC=k.id;ir('conferir');$('cv-'+k.id)?.closest('.cta').scrollIntoView({block:'center'})}else if(x){let q=naSerie(x.u.data,2);while(q<hoje())q=naSerie(q,2);const c={cartao:'dividas',casa:'casa',estudo:'outros',assina:'lazer'}[x.t]||'outros';abrir('gasto',null,{desc:x.r,valor:masc(-x.u.v),data:q,cat:cfg.cats.some(y=>y.id===c)?c:cfg.cats[0].id,pago:false});ed.dt=true}}
  if(d.dfeito||d.ddepois){const k=d.dfeito||d.ddepois,a=cfg.dd;marcaDica(k,d.dfeito?'f'+hoje():'d'+somaDias(hoje(),1)).then(()=>{render();toast(d.dfeito?'Feito. Um passo a menos.':'Certo, lembro amanhã.',async()=>{await gravaCfg({dd:a||{}});render()})})}
  novos(b,d,ir);
  const p=pendentes().find(x=>x.id===(d.rec||d.dif||d.ign));
  if(p){if(d.rec)grava('entradas/'+p.id,{valor:p.valor,data:p.data,desc:p.nome,em:Date.now()},'Valor somado ao dinheiro na conta.');
    if(d.ign)grava('entradas/'+p.id,{valor:0,data:p.data,desc:p.nome,ignorada:true,em:Date.now()},'Certo, nada mudou.');
    if(d.dif)abrir('entrada',{...p,novo:true,desc:p.nome})}
  if(d.rc!==undefined){rasc.cats.splice(Number(d.rc),1);sujo=true;vOrc()}
  if(b.id==='maisc'){rasc.cats.push({id:novoId(),nome:'',lim:0});sujo=true;vOrc();$('cn-'+(rasc.cats.length-1)).focus()}
});
/* ---------- telas de cartões, dívidas, fichas, relatórios, plano, juros e investimentos ---------- */
const pct=(x,c=1)=>x.toLocaleString('pt-BR',{minimumFractionDigits:c,maximumFractionDigits:c})+'%';
const dec=s=>{const v=parseFloat(String(s).replace(/\./g,m=>String(s).includes(',')?'':m).replace(',','.'));return v>=0&&v<1000?v:0};
const mesCurto=ym=>['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'][Number(ym.slice(5))-1];
const titulo=(t,s='')=>`<h2 class="tt" ${s?'style="margin-bottom:2px"':''}>${t}</h2>${s?`<p class="m" style="margin:0 2px 14px">${s}</p>`:''}`;
const voltar=(a='inicio',t='Início')=>`<button class="volta" data-ir="${a}">‹ ${t}</button>`;
const abertas=id=>gastos.filter(g=>!g.pagoEm&&g.cred===id).sort((a,b)=>a.data.localeCompare(b.data));
const contatos=c=>{const tel=String(c.tel||'').replace(/[^\d+]/g,'');return (c.tel||c.email?`<div class="ctt">${c.tel?`<a href="tel:${esc(tel)}"><b>Ligar</b>${esc(c.tel)}</a>`:''}${c.email?`<a href="mailto:${encodeURIComponent(c.email).replace('%40','@')}"><b>E-mail</b>${esc(c.email)}</a>`:''}</div>`:'')+(c.pix?`<div class="pix"><div><b>Pix, ${esc(c.pixTipo||'chave')}</b><br>${esc(c.pix)}${c.pixNome?`<br><span class="m">Recebe: ${esc(c.pixNome)}</span>`:''}</div><button class="p" type="button" data-copia="${esc(c.id)}">Copiar</button></div>`:'')};
/* Regra do cartão: sem atraso, com 20% ou mais do limite livre, sugere no máximo 20% do livre e nunca acima do dinheiro livre de hoje. */
function cartaoSit(c){
  const liv=(c.limite||0)-usado(c),f=abertas(c.id),resta=dinheiro().livre;
  if(!c.limite)return{liv,f,k:'rel',t:'Informe o limite',m:'Sem o limite, não dá para saber quanto está livre.'};
  if(f.some(g=>g.data<hoje()))return{liv,f,k:'pare',t:'Não use agora',m:'Há fatura em atraso.'};
  if(liv<c.limite*.2)return{liv,f,k:'rel',t:'Espere pagar a fatura',m:'Resta menos de 20% do limite.'};
  if(!temCaixa())return{liv,f,k:'rel',t:'Diga quanto tem na conta',m:'Sem isso, não dá para saber se cabe.'};
  const max=Math.floor(Math.min(liv*.2,resta)/1000)*1000;
  if(max<=0)return{liv,f,k:'rel',t:'Evite usar agora',m:'Você não tem dinheiro livre para pagar depois.'};
  return{liv,f,k:'ok',t:'Pode usar até '+fmt(max),max,m:'Sem atraso e cabe no dinheiro que você tem livre.'};
}
function vCartoes(){
  const l=credores.filter(c=>c.cartao).map(c=>({c,s:cartaoSit(c)})).sort((a,b)=>'ok rel pare'.indexOf(a.s.k)-'ok rel pare'.indexOf(b.s.k)||b.s.liv-a.s.liv);
  $('v-cartoes').innerHTML=titulo('Cartões',l.length?`Limite livre somado: ${fmt(soma(l,x=>Math.max(0,x.s.liv)))}. É crédito, não é dinheiro seu.`:'Onde você tem crédito e qual pode usar.')+(l.map(({c,s},i)=>{const g=s.f[0];return `<div class="card cartao"><div class="cc c${i%4}"><p class="row"><b>${esc(c.nome)}</b>${c.emp?'<span>empresa</span>':'<i class="chip" aria-hidden="true"></i>'}</p>${c.limite?`<div><p class="row" style="align-items:baseline"><span>Livre</span><b class="n">${fmt(s.liv)}</b></p><div class="lm"><u style="width:${Math.min(100,usado(c)*100/c.limite)}%"></u></div><span>Usou ${Math.round(usado(c)*100/c.limite)}% do limite</span></div>`:'<span>Limite não informado</span>'}</div><p class="selo ${s.k}">${s.t}</p>${det('c-'+esc(c.id),'Detalhes','',`<p class="m">${c.limite?`Usou ${fmt(usado(c))} de ${fmt(c.limite)}. `:''}${s.m}${g&&c.limite?` Pagando a fatura de ${fmt(g.valor)}, o livre vai para ${fmt(Math.min(c.limite,s.liv+g.valor))}.`:''}</p>${g?conta(g,hoje(),0):''}<div class="bts"><button data-dg="credores" data-id="${esc(c.id)}">${c.limite?'Atualizar limite':'Informar limite'}</button>${g?'':`<button data-fat="${esc(c.id)}">Lançar fatura</button>`}</div>`,!c.limite)}</div>`}).join('')||'<div class="card"><p>Cadastre um cartão com o limite e quanto já usou. O app mostra quanto está livre e se dá para usar.</p></div>')+'<button class="p" data-dg="credores" data-card="1" style="width:100%">Adicionar cartão</button>';
}
const segC=()=>titulo('Contas')+`<div class="seg t3">${[['dividas','Situação'],['gastos','Do mês'],['fichas','Contatos']].map(x=>`<button data-ir="${x[0]}" aria-pressed="${aba===x[0]}">${x[1]}</button>`).join('')}</div>`;
function vDividas(h){
  const ab=gastos.filter(g=>!g.pagoEm&&g.data<=somaDias(h,45)).sort((a,b)=>a.data.localeCompare(b.data));
  const gr=[['atraso','Em atraso'],['vencer',`Pendentes, vencem em até ${cfg.perto??3} dias`],['pagar','Pendentes']].map(([k,n])=>[k,n,ab.filter(g=>sit(g)[0]===k)]).concat([['pago','Pagas',pagasRec(h)]]);
  $('v-dividas').innerHTML=segC()+'<p class="m" style="margin:0 4px 12px">Pagou? Toque em Pendente ou Em atraso. Para desfazer, toque em Pago.</p>'+gr.map(([k,n,l])=>l.length?`<div class="gr3" style="--c:var(--${{atraso:'est',vencer:'neon',pagar:'av',pago:'cg'}[k]})">${det('d-'+k,`${n} (${l.length})`,fmt(soma(l)),(k==='pago'?'<p class="m">Dos últimos 45 dias. As outras estão em Do mês e no Histórico.</p>':'')+l.map((g,i)=>conta(g,h,i)).join(''),k!=='pagar')}</div>`:'').join('')+(ab.length?'':'<div class="card"><p>Nenhuma conta esperando pagamento.</p></div>')
  +`<div class="bts" style="margin:0 0 14px"><button class="p" data-parc="">Lançar parcelas de uma dívida</button></div><div class="bts" style="margin:0 0 14px"><button class="p" data-ir="plano">Plano para sair do vermelho</button><button class="p" data-ir="juros">Calcular juros</button></div>`;
}
function vFichas(){const td=soma(credores,deve);$('v-fichas').innerHTML=segC()+'<div class="card"><h2>Quem eu devo</h2>'+`<p class="m">Telefone, e-mail, Pix e propostas.${td?` Total devido: ${fmt(td)}.`:''}</p>${[...credores].sort((a,b)=>deve(b)-deve(a)||a.nome.localeCompare(b.nome)).map((c,i)=>`<button class="l li ${i?'':'f'}" style="width:100%" data-ficha="${esc(c.id)}">${ico(c.cartao?'dividas':'',c.nome)}<span style="flex:1"><b>${esc(c.nome)}</b><span class="m">${[deve(c)?'Deve '+fmt(deve(c)):'',c.pix?'Pix salvo':'',c.tel||c.email?'contato salvo':'',c.emp?'empresa':''].filter(Boolean).join(', ')||'Toque para completar'}</span></span><span aria-hidden="true">›</span></button>`).join('')}<div class="bts"><button data-dg="credores">Nova ficha</button></div>`+'</div>'}

/* Taxa mensal de um parcelamento: juro que iguala o valor de hoje às parcelas, com a primeira em 30 dias. */
function taxa(v,n,p){if(!(v>0&&n>0&&p>0)||n*p<=v)return 0;let a=0,b=20;for(let i=0;i<200;i++){const r=(a+b)/2,pv=p*(1-(1+r)**-n)/r;pv>v?a=r:b=r}return (a+b)/2}
const conta2=p=>({tot:(p.entrada||0)+(p.n||0)*(p.parcela||0)});
function vFicha(h){
  const c=cred(fid);if(!c){aba='dividas';return render()}
  const d=deve(c),ab=abertas(c.id).slice(0,4),pr=(c.propostas||[]).map(p=>({...p,...conta2(p)})),mt=Math.min(...pr.map(p=>p.tot));
  $('v-ficha').innerHTML=voltar(de,{inicio:'Início',cartoes:'Cartões',plano:'Plano'}[de]||'Contas')+titulo(esc(c.nome),c.emp?'Dívida da empresa':'')+`<div class="card"><p>Total da dívida</p><p class="n" style="font-size:25px">${c.total?fmt(d):'Não informado'}</p><p class="m">${c.juros?`Juros de ${pct(c.juros,2)} ao mês. São cerca de ${fmt(Math.round(d*c.juros/100))} por mês.`:'Informe os juros para entrar no plano com precisão.'}</p>${contatos(c)||'<p class="m" style="margin-top:8px">Sem contato nem Pix salvos.</p>'}<div class="bts"><button class="p" data-dg="credores" data-id="${esc(c.id)}">Editar ficha</button><button data-parc="${esc(c.id)}">Lançar parcelas</button></div></div>${serieFicha(c,h)}${ab.length?`<div class="card"><h2>Contas em aberto</h2>${ab.map((g,i)=>conta(g,h,i)).join('')}</div>`:''}
  <div class="card"><h2>Propostas de negociação</h2><p class="m">Anote o que a instituição ofereceu para comparar.</p>${pr.map(p=>{const j=taxa(d-(p.entrada||0),p.n,p.parcela),cabe=cfg.plano?p.parcela<=cfg.plano&&(p.entrada||0)<=Math.max(cfg.plano,caixa()):null;return `<div class="cta"><h3>${esc(p.desc||'Proposta')}${pr.length>1&&p.tot===mt?' <span class="m">(menor total)</span>':''}</h3><p>${p.entrada?fmt(p.entrada)+(p.n?' de entrada, mais ':' à vista'):''}${p.n?`${Number(p.n)} vezes de ${fmt(p.parcela)}`:''}</p><p><b>Total ${fmt(p.tot)}</b>${d?p.tot>d?`, ${fmt(p.tot-d)} a mais que a dívida${j?` (${pct(j*100,2)} ao mês)`:''}`:p.tot<d?`, desconto de ${fmt(d-p.tot)}`:'':''}</p>${cabe===null?'':`<p class="${cabe?'m':'venc'}">${cabe?'Cabe no valor mensal do seu plano.':'Não cabe no valor mensal do seu plano.'}</p>`}<div class="bts"><button class="x" data-xp="${esc(p.id)}">Remover</button></div></div>`}).join('')}<div class="bts"><button data-dg="proposta" data-id="${esc(c.id)}">Adicionar proposta</button></div></div>`;
}
/* Parcelas de uma dívida que já está em andamento: digitadas uma a uma, todas iguais ou trazidas em uma lista. */
const MAXP=600,seNome=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const lote=async l=>{if(db.lote)return db.lote(l);for(const[p,d]of l)d?await db.doc(p).set(d):await db.doc(p).delete()};
const dataOk=d=>ehData(d)&&Number(d.slice(8))<=diasNo(d.slice(0,7))&&Number(d.slice(5,7))>=1&&Number(d.slice(5,7))<=12;
const novaPc=x=>({cid:'',nome:'',cat:'',emp:false,de:0,n:1,data:'',modo:'i',valor:0,est:false,l:null,velhos:{},paga:{},cola:false,txt:'',erro:'',...x});
let pc=novaPc();
/* Uma parcela por linha: número, data completa, valor e OK se já foi paga. Linha que não dá para ler é apontada, nunca adivinhada. */
function lerLista(t,ini=0){
  const r={l:[],nome:'',cat:'',de:0,est:false,fat:false},ruim=[];
  String(t).split(/\r?\n/).forEach((s,i)=>{
    s=s.replace(/[;|\t]/g,' ').replace(/\u00a0/g,' ').trim();let m;if(m=s.match(/^#\s*(empresa|assunto|[uú]ltima)\s*:\s*(\S+)$/i)){if(/^[uú]/i.test(m[1]))r.ult=/sim/i.test(m[2]);else if(/^e/i.test(m[1]))r.emp=/sim/i.test(m[2]);else if(Object.hasOwn(TIPOS,m[2]))r.assunto=m[2];return}if(!s||/^#/.test(s))return;
    if(m=s.match(/^(d[ií]vida|tipo|total de parcelas|valores|faturas)\s*:\s*(.+)$/i)){const k=seNome(m[1]);if(k==='divida')r.nome=m[2].slice(0,80);if(k==='tipo')r.cat=cfg.cats.find(c=>seNome(c.nome)===seNome(m[2]))?.id||'';if(k==='total de parcelas')r.de=Number(m[2])||0;if(k==='valores')r.est=/estimad/i.test(m[2]);if(k==='faturas')r.fat=/sim/i.test(m[2]);return}
    m=s.match(/^(?:(\d{1,3})(?:\s*(?:[.)ªº-]|de \d{1,3}|\/\d{1,3}))?\s+)?(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(?:R\$\s*)?(\d{1,3}(?:\.\d{3})+,\d\d|\d+,\d\d|\d+)(?:\s+(ok|pag[oa]|estimad[oa]))?$/i);
    const d=m?`${m[4]}-${m[3].padStart(2,'0')}-${m[2].padStart(2,'0')}`:'',v=m?(m[5].includes(',')?cent(m[5]):Number(m[5])*100):0;
    if(!m||!dataOk(d)||!v)return ruim.push(ini+i+1);
    r.l.push({n:Number(m[1])||0,data:d,valor:v,pago:/^(ok|p)/i.test(m[6]||''),est:/^e/i.test(m[6]||'')});
  });
  if(ruim.length)throw`Não entendi ${ruim.length===1?'a linha '+ruim[0]:'as linhas '+ruim.slice(0,8).join(', ')+(ruim.length>8?' e outras':'')}. Use a data completa e o valor, como 25/01/2027 350,00.`;
  if(!r.l.length)throw'Não encontrei nenhuma parcela.';if(r.l.length>MAXP)throw`O máximo é ${MAXP} parcelas por vez.`;
  r.l.sort((a,b)=>a.data.localeCompare(b.data)||a.n-b.n);
  r.solta=!r.de&&r.l.some(x=>!x.n);if(r.l.some(x=>!x.n))r.l.forEach((x,i)=>x.n=i+1);
  if(new Set(r.l.map(x=>x.n)).size<r.l.length)throw'Há parcelas com o mesmo número na lista.';
  r.de=Math.max(r.de,...r.l.map(x=>x.n));return r;
}
const linhasPc=()=>{const q=Math.min(MAXP,Math.max(0,pc.de-pc.n+1));return Array.from({length:q},(_,i)=>{const n=pc.n+i,o=pc.v?.[n]||{};return{n,data:o.data||(dataOk(pc.data)?naSerie(pc.data,i+1):''),valor:pc.modo==='i'?pc.valor:o.valor??0,pago:false}})};
const listaPc=()=>pc.l||linhasPc();
/* O que o app já tem e pode ser a mesma dívida. Mesmo nome ou mesma ficha: trocar. Só parecido: perguntar. */
const COMUNS='cartao credito emprestimo banco fatura conta contas parcela parcelas acordo financiamento celular internet loja empresa limite compra mensal para pessoa'.split(' ');
const palavras=t=>seNome(t).split(/[^a-z0-9]+/).filter(w=>w.length>3&&!COMUNS.includes(w));
function velhosPc(){
  const c=cred(pc.cid),nm=seNome(c?.nome||pc.nome),pal=palavras(nm),g={};
  for(const x of gastos){const ds=seNome(x.desc),ig=(pc.cid&&x.cred===pc.cid)||(nm&&ds===nm);if(!ig&&!palavras(ds).some(w=>pal.includes(w)))continue;const k=x.grupo||x.id;(g[k]??={k,l:[],ig:true}).l.push(x);if(!ig)g[k].ig=false}
  return Object.values(g).filter(x=>x.l.some(y=>!y.pagoEm)||(x.ig&&pc.l)).map(x=>({...x,l:x.l.sort((a,b)=>a.data.localeCompare(b.data)),sim:pc.velhos[x.k]??x.ig}));
}
/* Pagamento que já está no app: fica na parcela com vencimento mais perto do dia em que foi pago. */
function pagosPc(vs,l){
  const us=new Set(),r=[];
  for(const g of vs.filter(v=>v.sim).flatMap(v=>v.l).filter(g=>g.pagoEm)){
    const op=l.map(x=>({x,d:Math.abs(dias(x.data,g.pagoEm))})).filter(o=>o.d<=75||x75(o.x,g)).sort((a,b)=>a.d-b.d).map(o=>o.x),e=pc.paga[g.id],a=e===undefined?op.find(x=>!us.has(x.n))?.n||0:e;
    if(a)us.add(a);r.push({g,op:op.sort((a,b)=>a.data.localeCompare(b.data)),a});
  }
  return r;
}
const ligadas=l=>new Set(pagosPc(velhosPc(),l).map(x=>x.a).filter(Boolean));
const x75=(x,g)=>x.data.slice(0,7)===g.data.slice(0,7);
const rotN=(x,de)=>`${x.n} de ${de}`;
function vParcelas(h=hoje()){
  if(pc.varias)return vVarias();
  const l=listaPc(),imp=!!pc.l,vs=velhosPc(),pg=pagosPc(vs,l),marca=(at,v,t)=>`<label style="display:flex;gap:12px;align-items:center;min-height:44px;font-weight:400"><input type="checkbox" ${at} style="width:24px;min-height:24px;margin:0;flex:none;accent-color:var(--p)" ${v?'checked':''}><span>${t}</span></label>`;
  const div=`<label>Qual é a dívida?<select id="p-cid"><option value="">Outra, vou escrever o nome</option>${[...credores].sort((a,b)=>a.nome.localeCompare(b.nome)).map(c=>`<option value="${esc(c.id)}" ${pc.cid===c.id?'selected':''}>${esc(c.nome)}</option>`).join('')}</select></label>${pc.cid?'':`<label>Nome da dívida<input id="p-nome" maxlength="80" autocomplete="off" placeholder="Ex.: Acordo Nubank" value="${esc(pc.nome)}"></label>`}<label>Qual é o tipo?<select id="p-cat">${cfg.cats.map(c=>`<option value="${esc(c.id)}" ${(pc.cat||catPc())===c.id?'selected':''}>${esc(c.nome)}</option>`).join('')}</select></label>`;
  let o=voltar(pc.volta||'dividas','Voltar')+titulo('Parcelas de uma dívida',imp?'Confira a lista antes de guardar.':'Para o que já está parcelado e ainda falta pagar.');
  if(pc.cola&&pc.meus)return $('v-parcelas').innerHTML=voltar('inicio','Voltar')+titulo('Colocar meus dados')+`<div class="card fm"><label>Toque no espaço abaixo e escolha Colar<textarea id="p-txt" rows="6" style="width:100%" placeholder="Cole aqui o texto que você copiou">${esc(pc.txt)}</textarea></label><p id="p-erro" class="venc" role="alert">${esc(pc.erro)}</p><button class="p" data-pc="ler" style="min-height:54px">Continuar</button><button data-pc="arquivo">Usar um arquivo</button></div>`;
  if(pc.cola)return $('v-parcelas').innerHTML=o+`<div class="card fm"><label>Cole a lista aqui<textarea id="p-txt" rows="7" style="width:100%" placeholder="25/01/2027 350,00&#10;25/02/2027 410,00">${esc(pc.txt)}</textarea></label><p class="m">Uma parcela por linha: data completa e valor. Escreva OK no fim da linha se já pagou.</p><p id="p-erro" class="venc" role="alert">${esc(pc.erro)}</p><button class="p" data-pc="ler">Continuar</button><button data-pc="nova">Voltar</button></div>`;
  if(!imp)o+=`<div class="card"><h2>Já tem uma lista?</h2><p class="m">Traga todas de uma vez, sem digitar.</p><div class="bts"><button data-pc="colar">Colar lista</button><button data-pc="arquivo">Escolher arquivo</button></div></div>`;
  o+=`<div class="card fm">${div}${imp?'':`<div class="g2"><label>Quantas são no total?<input id="p-de" type="number" inputmode="numeric" min="1" max="${MAXP}" placeholder="Ex.: 12" value="${pc.de||''}"></label><label>Qual é a próxima?<input id="p-n" type="number" inputmode="numeric" min="1" max="${MAXP}" placeholder="Ex.: 5" value="${pc.n||''}"></label></div><label>Quando vence a próxima?<input id="p-data" type="date" value="${esc(pc.data)}"></label><div><p class="q">O valor é sempre o mesmo?</p><div class="seg"><button type="button" data-pc="i" aria-pressed="${pc.modo==='i'}">Sim, iguais</button><button type="button" data-pc="v" aria-pressed="${pc.modo==='v'}">Não, variam</button></div></div>${pc.modo==='i'?`<label>Valor de cada parcela<input id="p-valor" inputmode="numeric" autocomplete="off" placeholder="0,00" value="${masc(pc.valor)}"></label>`:''}`}${marca('id="p-est"',pc.est,'Os valores futuros são estimados e podem mudar')}</div>`;
  if(!imp&&pc.modo==='v')o+=`<div class="card"><h2>Cada parcela</h2>${l.length?`<p class="m">Confira a data e digite o valor de cada uma.</p>${l.map(x=>`<div class="cta"><b>Parcela ${rotN(x,pc.de)}</b><div class="g2" style="margin-top:8px"><label>Vence em<input type="date" data-pd="${x.n}" value="${x.data}"></label><label>Valor<input data-pv="${x.n}" inputmode="numeric" autocomplete="off" placeholder="0,00" value="${masc(x.valor)}"></label></div></div>`).join('')}`:'<p class="m">Diga quantas são no total e qual é a próxima.</p>'}</div>`;
  if(imp){const lg=ligadas(l),ok=l.filter(x=>x.pago||lg.has(x.n)),ab=l.filter(x=>!ok.includes(x)),at=l.filter(x=>x.data<h&&!lg.has(x.n)&&(!x.pago||x.eu));
    o+=`<div class="card"><h2>${l.length===1?'1 parcela':l.length+' parcelas'} na lista</h2><div class="ct3" style="margin-top:8px"><p><span>Já pagas</span><b class="n">${ok.length}</b></p><p><span>Falta pagar</span><b class="n">${ab.length}</b></p>${ab.length?`<p><span>De ${curto(ab[0].data)} a ${curto(ab.at(-1).data)}</span><b class="n">${fmt(soma(ab))}</b></p>`:''}</div>${det('p-lista','Ver todas as parcelas','',l.map((x,i)=>`<div class="li ${i?'':'f'}"><span style="flex:1"><b>${curto(x.data)}</b><span class="m">Parcela ${rotN(x,pc.de)}${x.pago?', paga':''}</span></span><b class="n">${fmt(x.valor)}</b></div>`).join(''))}</div>`;
    if(at.length)o+=`<div class="card"><h2>Venceram e estão sem OK</h2><p class="m">Marque as que você já pagou. As outras entram em atraso.</p>${at.map(x=>marca(`data-pok="${x.n}"`,x.pago,`<b>${curto(x.data)}</b>, ${fmt(x.valor)}`)).join('')}</div>`}
  if(vs.length)o+=`<div class="card"><h2>O app já tem lançamentos parecidos</h2><p class="m">Marque os que são desta mesma dívida. As parcelas novas entram no lugar, para não contar duas vezes.</p>${vs.map(v=>marca(`data-pvelho="${esc(v.k)}"`,v.sim,`<b>${esc(v.l[0].desc||nomeCat(v.l[0].cat))}</b><br>${v.l.length===1?'1 lançamento':v.l.length+' lançamentos'} de ${fmt(v.l[0].valor)}, ${v.l.length===1?'em '+curto(v.l[0].data):`de ${curto(v.l[0].data)} a ${curto(v.l.at(-1).data)}`}`)).join('')}${pg.map(x=>`<label style="margin-top:12px">Você pagou ${fmt(x.g.valor)} em ${curto(x.g.pagoEm)}. Foi qual parcela?<select data-ppg="${esc(x.g.id)}">${x.op.map(y=>`<option value="${y.n}" ${y.n===x.a?'selected':''}>Vencimento ${curto(y.data)}</option>`).join('')}<option value="0" ${x.a?'':'selected'}>Nenhuma, guardar separado</option></select></label>`).join('')}</div>`;
  $('v-parcelas').innerHTML=o+`<div class="card"><p id="p-res" aria-live="polite"></p><p id="p-erro" class="venc" role="alert">${esc(pc.erro)}</p><div class="bts"><button class="p" data-pc="salvar" style="width:100%;min-height:54px">Guardar parcelas</button>${imp?'<button data-pc="nova">Cancelar</button>':''}</div></div>`;resPc();
}
const catPc=()=>{const g=gastos.find(g=>g.cred===pc.cid&&pc.cid);return g?.cat||(cfg.cats.some(c=>c.id==='dividas')?'dividas':cfg.cats[0].id)};
function resPc(){veja(()=>{
  const e=$('p-res');if(!e)return;const l=listaPc(),lg=ligadas(l),ab=l.filter(x=>!x.pago&&!lg.has(x.n)),h=hoje(),at=ab.filter(x=>x.data<h).length;
  if(!l.length||!l[0].data){e.textContent='Preencha acima para ver o resumo.';return}
  const cx=cfg.inicio?l.filter(x=>x.pago&&!lg.has(x.n)&&x.data>=cfg.inicio):[];
  e.innerHTML=(ab.length?`${ab.length===1?'Falta 1 parcela':`Faltam ${ab.length} parcelas`}, ${ab.length===1?'em '+curto(ab[0].data):`de ${curto(ab[0].data)} a ${curto(ab.at(-1).data)}`}. Total de <b>${fmt(soma(ab))}</b>${pc.est?', em valores estimados':''}.`:'Todas estão pagas.')+(at?` <span class="venc">${at===1?'1 já venceu e aparece':at+' já venceram e aparecem'} em atraso.</span>`:'')+(cx.length?` ${cx.length===1?'1 paga':cx.length+' pagas'} depois de ${curto(cfg.inicio)} ${cx.length===1?'sai':'saem'} do dinheiro em caixa.`:'');
})}
/* O celular pode tratar o código como link: muda maiúsculas do começo, troca sinais por %XX ou junta outro texto. O código tem conferência própria, então só abre se estiver inteiro. */
const reCod=/dftv1\s*(?::|%3a)/i,soCod=t=>/^\S*[A-Za-z0-9+/=_-]{120,}/.test(String(t).trim());
const abreCod=async t=>{let s=String(t);if(!reCod.test(s)){if(soCod(s))throw'O texto veio sem o começo. Volte à página Copiar meus dados, toque em Copiar e cole de novo.';return t}
  s=s.replace(/%([0-9a-f]{2})/gi,(_,h)=>String.fromCharCode(parseInt(h,16)));s=s.slice(s.search(reCod)).replace(/^dftv1\s*:/i,'').replace(/:\s*fim[\s\S]*$/i,'').replace(/-/g,'+').replace(/_/g,'/');
  for(const c of[s,s.trim().replace(/ /g,'+')])try{const b=Uint8Array.from(atob(c.replace(/[^A-Za-z0-9+/]/g,'')),c=>c.charCodeAt(0));return await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'))).text()}catch{}
  throw'O texto chegou incompleto ou mudado. Apague tudo daqui, volte à página Copiar meus dados, toque em Copiar e cole de novo.'};
const ehLista=t=>reCod.test(t)||/^\s*d[ií]vida\s*:/im.test(t);
async function meusDados(){let t='';try{t=await navigator.clipboard.readText()}catch{}pc=novaPc({volta:'inicio'});aba='parcelas';render();if(ehLista(t))return trazLista(t);pc.cola=true;pc.meus=true;vParcelas();scrollTo(0,0)}
async function trazLista(t){try{t=await abreCod(t);if(/^\s*(vale|pagamento|saldo em .*)\s*:/im.test(t)||(t.match(/^\s*d[ií]vida\s*:/gim)||[]).length>1){pc=novaPc({varias:lerVarias(t),volta:pc.volta});vParcelas();return scrollTo(0,0)}const r=lerLista(t),c=credores.find(c=>seNome(c.nome)===seNome(r.nome)&&r.nome);pc=novaPc({l:r.l,de:r.de,est:r.est,nome:r.nome||pc.nome,cid:c?.id||(r.nome?'':pc.cid),cat:r.cat||pc.cat,volta:pc.volta})}catch(e){pc.cola=true;pc.txt=t.length>5e4?'':t;pc.erro=typeof e==='string'?e:'Não consegui ler a lista.'}vParcelas();scrollTo(0,0)}
function acaoPc(a){
  if(a==='i'||a==='v'){if(a==='v'&&pc.modo==='i'&&pc.valor){pc.v={};for(const x of linhasPc())pc.v[x.n]={valor:x.valor}}pc.modo=a}
  if(a==='colar'){pc.cola=true;pc.erro=''}
  if(a==='nova')pc=novaPc({volta:pc.volta});
  if(a==='ler')return trazLista($('p-txt').value);
  if(a==='arquivo'){const i=document.createElement('input');i.type='file';i.accept='.txt,.csv,text/plain,text/csv';i.onchange=async()=>{const f=i.files[0];if(!f)return;if(f.size>5e5)return toast('Este arquivo é grande demais para ser uma lista de parcelas.');trazLista(await f.text())};return i.click()}
  if(a==='salvar')return pc.varias?salvarVarias():salvarPc();
  vParcelas();
}
async function salvarPc(){
  if(salvando)return;const er=t=>{pc.erro=t;$('p-erro').textContent=t},l=listaPc(),c=cred(pc.cid),nome=c?.nome||pc.nome.trim();
  if(!nome)return er('Escreva o nome da dívida.');
  if(!pc.l){if(!pc.de||!pc.n||pc.n>pc.de)return er('Confira o total de parcelas e qual é a próxima.');if(pc.de>MAXP)return er(`O máximo é ${MAXP} parcelas.`);if(!dataOk(pc.data)&&pc.modo==='i')return er('Escolha quando vence a próxima, com dia, mês e ano.')}
  const f=l.find(x=>!dataOk(x.data)||!x.valor);if(f)return er(pc.modo==='i'&&!pc.l?'Informe o valor da parcela.':`Falta a data ou o valor da parcela ${f.n}.`);
  const igual=credores.find(x=>seNome(x.nome)===seNome(nome)),cid=c?.id||igual?.id||novoId(),g='p-'+novoId(),cat=pc.cat||catPc(),emp=!!(c||igual)?.emp,vs=velhosPc().filter(v=>v.sim),pg=pagosPc(vs,l),lim=(cfg.inicio||hoje()).slice(0,7),h=hoje();
  if(new Set(pg.filter(x=>x.a).map(x=>x.a)).size<pg.filter(x=>x.a).length)return er('Dois pagamentos foram ligados à mesma parcela.');
  const novos=l.map(x=>{const p=pg.find(y=>y.a===x.n)?.g,em=p?p.pagoEm:x.pago?(x.data>h?h:x.data):null;return{id:g+'-'+x.n,valor:p?p.valor:x.valor,data:x.data,desc:nome,cat,cred:cid,emp,pagoEm:em,pagoTs:p?.pagoTs||0,em:Date.now(),grupo:g,n:x.n,de:pc.de,...((pc.est||x.est)&&!em?{est:true}:{}),...(em&&em.slice(0,7)<lim?{hist:true}:{})}});
  const sai=vs.flatMap(v=>v.l).filter(x=>!pg.some(y=>y.g.id===x.id&&!y.a)),cr=c||igual?[]:[['credores/'+cid,{nome,emp:false,cartao:/^cart[aã]o/i.test(nome)}]];
  salvando=true;
  try{await lote([...sai.map(x=>['gastos/'+x.id,null]),...cr,...novos.map(x=>['gastos/'+x.id,corpo(x)])]);
    const volta=pc;fid=cid;de='dividas';aba='ficha';abertos={};pc=novaPc();scrollTo(0,0);
    toast(novos.length===1?'Pronto, 1 parcela guardada.':`Pronto, ${novos.length} parcelas guardadas.`,async()=>{await lote([...novos.map(x=>['gastos/'+x.id,null]),...cr.map(x=>[x[0],null]),...sai.map(x=>['gastos/'+x.id,corpo(x)])]);pc=volta;aba='parcelas';render();toast('Desfeito.')});
  }catch(e){er(msgErro(e))}
  salvando=false;render();
}
/* Arquivo com várias dívidas e a renda. Só mexe no mês de cada conta da lista: o que já foi pago e os outros meses ficam como estão. */
function lerVarias(t){
  const L=String(t).split(/\r?\n/),b=[],R={},X={},N=[],Z=[];let at=null,S=null,DD=0,DZ=null;const F=[],P=[],G=[];
  L.forEach((s,i)=>{const m=s.trim().match(/^(vale|pagamento)\s*:\s*(?:R\$\s*)?(\d{1,3}(?:\.\d{3})*,\d\d|\d+,\d\d)\s+dia\s+(\d{1,2})$/i),D='(\\d{2})/(\\d{2})/(\\d{4})\\s*:\\s*(-?)\\s*(\\d{1,3}(?:\\.\\d{3})*,\\d\\d|\\d+,\\d\\d)$',e=s.trim().match(new RegExp('^(vale|pagamento|saldo) em '+D,'i'));let f;
    if(e){const d=`${e[4]}-${e[3]}-${e[2]}`,v=cent(e[6]);if(!dataOk(d))throw`Confira a data da linha ${i+1}.`;if(/saldo/i.test(e[1]))S={d,v:e[5]?-v:v};else X[(/vale/i.test(e[1])?'vale-':'pag-')+d.slice(0,7)]=v;return}
    if(f=s.trim().match(/^#\s*passo\s*:\s*(\d{2})\/(\d{2})\/(\d{4})(?:\s+até\s+(\d{2})\/(\d{2})\/(\d{4}))?\s*\|([^|]+)\|([^|]+)(?:\|(.+))?$/i)){const de=`${f[3]}-${f[2]}-${f[1]}`,ate=f[4]?`${f[6]}-${f[5]}-${f[4]}`:'';if(!dataOk(de)||(ate&&!dataOk(ate)))throw`Confira a data da linha ${i+1}.`;P.push({k:'m:'+seNome(f[7].trim()).slice(0,60),de,ate,t:f[7].trim().slice(0,90),x:f[8].trim().slice(0,500),...(f[9]?{m:f[9].trim().slice(0,700)}:{})});return}
    if(f=s.trim().match(/^#\s*negociar( \(empresa\))?\s*:\s*([^|]+)\|\s*(\d{1,3}(?:\.\d{3})*,\d\d)$/i)){G.push({nome:f[2].trim().slice(0,80),emp:!!f[1],total:cent(f[3])});return}
    if(f=s.trim().match(/^#\s*d[ií]zimo\s*:\s*([\d.]+,\d\d) no vale e ([\d.]+,\d\d) no pagamento a partir de (\d{2})\/(\d{2})\/(\d{4})$/i)){DZ={...DZ,vale:cent(f[1]),pag:cent(f[2]),de:`${f[5]}-${f[4]}-${f[3]}`};return}
    if(f=s.trim().match(/^#\s*d[ií]zimo em (\d{2})\/(\d{2})\/(\d{4})\s*:\s*([\d.]+,\d\d) no vale e ([\d.]+,\d\d) no pagamento$/i)){DZ={...DZ,[`vale-${f[3]}-${f[2]}`]:cent(f[4]),[`pag-${f[3]}-${f[2]}`]:cent(f[5])};return}
    if(f=s.trim().match(/^#\s*j[aá] na fatura\s*:\s*([^|]+)\|\s*([\d.]+,\d\d)(?:\s*\|\s*(\d{1,2}))?$/i)){F.push({n:f[1].trim().slice(0,60),v:cent(f[2]),c:Number(f[3])||1});return}
    if(f=s.trim().match(/^#\s*dia a dia\s*:\s*(\d{1,3}(?:\.\d{3})*,\d\d)$/i)){DD=cent(f[1]);return}
    if(f=s.trim().match(/^#?\s*j[aá] resolvido\s*:\s*(.+)$/i)){Z.push(seNome(f[1]));return}
    if(f=s.trim().match(/^falta o valor\s*:\s*(.+)$/i)){N.push({nome:f[1].slice(0,80)});return}
    /* Valor conhecido sem vencimento no print: fica esperando a data, sem adivinhar. */
    if(f=s.trim().match(/^falta a data( \(empresa\))?\s*:\s*([^|]+)\|\s*(\d{1,3}(?:\.\d{3})*,\d\d)\s*(?:\|\s*(.+))?$/i)){N.push({nome:f[2].trim().slice(0,80),emp:!!f[1],sug:cent(f[3]),info:(f[4]||'').slice(0,160)});return}
    if(m&&Number(m[3])>=1&&Number(m[3])<=31){const v=/vale/i.test(m[1]);R[v?'vale':'pag']=cent(m[2]);R[v?'dVale':'dPag']=Number(m[3]);return}
    if(/^\s*(vale|pagamento|saldo)( em .*)?:/i.test(s))throw`Não entendi a linha ${i+1}. Escreva como Vale: 1.000,00 dia 15.`;
    if(/^\s*d[ií]vida\s*:/i.test(s)){at={ini:i,l:[]};b.push(at)}
    if(at)at.l.push(s);else if(s.trim()&&!/^\s*#/.test(s))throw`Não entendi a linha ${i+1}.`});
  return{b:b.map(x=>{const r=lerLista(x.l.join('\n'),x.ini);return{...r,fat:r.fat||r.solta,sim:true,par:{}}}),R:Object.keys(R).length?R:null,simR:true,X,S,Z,DD,DZ,F,P,G,simS:true,N:N.filter(n=>n.sug?!conferir.some(c=>c.feito&&seNome(c.nome)===seNome(n.nome)):![...conferir,...credores].some(c=>parecido(n.nome,c.nome)))};
}
const parecido=(a,b)=>{const p=seNome(a).split(/[^a-z0-9]+/).filter(w=>w.length>1&&!COMUNS.includes(w)&&!['de','do','da','ou'].includes(w));return seNome(b).split(/[^a-z0-9]+/).some(w=>p.includes(w))};
function planoB(b){ /* o que entra, o que sai e o que fica para uma dívida da lista */
  const nm=seNome(b.nome),c=credores.find(c=>seNome(c.nome)===nm),k=conferir.find(x=>seNome(x.nome)===nm),pal=palavras(nm),ig=[],par=[];
  for(const g of gastos){if((c&&g.cred===c.id)||seNome(g.desc)===nm)ig.push(g);else if(palavras(g.desc).some(w=>pal.includes(w))&&b.l.some(x=>x.data.slice(0,7)===g.data.slice(0,7))&&!pc.varias.b.some(o=>o!==b&&seNome(o.nome)===seNome(g.desc)))par.push(g)}
  const marc=g=>b.par[g.id]??b.l.some(x=>x.data===g.data&&x.valor===g.valor),j=[...ig,...par.filter(marc)],mes=(x,g)=>x.data.slice(0,7)===g.data.slice(0,7);
  /* Pagamento marcado no mês errado: a lista diz que a parcela mais perto do dia do pagamento é a paga. */
  const mv=new Map();for(const g of j.filter(g=>g.pagoEm)){const x=b.l.find(x=>mes(x,g)),y=b.l.reduce((m,k)=>!m||Math.abs(dias(k.data,g.pagoEm))<Math.abs(dias(m.data,g.pagoEm))?k:m,null);if(x&&!x.pago&&y&&y!==x&&y.pago&&!mv.has(y))mv.set(y,g)}
  const vai=[...mv.values()],entra=b.l.filter(x=>!j.some(g=>g.pagoEm&&!vai.includes(g)&&mes(x,g))),u=b.l.at(-1),fim=b.ult||(!b.fat&&u.n===b.de&&b.de>1);
  const sai=j.filter(g=>!g.pagoEm&&(b.l.some(x=>mes(x,g))||(fim&&g.data>u.data)));
  return{c,k,par,marc,entra,sai:[...sai,...vai],mv};
}
function vVarias(){
  const V=pc.varias,h=hoje(),mk=(at,v,t)=>`<label style="display:flex;gap:12px;align-items:center;min-height:44px"><input type="checkbox" ${at} style="width:24px;min-height:24px;margin:0;flex:none;accent-color:var(--p)" ${v?'checked':''}><span>${t}</span></label>`;
  let o='',dv=0;
  if(V.S)o+=`<div class="card">${mk('id="v-saldo"',V.simS,'Quanto você tem na conta')}<div class="li"><span style="flex:1"><b>Saldo em ${curto(V.S.d)}</b><span class="m">No app agora: ${temCaixa()?fmt(caixa()):'não informado'}</span></span><b class="n ${V.S.v<0?'neg':'pos'}">${fmt(V.S.v)}</b></div></div>`;
  if(V.R){const R=V.R;o+=`<div class="card">${mk('id="v-renda"',V.simR,'Quanto você recebe')}${[['vale','Vale','dVale',15],['pag','Pagamento','dPag',30]].filter(x=>R[x[0]]).map(x=>`<div class="li"><span style="flex:1"><b>${x[1]}, dia ${R[x[2]]}</b><span class="m">No app agora: ${fmt(cfg[x[0]])}, dia ${Number(cfg[x[2]])||x[3]}</span></span><b class="n">${fmt(R[x[0]])}</b></div>`).join('')}${Object.entries(V.X).map(([k,v])=>`<div class="li"><span style="flex:1"><b>${k.startsWith('vale')?'Vale':'Pagamento'}, só em ${mesAno(k.slice(-7)+'-01')}</b></span><b class="n">${fmt(v)}</b></div>`).join('')}${V.DZ?`<div class="li"><span style="flex:1"><b>Dízimo, por mês</b><span class="m">${fmt(V.DZ.vale)} no vale e ${fmt(V.DZ.pag)} no pagamento, a partir de ${curto(V.DZ.de)}</span></span><b class="n">${fmt(V.DZ.vale+V.DZ.pag)}</b></div>`:''}${V.DD?`<div class="li"><span style="flex:1"><b>Separar para o dia a dia</b><span class="m">Mercado, transporte e remédios, por mês. Dá para mudar em Limites.</span></span><b class="n">${fmt(V.DD)}</b></div>`:''}</div>`}
  V.b.forEach((b,i)=>{const p=planoB(b),tr=p.sai.length;
    o+=`<div class="card">${mk(`data-vb="${i}"`,b.sim,`<b>${esc(b.nome)}</b>`)}${b.l.length>8?`<p>${b.l.filter(x=>x.pago).length} pagas e ${b.l.filter(x=>!x.pago).length} a pagar, até ${curto(b.l.at(-1).data)}.</p>`:''}${[...p.mv].map(([y,g])=>`<p class="m">Seu pagamento de ${fmt(g.valor)} em ${curto(g.pagoEm)} fica no vencimento de ${curto(y.data)}.</p>`).join('')}${(b.l.length>8?b.l.filter(x=>!x.pago).slice(0,3):b.l).map(x=>`<div class="li"><span style="flex:1"><b>${curto(x.data)}</b><span class="m">${[b.fat||b.de<2?'':`Parcela ${x.n} de ${b.de}`,x.est||b.est?'valor estimado':'',p.entra.includes(x)?x.data<h&&!x.pago?'em atraso':'':'já está paga no app, não muda'].filter(Boolean).join(', ')}</span></span><b class="n">${fmt(x.valor)}</b></div>`).join('')}${b.sim&&tr?`<p class="m" style="margin-top:8px">Troca ${tr===1?'1 lançamento que já estava':tr+' lançamentos que já estavam'} no app, para não contar duas vezes.</p>`:''}${b.sim&&p.par.length&&++dv?`<p style="margin-top:12px"><b>Algum destes é a mesma conta?</b></p><p class="m">Marque para trocar pelo da lista.</p>${p.par.map(g=>mk(`data-vp="${i}:${esc(g.id)}"`,p.marc(g),`${esc(g.desc||nomeCat(g.cat))}, ${curto(g.data)}, ${fmt(g.valor)}${g.pagoEm?', paga':''}`)).join('')}`:''}</div>`});
  if(V.P.length)o+=`<div class="card"><h2>Seus próximos passos</h2><p>${V.P.length} orientações com data. Aparecem no Início, uma por vez.</p></div>`;
  if(V.G.length)o+=`<div class="card"><h2>Para negociar</h2>${V.G.map((g,i)=>`<div class="li ${i?'':'f'}"><span style="flex:1"><b>${esc(g.nome)}</b><span class="m">${g.emp?'Da empresa. ':''}Fora das contas do mês</span></span><b class="n">${fmt(g.total)}</b></div>`).join('')}</div>`;
  for(const[t,l]of[['Falta só o vencimento',V.N.filter(n=>n.sug)],['Falta o valor',V.N.filter(n=>!n.sug)]])if(l.length)o+=`<div class="card"><h2>${t}</h2><p class="m">Você completa no Início, em Contas para completar.</p>${l[0].sug?l.map((n,i)=>`<div class="li ${i?'':'f'}"><span style="flex:1"><b>${esc(n.nome)}</b><span class="m">${esc(n.info)}</span></span><b class="n">${fmt(n.sug)}</b></div>`).join(''):`<p>${l.map(n=>esc(n.nome)).join(', ')}</p>`}</div>`;
  const s=V.b.filter(b=>b.sim).flatMap(b=>planoB(b).entra.filter(x=>!x.pago));
  const at=s.filter(x=>x.data<h),pe=s.filter(x=>x.data>=h&&x.data<=somaDias(h,45)),ql=(l,n)=>`<p><span>${n}</span><b class="n">${l.length===1?'1 conta':l.length+' contas'}, ${fmt(soma(l))}</b></p>`;
  $('v-parcelas').innerHTML=voltar(pc.volta||'dividas','Voltar')+titulo('Falta só guardar')+`<div class="card"><h2>Encontrei ${V.b.length===1?'1 dívida ou conta':V.b.length+' dívidas e contas'}</h2><div class="ct3" style="margin-top:10px">${ql(at,'Em atraso')}${ql(pe,'Vencem em até 45 dias')}${V.S?`<p><span>Saldo em ${curto(V.S.d)}</span><b class="n ${V.S.v<0?'neg':'pos'}">${fmt(V.S.v)}</b></p>`:''}</div>${s.length?`<p class="m" style="margin-top:8px">Ao todo, ${s.length===1?'1 conta':s.length+' contas'} a pagar, no total de ${fmt(soma(s))}${s.length>30?', até '+curto(s.reduce((m,x)=>x.data>m?x.data:m,'')):''}.</p>`:''}<p id="p-erro" class="venc" role="alert">${esc(pc.erro)}</p><button class="p" data-pc="salvar" style="width:100%;min-height:58px;font-size:18px;margin-top:12px">Guardar tudo</button><p class="m" style="margin-top:8px">As contas só entram no app depois deste toque.${dv?` ${dv===1?'1 conta parece':dv+' contas parecem'} já estar no app: confira abaixo.`:''}</p></div>`+det('v-det','Ver ou desmarcar itens','',`<p class="m">Desmarque o que não quiser trazer.</p>${o}<div class="bts"><button data-pc="nova">Cancelar</button></div>`,V.b.length<6||dv>0);
}
async function salvarVarias(){
  if(salvando)return;const V=pc.varias,bs=V.b.filter(b=>b.sim),R=V.simR&&V.R,ops=[],volta=[],S=V.simS&&V.S,lim=(S?somaDias(S.d,1):cfg.inicio||hoje()).slice(0,7),h=hoje();
  if(!bs.length&&!R&&!S)return $('p-erro').textContent='Marque pelo menos um item.';
  const poe=(c,l,d)=>{const x=l.find(x=>x.id===c.split('/')[1]);ops.push([c,d]);volta.push([c,x?c.startsWith('conferir')?semDt(x):corpo(x):null])};
  for(const b of bs){const p=planoB(b),id=p.c?.id||p.k?.id||novoId(),g='p-'+novoId(),cat=b.cat||p.k?.cat||'dividas',emp=!!(b.emp||(p.c||p.k)?.emp),tp=b.assunto?{tipo:b.assunto}:{};
    if(!p.c)poe('credores/'+id,credores,{nome:b.nome,emp,cartao:/^cart[aã]o/i.test(b.nome),...tp});else if((b.assunto&&!p.c.tipo)||emp!==!!p.c.emp)poe('credores/'+id,credores,{...corpo(p.c),emp,...(p.c.tipo?{}:tp)});
    for(const x of p.sai)poe('gastos/'+x.id,gastos,null);
    for(const x of p.entra){const pv=p.mv.get(x),em=pv?pv.pagoEm:x.pago?(x.data>h?h:x.data):null;poe(`gastos/${g}-${x.n}`,gastos,{valor:pv?pv.valor:x.valor,data:x.data,desc:b.nome,cat:cfg.cats.some(c=>c.id===cat)?cat:cfg.cats[0].id,cred:id,emp,pagoEm:em,pagoTs:0,em:Date.now(),...(b.l.length>1||b.de>1?{grupo:g,n:x.n,...(b.fat?{}:{de:b.de})}:{}),...((x.est||b.est)&&!em?{est:true}:{}),...(em&&em.slice(0,7)<lim?{hist:true}:{})})}
    if(p.k&&!p.k.feito)poe('conferir/'+p.k.id,conferir,{...semDt(p.k),valor:b.l[0].valor,dia:Number(b.l[0].data.slice(8)),venc:b.l[0].data,rep:'1',feito:true})}
  for(const x of conferir)if(!x.feito&&V.Z.includes(seNome(x.nome))){ops.push(['conferir/'+x.id,null]);volta.push(['conferir/'+x.id,semDt(x)])}
  for(const g of V.G)if(!credores.some(c=>seNome(c.nome)===seNome(g.nome)))poe('credores/'+novoId(),credores,{...g,totalTs:Date.now(),cartao:false});
  for(const n of V.N){const ja=conferir.find(c=>seNome(c.nome)===seNome(n.nome));poe('conferir/'+(ja?.id||novoId()),conferir,{nome:n.nome,cat:cfg.cats.some(c=>c.id==='dividas')?'dividas':cfg.cats[0].id,info:n.info||'Coloque quanto falta pagar e quando vence.',valor:0,...(n.sug?{sug:n.sug,emp:n.emp}:{})})}
  /* O saldo vale no fim daquele dia: só o que vier depois soma ou diminui. */
  const nc={...cfg,...(R?{...R,...(V.DD?{dia:V.DD}:{}),...(V.DZ?{diz:V.DZ}:{}),exc:{...cfg.exc,...V.X}}:{}),...(S?{base:S.v,inicio:somaDias(S.d,1)}:{}),...(V.P.length?{passos:V.P}:{}),...(V.F.length?{fat:V.F}:{}),trouxe:1};ops.push(['config/geral',nc]);volta.push(['config/geral',{...cfg}]);
  salvando=true;
  try{await lote(ops);const ant=pc;cfg=nc;if(!sujo)rasc=null;pc=novaPc();aba='inicio';mes=h.slice(0,7);navigator.clipboard?.writeText?.('').catch(()=>{});abertos={};scrollTo(0,0);
    toast('Pronto, tudo guardado.',async()=>{await lote(volta);pc=ant;aba='parcelas';render();toast('Desfeito.')})}catch(e){$('p-erro').textContent=msgErro(e)}
  salvando=false;render();
}
/* Na ficha: quantas faltam, qual é a próxima e a lista inteira. */
function serieFicha(c,h){
  const gs={};for(const g of gastos)if(g.cred===c.id&&g.grupo&&g.de>1)(gs[g.grupo]??=[]).push(g);
  return Object.entries(gs).map(([k,l])=>{l.sort((a,b)=>a.n-b.n);const ab=l.filter(g=>!g.pagoEm),pg=l.filter(g=>g.pagoEm),p=ab[0],at=ab.filter(g=>g.data<h).length,li=(g,i)=>`<div class="li ${i?'':'f'}"><button class="l" ${g.pagoEm?`data-ed="${esc(g.id)}" data-tp="gasto"`:`data-pagar="${esc(g.id)}"`}><b>${curto(g.data)}</b><span class="m">Parcela ${rotN(g,g.de)}${g.est?', valor estimado':''}</span><span class="n">${fmt(g.valor)}</span></button>${chip(g)}</div>`;
    return `<div class="card"><h2>${ab.length?ab.length===1?'Falta 1 parcela':`Faltam ${ab.length} parcelas`:'Parcelas quitadas'}</h2><span class="lm"><u style="width:${Math.max(0,(l[0].de-ab.length)*100/l[0].de)}%"></u></span><p class="m" style="margin-top:8px">${l[0].de-ab.length} de ${l[0].de} já pagas.${at?` <span class="venc">${at===1?'1 está':at+' estão'} em atraso.</span>`:''}</p>${p?`<p>Próxima: ${rotN(p,p.de)}, em ${curto(p.data)}, de <b>${fmt(p.valor)}</b>.</p><p>Falta pagar <b>${fmt(soma(ab))}</b> até ${curto(ab.at(-1).data)}${ab.some(g=>g.est)?', em valores estimados':''}.</p>${det('pa-'+esc(k),'Ver as que faltam','',ab.map(li).join(''))}`:''}${pg.length?det('pp-'+esc(k),`Ver as pagas (${pg.length})`,'',[...pg].reverse().map(li).join('')):''}</div>`}).join('');
}
/* Relatórios: gasto do mês é o que foi pago no mês, para bater com o caixa. */
function mesRel(ym){
  const h=hoje(),fim=noDia(ym,31),ate=fim<h?fim:h,at=ym<=h.slice(0,7);
  const g=soma(entradas.filter(e=>e.data.startsWith(ym)&&e.data<=h)),d=soma(gastos.filter(x=>!x.hist&&x.pagoEm&&x.pagoEm.startsWith(ym)&&x.pagoEm<=h));
  return{ym,g,d,s:g-d,at,c:cfg.inicio&&at&&ym>=cfg.inicio.slice(0,7)?cfg.base+movs(cfg.inicio,ate):null};
}
const legenda=(k,t,v)=>`<p class="lg"><i style="background:var(--${k})"></i><span>${t}</span><b class="n ${k==='cc'&&v!==null?corCx(v):''}">${v===null?'Sem dados':fmt(v)}</b></p>`;
function grafico(l){
  const W=340,H=210,x0=40,vs=l.flatMap(m=>[m.g,m.d,m.c||0]),top=Math.max(100000,...vs),bot=Math.min(0,...vs),p=[1,2,2.5,5,10].map(k=>k*10**Math.floor(Math.log10((top-bot)/4))).find(k=>(top-bot)/k<=4.5),mx=Math.ceil(top/p)*p,mn=Math.floor(bot/p)*p,y=v=>8+(mx-v)/(mx-mn)*(H-18),w=(W-x0)/6;
  let s='';for(let v=mn;v<=mx+1;v+=p)s+=`<line x1="${x0}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${x0-6}" y="${y(v)+4}" text-anchor="end">${oculto?'':v?(v/100000).toLocaleString('pt-BR',{maximumFractionDigits:2})+' mil':'0'}</text>`;
  const b=(v,x,k)=>v>0?`<path d="M${x} ${y(0)}V${Math.min(y(0),y(v)+4)}q0-4 4-4h7q4 0 4 4V${y(0)}z" fill="var(--${k})"/>`:'';
  l.forEach((m,i)=>s+=b(m.g,x0+i*w+8,'cg')+b(m.d,x0+i*w+25,'cd'));
  const q=l.map((m,i)=>m.c===null?null:[x0+i*w+w/2-1,y(m.c)]).filter(Boolean),pl=q.map(a=>a.join()).join(' ');
  return `<svg class="gr" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ganhos, gastos e caixa por mês">${s}<polyline points="${pl}" fill="none" stroke="var(--solid)" stroke-width="6"/><polyline points="${pl}" fill="none" stroke="var(--cc)" stroke-width="2.500"/>${q.map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="5" fill="var(--cc)" stroke="var(--solid)" stroke-width="2"/>`).join('')}</svg>`;
}
function vRel(h){
  const cur=h.slice(0,7);ano=ano||Number(h.slice(0,4));
  let o=voltar()+titulo('Relatórios')+`<div class="seg t3">${[['mes','Por mês'],['ano','Ano inteiro'],['hist','Histórico']].map(x=>`<button data-rs="${x[0]}" aria-pressed="${rs===x[0]}">${x[1]}</button>`).join('')}</div>`;
  if(rs==='mes'){
    if(mes>cur)mes=cur;const fim=dias(mes+'-01',cur+'-01')>150?maisMes(mes,2):cur,l=Array.from({length:6},(_,i)=>mesRel(maisMes(fim,i-5))),m=mesRel(mes),a=mesRel(maisMes(mes,-1)),n=nomeMes(mes).split(' ')[0].toLowerCase();
    o+=`<div class="card"><h3 style="margin-bottom:10px">Ganhos, gastos e caixa</h3>${grafico(l)}<div class="ms">${l.map(x=>`<button data-mes="${x.ym}" aria-pressed="${x.ym===mes}">${mesCurto(x.ym)}</button>`).join('')}</div>${legenda('cg','Ganhos em '+n,m.g)}${legenda('cd','Pago em '+n,m.d)}${legenda('cc',mes===cur?'Em caixa hoje':'Em caixa no fim de '+n,m.c)}</div>
    <div class="card"><h2>Em resumo</h2><p>${m.g||m.d?m.s>=0?`Em ${n}, sobraram ${fmt(m.s)}.`:`Em ${n}, você pagou ${fmt(-m.s)} a mais do que ganhou.`:`Nada ganho nem pago em ${n}.`}</p>${a.g||a.d?`<p class="m" style="margin-top:6px">No mês anterior: ganhos de ${fmt(a.g)} e ${fmt(a.d)} pagos.</p>`:''}</div>`;
  }else if(rs==='ano'){
    const l=Array.from({length:12},(_,i)=>mesRel(ano+'-'+String(i+1).padStart(2,'0'))),u=l.filter(m=>m.g||m.d),tg=soma(l,m=>m.g),td=soma(l,m=>m.d),r=v=>oculto?'•••':(v<0?'−':'')+Math.round(Math.abs(v)/100).toLocaleString('pt-BR'),cx=l.filter(m=>m.c!==null);
    const mel=u.reduce((a,b)=>!a||b.s>a.s?b:a,null),pg=gastos.filter(g=>!g.hist&&g.pagoEm&&g.pagoEm.startsWith(ano)&&g.pagoEm<=h),ct=cfg.cats.map(c=>[c.nome,soma(pg.filter(g=>g.cat===c.id))]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]),em=soma(pg.filter(g=>g.emp)),nm=u.filter(m=>m.s<0).length;
    o+=`<div class="topo" style="padding:0"><button data-ano="-1" aria-label="Ano anterior">‹</button><h1>${ano}</h1><button data-ano="1" aria-label="Próximo ano">›</button></div><div class="card"><table><tr><th>Mês</th><th><i style="background:var(--cg)"></i>Ganhos</th><th><i style="background:var(--cd)"></i>Pago</th><th>Sobra</th><th><i style="background:var(--cc)"></i>Caixa</th></tr>${l.map(m=>`<tr><td>${mesCurto(m.ym)}</td>${m.at&&(m.g||m.d||m.c!==null)?`<td>${r(m.g)}</td><td>${r(m.d)}</td><td class="${m.s<0?'venc':''}">${r(m.s)}</td><td class="${m.c===null?'':corCx(m.c)}">${m.c===null?'–':r(m.c)}</td>`:'<td>–</td><td>–</td><td>–</td><td>–</td>'}</tr>`).join('')}<tr class="tot"><td>Total</td><td>${r(tg)}</td><td>${r(td)}</td><td>${r(tg-td)}</td><td>${cx.length?r(cx.at(-1).c):'–'}</td></tr></table><p class="m" style="margin-top:8px">Em reais, sem centavos. O caixa é o saldo no fim do mês, por isso não é somado.${gastos.some(g=>g.hist)?' Parcelas pagas antes de você usar o app ficam só no Histórico e na ficha.':''}</p></div>`;
    o+=u.length?`<div class="card"><h2>Análise do ano</h2><p>${tg>=td?`Sobraram ${fmt(tg-td)}.`:`Você pagou ${fmt(td-tg)} a mais do que ganhou.`}${tg?` De cada R$ 100 ganhos, ${Math.round(td*100/tg)} foram gastos.`:''}</p><p style="margin-top:8px">Melhor mês: ${nomeMes(mel.ym).split(' ')[0].toLowerCase()}, com ${mel.s<0?'falta':'sobra'} de ${fmt(Math.abs(mel.s))}.${nm?` ${nm===1?'Um mês ficou':nm+' meses ficaram'} no vermelho.`:''}</p>${em?`<p style="margin-top:8px">Pessoal: ${fmt(td-em)}. Empresa: ${fmt(em)}.</p>`:''}${ct.map(x=>`<p class="row" style="margin-top:12px"><span>${esc(x[0])}</span><b class="n">${fmt(x[1])}</b></p><span class="lm"><u style="width:${x[1]*100/ct[0][1]}%"></u></span>`).join('')}</div>`:'<div class="card"><p>A análise aparece quando houver ganhos ou pagamentos neste ano.</p></div>';
  }else{
    const ini=maisMes(cur,1-per)+'-01',l=gastos.filter(g=>g.pagoEm&&g.pagoEm>=ini&&g.pagoEm<=h).sort((a,b)=>b.pagoEm.localeCompare(a.pagoEm)||(b.pagoTs||0)-(a.pagoTs||0));let m='';
    o+=`<div class="card"><h2>Pagamentos realizados</h2><p class="m">Tudo que você marcou como pago. Escolha quantos meses quer ver.</p><div class="per">${[1,3,6,9,12].map(n=>`<button data-per="${n}" aria-pressed="${n===per}">${n}</button>`).join('')}</div><p>${per===1?'Neste mês':`Nos últimos ${per} meses`}: <b class="n">${fmt(soma(l))}</b> em ${l.length===1?'1 pagamento':l.length+' pagamentos'}.</p>${l.map(g=>{const k=g.pagoEm.slice(0,7),n=dias(g.data,g.pagoEm);let t='';if(k!==m){m=k;t=`<p class="dia row"><b>${nomeMes(k)}</b><b class="n">${fmt(soma(l.filter(x=>x.pagoEm.startsWith(k))))}</b></p>`}return t+`<div class="li">${ico(g.cat,nomeCat(g.cat))}<button class="l" data-ed="${esc(g.id)}" data-tp="gasto"><b>${esc(g.desc||nomeCat(g.cat))}</b><span class="m">Pago em ${curto(g.pagoEm)}${n>0?`, com ${n===1?'1 dia':n+' dias'} de atraso`:''}</span></button><b class="n">${fmt(g.valor)}</b></div>`}).join('')}</div>`;
  }
  $('v-rel').innerHTML=o;
}
/* Plano: a cada mês somam-se os juros e o valor disponível paga as dívidas na ordem escolhida. */
function simular(l,val,ordem){
  const d=l.map(c=>({c,s:deve(c),j:(c.juros||0)/100,fim:0})).filter(x=>x.s>0).sort((a,b)=>ordem==='juros'?b.j-a.j||a.s-b.s:a.s-b.s||b.j-a.j);let jt=0,n=0;
  while(n<600&&d.some(x=>x.s>0)){n++;let v=val;for(const x of d)if(x.s>0){const j=Math.round(x.s*x.j);x.s+=j;jt+=j}for(const x of d)if(x.s>0&&v>0){const p=Math.min(v,x.s);x.s-=p;v-=p;if(x.s<=0)x.fim=n}if(soma(d,x=>x.s)>1e12)break}
  return{d,jt,n,ok:d.every(x=>x.s<=0)};
}
function vPlano(h){
  const l=credores.filter(c=>deve(c)>0),val=cfg.plano||0,m1=meses6()[0],r=val&&l.length?simular(l,val,po):null,sem=l.filter(c=>!c.juros).length,jm=soma(l,c=>Math.round(deve(c)*(c.juros||0)/100)),outro=r?.ok?simular(l,val,po==='juros'?'menor':'juros'):null;
  $('v-plano').innerHTML=voltar()+titulo('Sair do vermelho','Em que ordem pagar e quando cada dívida acaba.')+`<div class="card fm"><label>Quanto você consegue separar por mês para as dívidas?<input id="pl-v" inputmode="numeric" placeholder="0,00" value="${masc(val)}"></label>${m1.r?`<p class="m">Em ${mesAno(m1.ym+'-01')}, depois das contas já lançadas e do dia a dia, ${m1.s<0?'faltam':'sobram'} ${fmt(Math.abs(m1.s))}.</p>`:''}<div><p class="q">Qual pagar primeiro?</p><div class="seg"><button data-po="juros" aria-pressed="${po==='juros'}">Juros maiores</button><button data-po="menor" aria-pressed="${po==='menor'}">Dívida menor</button></div></div><button class="p" data-plano>Calcular</button></div>`
  +(!l.length?`<div class="card"><p>Para montar o plano, informe o total e os juros em cada ficha.</p><div class="bts"><button data-ir="fichas">Abrir fichas</button></div></div>`:`<div class="card"><p>Total das dívidas</p><p class="n" style="font-size:25px">${fmt(soma(l,deve))}</p><p class="m">Os juros somam cerca de ${fmt(jm)} por mês.${sem?` ${sem===1?'Uma ficha está':sem+' fichas estão'} sem juros, contando como zero.`:''}</p></div>`+(!r?'':r.ok?`<div class="card"><h2>Livre das dívidas em ${nomeMes(maisMes(h.slice(0,7),r.n)).toLowerCase()}</h2><p>São ${r.n===1?'1 mês':r.n+' meses'} e ${fmt(r.jt)} de juros.${outro?.ok&&outro.jt!==r.jt?` Na outra ordem, os juros seriam ${fmt(outro.jt)}.`:''}</p>${r.d.map((x,i)=>`<button class="l li ${i?'':'f'}" style="width:100%" data-ficha="${esc(x.c.id)}"><span class="ic">${i+1}</span><span style="flex:1"><b>${esc(x.c.nome)}</b><span class="m">${fmt(deve(x.c))}, ${x.c.juros?pct(x.c.juros,2)+' ao mês':'juros não informados'}</span></span><b>${mesCurto(maisMes(h.slice(0,7),x.fim))}/${maisMes(h.slice(0,7),x.fim).slice(2,4)}</b></button>`).join('')}<p class="m">Conta simplificada: todo o valor vai para a primeira dívida da fila, e as outras seguem com juros. Parcelas obrigatórias e multas não entram.</p></div>`:`<div class="aviso n2"><b>Com ${fmt(val)} por mês, a dívida não acaba.</b><p>Os juros crescem mais do que o pagamento. Negocie um valor menor ou separe mais por mês.</p></div>`));
}
function vJuros(){
  $('v-juros').innerHTML=voltar()+titulo('Juros do parcelamento','Descubra quanto você paga a mais.')+`<div class="card fm"><label>Preço à vista ou dívida de hoje<input id="j-v" data-j="v" inputmode="numeric" placeholder="0,00" value="${masc(cal.v)}"></label><label>Entrada, se tiver<input id="j-e" data-j="e" inputmode="numeric" placeholder="0,00" value="${masc(cal.e)}"></label><div class="g2"><label>Quantas parcelas?<input id="j-n" data-j="n" inputmode="numeric" placeholder="0" value="${cal.n||''}"></label><label>Valor da parcela<input id="j-p" data-j="p" inputmode="numeric" placeholder="0,00" value="${masc(cal.p)}"></label></div></div><div id="j-r" aria-live="polite"></div>`;resJuros();
}
function resJuros_(){
  const{v,e,n,p}=cal,tot=e+n*p;if(!v||!n||!p)return $('j-r').innerHTML='<div class="card"><p>Preencha o valor, as parcelas e o valor de cada uma.</p></div>';
  const j=taxa(v-e,n,p);
  $('j-r').innerHTML=`<div class="card"><p>${tot>v?'Você paga a mais':tot<v?'Você paga a menos':'Sem juros'}</p><p class="n" style="font-size:25px">${fmt(Math.abs(tot-v))}</p><p>Total: ${fmt(tot)}.</p>${j?`<p style="margin-top:6px"><b>Juros de ${pct(j*100,2)} ao mês</b>, ou ${pct(((1+j)**12-1)*100,1)} ao ano.</p>`:''}<p class="m" style="margin-top:6px">Considera a primeira parcela daqui a 30 dias.${cfg.plano&&p>cfg.plano?` A parcela passa dos ${fmt(cfg.plano)} por mês do seu plano.`:''}</p></div>`;
}
const TAXAS={data:'2026-12-30',fonte:'Banco Central',t:{selic:{v:13.75,em:'2026-12-30'},cdi:{v:13.65,em:'2026-12-29'},poup:{v:.6714,em:'2026-12-28'},ipca:{v:4.82,em:'2026-11-01'},rotativo:{v:452.44,em:'2026-11-01'},parcelado:{v:190.02,em:'2026-11-01'},cheque:{v:138.8,em:'2026-11-01'},pessoal:{v:120.01,em:'2026-11-01'}}};
/* Usa a taxa mais nova entre a que veio com o app e a que foi baixada. */
const txOk=x=>!!x?.t&&ehData(x.data)&&Object.keys(TAXAS.t).every(k=>Number.isFinite(x.t[k]?.v)&&ehData(x.t[k].em));
const TX=()=>txOk(taxas)&&taxas.data>=TAXAS.data?taxas:TAXAS;
const aoMes=a=>((1+a/100)**(1/12)-1)*100;
const mesAno=d=>nomeMes(d.slice(0,7)).toLowerCase();
/* R$ 1.000 por 1 ano, já sem imposto. CDB e Tesouro pagam 17,5% de IR; LCI e LCA emitidas desde 2027 pagam 5% (Lei 15.588/2026). */
const rende=()=>{const{cdi,poup}=TX().t,lci=hoje()>='2027-01-01'?.95:1,v=j=>Math.round(100000*(1+j/100));return[{n:'CDB, 100% do CDI',v:v(cdi.v*.825),o:'Bancos. Há opções com resgate no dia.'},{n:'Tesouro Selic',v:v(cdi.v*.825),o:'Site do Tesouro Direto ou corretora.'},{n:'LCI ou LCA, 85% do CDI',v:v(cdi.v*.85*lci),o:'Bancos e corretoras. O dinheiro fica preso por alguns meses.'},{n:'Poupança',v:v(((1+poup.v/100)**12-1)*100),o:'Qualquer banco.'}]};
const velhas=()=>{const n=dias(TX().data,hoje());return n>5?n:0};
const fonteTx=()=>`${velhas()?`<p class="venc">As taxas estão sem atualizar há ${velhas()} dias. Abra o app com internet.</p>`:''}<p class="m">Taxas do ${esc(TX().fonte)}, consultadas em ${curto(TX().data)}.</p>`;
/* Análise: o que pagar primeiro, quanto custa esperar e onde cortar. Tudo calculado no aparelho. */
/* p agrupa; o é a ordem do dinheiro: casa, acordo, seguro, parcela que cabe, telefone e, por último, faturas a negociar juntas. */
const TIPOS={dizimo:{n:'Dízimo',p:1,o:1.1,r:'Compromisso que você definiu como prioridade.'},acordo:{n:'Acordo em andamento',p:2,o:1.3,r:'Quem quebra um acordo costuma perder o desconto.'},seguro:{n:'Seguro',p:3,o:1.5,r:'Sem pagar, a cobertura pode ser suspensa.'},telefone:{n:'Celular ou internet',p:3,o:2.2,r:'O serviço pode ser cortado. Veja um plano menor.'},moradia:{n:'Moradia',p:1,r:'Atraso longo pode custar a casa.'},basica:{n:'Luz, água, gás ou internet',p:1,r:'O serviço pode ser cortado.'},alimento:{n:'Alimentação',p:1,r:'É gasto essencial.'},saude:{n:'Saúde',p:1,r:'É gasto essencial.'},cartao:{n:'Cartão de crédito',p:2,o:2.5,tx:'rotativo',r:'Tem os juros mais altos.'},cheque:{n:'Cheque especial ou limite da conta',p:2,o:2.4,tx:'cheque',r:'Os juros correm todo dia.'},emprestimo:{n:'Empréstimo',p:2,tx:'pessoal',r:'Atraso gera juros e cobrança.'},divida:{n:'Outra dívida',p:2,tx:'pessoal',r:'Pode ter juros. Confira no contrato.'},imposto:{n:'Imposto ou multa',p:3,r:'Pode ir para dívida ativa. A multa varia.'},transporte:{n:'Transporte',p:3,r:'Veja se afeta o seu trabalho.'},estudo:{n:'Estudo ou seguro',p:3,r:'Peça outra data antes de atrasar.'},outra:{n:'Outra conta',p:3,r:'Costuma ter só multa e juros de atraso.'},assinatura:{n:'Lazer ou assinatura',p:4,r:'Dá para cancelar ou pausar.'}};
const PAL=[['dizimo',/\bdizimos?\b/],['acordo',/\b(acordo|renegociacao)\b/],['seguro',/\bseguro (do |da |de )?(carro|auto|automovel|veiculo|moto|casa|residencial)\b/],['telefone',/\b(internet|celular|telefone)\b/],['imposto',/\b(iptu|ipva|imposto|multas?|protestos?|simples nacional)\b/],['moradia',/\b(aluguel|condominio|financiamento|apartamento)\b/],['cheque',/\b(cheque especial|limite)\b/],['cartao',/\b(cartao|cartoes|fatura)\b/],['emprestimo',/\b(emprestimo|consignado|capital de giro|crediario)\b/],['estudo',/\b(seguro|faculdade|escola|pos-graduacao|curso|aulas?|mensalidade)\b/],['assinatura',/\b(spotify|netflix|prime|disney|hbo|youtube|google one|icloud|assinatura|tv|streaming|academia)\b/],['saude',/\b(farmacia|remedios?|plano de saude|dentista|medico)\b/],['basica',/\b(luz|energia|agua|gas|internet|celular|telefone)\b/]];
const DACAT={moradia:'moradia',mercado:'alimento',casa:'basica',transporte:'transporte',saude:'saude',lazer:'assinatura',dividas:'divida'};
const tipoDe=g=>{const c=cred(g.cred);if(Object.hasOwn(TIPOS,c?.tipo||''))return c.tipo;if(c?.cartao)return'cartao';const n=String(g.desc||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return PAL.find(p=>p[1].test(n))?.[0]||(Object.hasOwn(DACAT,g.cat)?DACAT[g.cat]:'outra')};
/* Juros ao mês: os da ficha valem mais. Sem ficha, usa a média do Banco Central para o tipo. */
const jurosDe=g=>{const c=cred(g.cred),t=TIPOS[tipoDe(g)];return c?.juros?{j:c.juros,o:'juros da sua ficha'}:t.tx?{j:aoMes(TX().t[t.tx].v),o:'média do Banco Central'}:{j:0,o:'multa e juros comuns de atraso'}};
/* Custo de esperar mais 30 dias: juros, 1% de mora e, se ainda não venceu, 2% de multa. No cartão, a lei limita os encargos ao valor da dívida. */
const espera=g=>{const x=jurosDe(g),p=Math.min(100,x.j+1+(g.data<hoje()?0:2));return{...x,p,c:Math.round(g.valor*p/100)}};
function analisar(){
  const h=hoje(),fim=somaDias(h,30),ab=gastos.filter(g=>!g.pagoEm&&g.data<=fim).map(g=>({g,t:tipoDe(g),e:espera(g)}));
  ab.sort(ordemP);
  const cx=cfg.inicio?caixa():0;let rec=soma(pendentes());
  for(const ym of[h.slice(0,7),maisMes(h.slice(0,7),1),maisMes(h.slice(0,7),2)])for(const[k,d]of[['vale',cfg.dVale||15],['pag',cfg.dPag||30]]){const q=noDia(ym,d);if(cfg[k]&&q>h&&q<=fim&&!entradas.some(e=>e.id===k+'-'+ym))rec+=rendaEm(k,ym)}
  /* Lazer só entra se todo o resto couber. */
  let disp=Math.max(0,cx+rec-diaMes());for(const x of ab){x.cabe=x.g.valor<=disp&&(TIPOS[x.t].p<4||ab.every(y=>y.cabe!==false));if(x.cabe)disp-=x.g.valor}
  const tot=soma(ab,x=>x.g.valor),pm=maisMes(h.slice(0,7),1),renda=rendaEm('vale',pm)+rendaEm('pag',pm),prox=gastos.filter(g=>!g.pagoEm&&g.data.startsWith(pm)),fixo=soma(prox),div=soma(prox.filter(g=>TIPOS[tipoDe(g)].p===2));
  const corta=[];for(const g of prox)if(tipoDe(g)==='assinatura')corta.push({n:g.desc||nomeCat(g.cat),v:g.valor,a:g.grupo?gastos.filter(x=>x.grupo===g.grupo&&!x.pagoEm&&x.data>=h).slice(0,12).reduce((t,x)=>t+x.valor,0):g.valor});corta.sort((a,b)=>b.v-a.v);
  const ym=h.slice(0,7),sobe=cfg.cats.map(c=>{const f=m=>soma(gastos.filter(g=>!g.hist&&g.cat===c.id&&g.data.startsWith(m))),a=[1,2,3].map(i=>f(maisMes(ym,-i))).filter(Boolean),md=a.length>1?Math.round(soma(a,x=>x)/a.length):0;return{n:c.nome,v:f(ym),md,l:c.lim}}).filter(x=>(x.l&&x.v>x.l)||(x.md&&x.v>x.md*1.2));
  const falta=[];if(!renda)falta.push(['Diga quanto você recebe','orc']);if(!temCaixa())falta.push(['Diga quanto tem na conta','orc']);if(faltam().length)falta.push([faltam().length===1?'Falta preencher 1 conta da planilha':`Faltam ${faltam().length} contas da planilha`,'conferir']);
  const sj=new Set(ab.filter(x=>TIPOS[x.t].p===2&&x.t!=='acordo'&&!cred(x.g.cred)?.juros).map(x=>x.g.cred||x.g.id)).size;if(sj)falta.push([sj===1?'1 dívida está sem os juros do contrato':`${sj} dívidas estão sem os juros do contrato`,'fichas']);
  return{h,fim,ab,disp,cx,rec,tot,saldo:cx+rec-tot,renda,pm,fixo,div,corta,sobe,falta,emp:soma(prox.filter(g=>g.emp)),empP:soma(ab.filter(x=>x.g.emp),x=>x.g.valor),jur:soma(ab,x=>x.e.c)};
}
/* ---------- Assessoria: plano por entrada de dinheiro, previsão, dica do dia e extrato. Regras e contas feitas no aparelho. ---------- */
const quandoP=(J,id)=>J.find(j=>j.ent&&j.paga.some(x=>x.g.id===id))?.ent.data;
const nomeG=g=>g.desc||nomeCat(g.cat);
const porDia=()=>Math.round(diaMes()/30); /* gasto médio do dia a dia, tirado do extrato */
const vez=x=>(TIPOS[x.t].o||TIPOS[x.t].p)+(x.g.emp&&TIPOS[x.t].p>1?2:0); /* empresa depois da casa */
/* Entre dívidas iguais, a de juros maiores; depois a menor, que cabe e evita um atraso a mais. */
const ordemP=(a,b)=>vez(a)-vez(b)||(TIPOS[a.t].p===2?b.e.j-a.e.j||a.g.valor-b.g.valor:0)||a.g.data.localeCompare(b.g.data)||b.g.valor-a.g.valor;
const diaMes=()=>Math.max(cfg.dia||0,cfg.ext?.dia||0);
/* Vale e pagamento que ainda vão cair, em ordem. */
function rendas(n=3){
  const h=hoje(),r=[];for(let ym=h.slice(0,7),i=0;i<n+2;i++,ym=maisMes(ym,1))for(const[k,nm,d]of[['vale','vale',cfg.dVale||15],['pag','pagamento',cfg.dPag||30]]){const q=noDia(ym,d);if(rendaEm(k,ym)&&q>h&&!entradas.some(e=>e.id===k+'-'+ym))r.push({nm,data:q,valor:rendaEm(k,ym)})}
  return r.sort((a,b)=>a.data.localeCompare(b.data)).slice(0,n);
}
/* Cada entrada paga o dia a dia e depois as contas que vencem até a próxima, por prioridade. O que não couber passa adiante. */
function janelas(){
  const h=hoje(),rs=rendas(4),r=[];let sobra=cfg.inicio?caixa():0,resto=gastos.filter(g=>!g.pagoEm).map(g=>({g,t:tipoDe(g),e:espera(g)}));
  for(let i=0;i<Math.min(3,rs.length||1);i++){
    const de=i?rs[i-1].data:h,fim=rs[i]?.data||somaDias(h,30),ent=i?rs[i-1]:null,tem=sobra+(ent?ent.valor:0),din=Math.max(0,tem),dd=Math.min(din,porDia()*dias(de,fim)),fila=resto.filter(x=>x.g.data<fim).sort(ordemP),paga=[],nao=[];let d=din-dd;
    for(const x of fila)if(x.g.valor<=d&&(TIPOS[x.t].p<4||!nao.length)){d-=x.g.valor;paga.push(x)}else nao.push(x);
    resto=resto.filter(x=>!paga.includes(x));sobra=d+Math.min(0,tem);r.push({de,fim,ent,din,dd,paga,nao,d,falta:soma(nao,x=>x.g.valor)});
  }
  return r;
}
/* Contas e renda dos próximos meses, para mostrar quando o mês volta a fechar. */
const meses6=()=>Array.from({length:6},(_,i)=>{const ym=maisMes(hoje().slice(0,7),i+1),r=rendaEm('vale',ym)+rendaEm('pag',ym),c=soma(gastos.filter(g=>!g.pagoEm&&g.data.startsWith(ym))),d=diaMes();return{ym,r,c,d,s:r-c-d}});
/* Dívidas em ordem de término. A casa fica separada: é prioridade, não a dívida a zerar. */
function terminos(){
  const m={};for(const g of gastos){if(g.pagoEm)continue;const t=tipoDe(g);if(TIPOS[t].p!==2&&t!=='imposto')continue;const k=g.cred||seNome(nomeG(g)),x=m[k]??={k,g,n:0,tot:0,fim:'',fixa:true,j:jurosDe(g)};x.n++;x.tot+=g.valor;if(g.data>x.fim){x.fim=g.data;x.ult=g.valor}if(!(g.de>1&&!/^c-/.test(g.grupo||'')))x.fixa=false}
  return Object.values(m).sort((a,b)=>a.fim.localeCompare(b.fim));
}
function proximoFoco(){const h=hoje(),l=gastos.filter(g=>!g.pagoEm&&TIPOS[tipoDe(g)].p===2&&g.data<=somaDias(h,45)).map(g=>({g,j:jurosDe(g)}));return l.sort((a,b)=>b.j.j-a.j.j||a.g.valor-b.g.valor)[0]}
let an='hoje';
const segA=()=>titulo('Análise')+`<div class="seg t3">${[['hoje','Hoje'],['plano','Meu plano'],['extrato','Extrato']].map(x=>`<button data-an="${x[0]}" aria-pressed="${an===x[0]}">${x[1]}</button>`).join('')}</div>`;
function vMeuPlano(){
  const J=janelas(),M=meses6(),T=terminos(),h=hoje(),tem=cfg.vale+cfg.pag,semDd=!diaMes();
  if(!tem)return segA()+'<div class="card"><p>Para montar o plano, diga quanto você recebe e em que dia.</p><div class="bts"><button class="p" data-ir="orc">Dizer quanto recebo</button></div></div>';
  const it=(x,i,neg)=>`<div class="li ${i?'':'f'}"><button class="l" data-pagar="${esc(x.g.id)}"><b>${esc(nomeG(x.g))}</b><span class="n">${fmt(x.g.valor)}</span><span class="m">${neg?(quandoP(J,x.g.id)?`Peça para pagar em ${curto(quandoP(J,x.g.id))}.`:x.g.data<h?'Já venceu. Peça um acordo por escrito.':`Ligue antes de ${curto(x.g.data)}.`):x.g.data<h?'Está em atraso':'Vence em '+curto(x.g.data)}</span></button>${chip(x.g)}</div>`;
  let o=segA()+`<p class="m" style="margin:0 4px 12px">Cada dinheiro que entra já com destino. O plano se refaz a cada lançamento.</p>`;
  const bl=(j,i)=>{const nv=j.nao.filter(x=>!i||x.g.data>=j.de);return det('jn-'+i,j.ent?`${i>1?'Depois, com':'Com'} o ${j.ent.nm} de ${curto(j.ent.data)}`:`Agora, até ${curto(j.fim)}`,fmt(j.din),`${j.dd?`<p class="row"><span>Separe para o dia a dia</span><b class="n">${fmt(j.dd)}</b></p>`:''}${j.paga.length?`<h3 style="margin-top:12px">Pague nesta ordem</h3>${j.paga.map((x,k)=>it(x,k)).join('')}`:`<p>${j.nao.length?'O dinheiro não cobre nenhuma conta inteira.':'Nenhuma conta vence neste período.'}</p>`}${j.nao.length?`<h3 class="venc" style="margin-top:12px">Não cabe: negocie</h3>${nv.map((x,k)=>it(x,k,1)).join('')}${j.nao.length>nv.length?`<p class="row" style="padding:10px 0"><span>Mais ${j.nao.length-nv.length} que ${j.nao.length-nv.length===1?'ficou':'ficaram'} do período anterior</span><b class="n">${fmt(j.falta-soma(nv,x=>x.g.valor))}</b></p>`:''}`:''}<p class="row" style="margin-top:10px"><span>${j.nao.length?'Falta':'Sobra'}</span><b class="n ${j.nao.length?'neg':'pos'}">${fmt(j.nao.length?Math.max(0,j.falta-j.d):j.d)}</b></p>`,!i)};
  o+=cardPassos();
  const A=analisar(),q=A.saldo,ab=gastos.filter(g=>!g.pagoEm&&g.data>=h).sort((a,b)=>a.data.localeCompare(b.data))[0],inc=faltam().length;
  o+=`<div class="card"><h2>Visão geral</h2><p class="m">De hoje a ${curto(A.fim)}</p><div class="vg"><p><span>Em caixa hoje</span><b class="n ${corCx(A.cx)}">${fmt(A.cx)}</b></p><p><span>Vai receber, ainda não caiu</span><b class="n">${fmt(A.rec)}</b></p><p><span>Contas a pagar</span><b class="n">${fmt(A.tot)}</b></p><p><span>${q<0?'Falta':'Sobra'}</span><b class="n ${q<0?'neg':'pos'}">${fmt(Math.abs(q))}</b></p><p><span>Dívidas a zerar</span><b class="n">${fmt(soma(T,x=>x.tot))}</b></p></div>${A.empP?`<p class="m" style="margin-top:10px">Das contas a pagar, ${fmt(A.empP)} são da empresa.</p>`:''}${ab?`<p class="m" style="margin-top:10px">Próximo vencimento: ${esc(nomeG(ab))}, em ${curto(ab.data)}.</p>`:''}</div>`;
  if(inc)o+=`<div class="aviso n1"><b>${inc===1?'1 conta ainda está':inc+' contas ainda estão'} fora deste plano</b><p>Falta o valor ou o vencimento.${soma(faltam(),x=>x.sug||0)?` As que já têm valor somam ${fmt(soma(faltam(),x=>x.sug||0))}.`:''}</p><div class="bts"><button data-ir="conferir">Completar</button></div></div>`;
  o+='<h2 style="margin:20px 4px 10px">O que fazer com cada dinheiro</h2>'+J.map(bl).join('');
  if(semDd)o+=`<div class="aviso n1"><b>Falta contar mercado, transporte e remédios</b><p>Traga o extrato para o plano separar esse dinheiro.</p><div class="bts"><button data-an="extrato">Trazer extrato</button></div></div>`;
  const vira=M.find((m,i)=>m.s>=0&&M.slice(i).every(x=>x.s>=0)),mx=Math.max(1,...M.map(m=>Math.max(m.r,m.c+m.d)));
  o+=`<div class="card"><h2>${vira?vira===M[0]?'O mês fecha daqui para a frente':`O mês volta a fechar em ${mesAno(vira.ym+'-01')}`:'Nos próximos 6 meses, a conta não fecha'}</h2><p class="m">Renda menos as contas já lançadas${semDd?', sem mercado e gastos do dia a dia':' e o seu dia a dia'}. Não conta o que ficar sem pagar antes.</p>${M.map(m=>`<div style="padding:8px 0"><p class="row"><span>${mesCurto(m.ym)}/${m.ym.slice(2,4)}</span><b class="n ${m.s<0?'neg':'pos'}">${m.s<0?'faltam':'sobram'} ${fmt(Math.abs(m.s))}</b></p><span class="lm"><u style="width:${(m.c+m.d)*100/mx}%;${m.s<0?'background:var(--est)':''}"></u></span></div>`).join('')}</div>`;
  if(cfg.fat?.length)o+=det('fat','Já vêm na fatura do cartão',fmt(soma(cfg.fat,x=>Math.round(x.v/x.c)))+' por mês',cfg.fat.map((x,i)=>`<div class="li ${i?'':'f'}"><span style="flex:1"><b>${esc(x.n)}</b><span class="m">${x.c>1?`A cada ${x.c} meses`:'Todo mês'}</span></span><b class="n">${fmt(x.v)}</b></div>`).join('')+'<p class="m">Só para controle. Não entram na soma, porque a fatura já cobra. Cancelar uma delas diminui a próxima fatura.</p>');
  const NG=credores.filter(c=>deve(c)&&!gastos.some(g=>!g.pagoEm&&g.cred===c.id));
  if(NG.length)o+=`<div class="card"><h2>Para negociar, fora das contas do mês</h2>${NG.map((c,i)=>`<button class="l li ${i?'':'f'}" style="width:100%" data-ficha="${esc(c.id)}"><span style="flex:1"><b>${esc(c.nome)}</b><span class="m">${c.emp?'Dívida da empresa. ':''}Sem parcela combinada</span></span><b class="n">${fmt(deve(c))}</b></button>`).join('')}<p class="m" style="margin-top:8px">Não entram na falta do mês. Valor total, sem parcela definida.</p></div>`;
  if(T.length){const u=T.filter(x=>x.fixa).at(-1),f=proximoFoco();
    o+=`<div class="card"><h2>Quando cada dívida acaba</h2>${T.map((x,i)=>`<div class="li ${i?'':'f'}"><span style="flex:1"><b>${esc(cred(x.g.cred)?.nome||nomeG(x.g))}</b><span class="m">${x.fixa?`Acaba em ${curto(x.fim)} e libera ${fmt(x.ult)} por mês`:x.n===1?`${x.fim<h?'Venceu':'Vence'} em ${curto(x.fim)}`:`Lançada até ${curto(x.fim)}`}</span></span><b class="n">${fmt(x.tot)}</b></div>`).join('')}${f?`<p style="margin-top:12px"><b>${J.some(j=>j.nao.length)?'Quando sobrar dinheiro, comece por':'Foque em'} ${esc(nomeG(f.g))}.</b> É a que cresce mais: cerca de ${pct(f.j.j,1)} ao mês (${f.j.o}). Quando uma dívida acabar, use o valor dela na próxima.</p>`:''}${u?`<p class="m" style="margin-top:8px">Seguindo as datas lançadas, a última parcela fixa é em ${curto(u.fim)}.</p>`:''}</div>`}
  const aperto=J.some(j=>j.nao.length);
  if(aperto)o+=`<div class="card"><h2>Até lá, evite</h2><ul class="pas"><li>Pegar crédito novo para pagar conta.</li><li>Usar o limite da conta: os juros correm todo dia.</li><li>Pagar só o mínimo do cartão. Antes, peça ao banco as opções e a taxa por escrito.</li><li>Fechar acordo com parcela que não cabe aqui.</li></ul></div>`;
  return o+invCard(aperto);
}
function invCard(aperto){
  const T=TX().t,mi=rende().sort((x,y)=>y.v-x.v)[0],mr=aoMes((mi.v-100000)/1000),f=proximoFoco(),a=analisar(),ess=soma(a.ab.filter(x=>TIPOS[x.t].p===1),x=>x.g.valor)+diaMes(),tem=soma(invest,x=>x.atual||0),dv=f&&f.j.j>mr;
  return `<div class="card"><h2>Investir ou pagar dívida?</h2><p>${dv?`<b>Pague a dívida primeiro.</b> A de ${esc(nomeG(f.g))} cresce ${pct(f.j.j,1)} ao mês (${f.j.o}). Hoje, a opção que mais rende nesta comparação dá cerca de ${pct(mr,1)} ao mês.`:aperto?'<b>Primeiro faça o mês fechar.</b> Investir agora deixaria conta sem pagar.':`<b>Já dá para começar a reserva.</b> Nesta comparação, ${esc(mi.n)} rende mais hoje. Para a reserva, prefira o que dá para resgatar no dia.`}</p>${ess?`<p style="margin-top:10px">Meta da reserva: <b>${fmt(ess)}</b>, um mês do essencial.</p><span class="lm"><u style="width:${Math.min(100,tem*100/ess)}%"></u></span><p class="m">Você já tem ${fmt(tem)}.</p>`:''}<div class="bts"><button data-ir="investir">Comparar investimentos</button></div></div>`
  +det('juros','Juros médios de hoje','',`${[['Cartão, rotativo','rotativo'],['Cartão, parcelado','parcelado'],['Cheque especial','cheque'],['Empréstimo pessoal','pessoal']].map(([n,k])=>`<p class="row" style="padding:8px 0"><span>${n}</span><b>${pct(aoMes(T[k].v),1)} ao mês</b></p>`).join('')}<p class="m">Média de ${mesAno(T.rotativo.em)} em todos os bancos. A sua taxa está na fatura ou no contrato: coloque na ficha para a análise ficar certa. No cartão, juros e encargos não podem passar do valor original da dívida.</p>`)+`<p class="m" style="margin:0 4px 14px">O app segue regras e contas fixas. Não é uma conversa nem garante resultado. Para dúvidas, copie o resumo na aba Hoje e cole na conversa com o Claude.</p>`;
}
/* Dica do dia: uma ação por vez, escolhida pelos dados e pela data. A chave impede de repetir a mesma dica. */
const semana=()=>{const h=hoje(),[a,m,x]=h.split('-').map(Number),d=new Date(a,m-1,x);return somaDias(h,-((d.getDay()+6)%7))};
function dicasDia(){
  const h=hoje(),r=[],add=(k,t,x,b)=>r.push({k,t,x,b}),am=somaDias(h,1),J=janelas(),j=J[0],sm=semana(),ym=h.slice(0,7),ab=gastos.filter(g=>!g.pagoEm),pg=id=>`data-pagar="${esc(id)}"`,paga=new Set(j.paga.map(x=>x.g.id)),renda=cfg.vale+cfg.pag;
  if(!renda&&!ab.length)return r;
  const vh=ab.filter(g=>tipoDe(g)!=='dizimo'&&g.data>=h&&g.data<=somaDias(h,3)).map(g=>({g,t:tipoDe(g),e:espera(g)})).sort(ordemP).map(x=>x.g);
  for(const g of vh){const q=g.data===h?'hoje':g.data===am?'amanhã':'em '+curto(g.data);paga.has(g.id)?add('v:'+g.id,`${nomeG(g)} vence ${q}`,`Separe ${fmt(g.valor)}. Esta conta está entre as que você deve pagar agora.`,['Ver a conta',pg(g.id)]):TIPOS[tipoDe(g)].p===4?add('v:'+g.id,`Pause ${nomeG(g)}`,`Vence ${q} e ${fmt(g.valor)} fazem falta para contas mais importantes. Cancele ou pause até o mês fechar.`,['Ver a conta',pg(g.id)]):add('v:'+g.id,`Ligue para ${nomeG(g)}`,`Vence ${q} e, pelo plano, ${fmt(g.valor)} não cabe agora. ${quandoP(J,g.id)?`Peça para pagar em ${curto(quandoP(J,g.id))}.`:'Peça um acordo por escrito antes de vencer.'}`,['Ver a conta',pg(g.id)])}
  const at=ab.filter(g=>g.data<h&&tipoDe(g)!=='dizimo').map(g=>({g,t:tipoDe(g),e:espera(g)})).sort(ordemP);
  for(const x of at)paga.has(x.g.id)?add(`a:${x.g.id}:${sm}`,`Pague ${nomeG(x.g)}`,`Venceu em ${curto(x.g.data)} e cabe no dinheiro que você tem. Esperar 30 dias custa cerca de ${fmt(x.e.c)}.`,['Ver a conta',pg(x.g.id)]):add(`a:${x.g.id}:${sm}`,quandoP(J,x.g.id)?`Peça nova data para ${nomeG(x.g)}`:`Negocie ${nomeG(x.g)}`,quandoP(J,x.g.id)?`Venceu em ${curto(x.g.data)}. Pelo plano, dá para pagar em ${curto(quandoP(J,x.g.id))}.`:`Venceu em ${curto(x.g.data)} e não cabe no plano por enquanto. Peça as parcelas e a taxa por escrito, e só aceite o que couber no mês.`,cred(x.g.cred)?['Abrir contato',`data-ficha="${esc(x.g.cred)}"`]:['Ver a conta',pg(x.g.id)]);
  const pr=rendas(1)[0];if(pr&&dias(h,pr.data)<=2&&J[1])add('r:'+pr.data,`O ${pr.nm} cai em ${curto(pr.data)}`,J[1].paga.length?`Ele já tem destino: ${J[1].paga.slice(0,3).map(x=>nomeG(x.g)).join(', ')}. Pague no mesmo dia.`:'Guarde para as próximas contas.',['Ver meu plano','data-an="plano"']);
  const f=dias(h,j.fim),livre=dinheiro().livre;if(renda&&temCaixa()&&f>3){const w=Math.floor(Math.max(0,livre)/f*7/1000)*1000;add('s:'+sm,w?`Nesta semana, gaste até ${fmt(w)}`:'Nesta semana, só o essencial',w?`É o que cabe para mercado, transporte e o resto até ${curto(j.fim)}.`:`O dinheiro de hoje já está comprometido até ${curto(j.fim)}. Corte o que não for comida, remédio e trabalho.`,['Ver meu plano','data-an="plano"'])}
  const sj=ab.find(g=>TIPOS[tipoDe(g)].p===2&&g.cred&&cred(g.cred)&&!cred(g.cred).juros&&tipoDe(g)!=='acordo');if(sj)add('j:'+sj.cred,`Descubra os juros de ${cred(sj.cred).nome}`,'Está na fatura ou no contrato, como juros ao mês. Com essa taxa, o app diz melhor qual dívida pagar primeiro.',['Colocar na ficha',`data-ficha="${esc(sj.cred)}"`]);
  if(LOCAL&&(!cfg.ext||dias(cfg.ext.em,h)>30))add('e:'+ym,'Traga o extrato do banco','O app soma seus gastos, acha dívidas que não estão lançadas e mostra onde cortar. Nada sai do celular.',['Trazer extrato','data-an="extrato"']);
  const m1=meses6()[0];if(renda&&m1.s<0){const c=ab.filter(g=>g.data.startsWith(m1.ym)&&tipoDe(g)==='assinatura').sort((a,b)=>b.valor-a.valor)[0];if(c)add('c:'+c.id,`Cancele ou pause ${nomeG(c)}`,`${mesAno(m1.ym+'-01')} não fecha, e esta conta de ${fmt(c.valor)} dá para cortar.`,['Ver a conta',pg(c.id)]);
    add('n:'+m1.ym,'Não faça dívida nova neste mês',`Pelo que está lançado, faltam ${fmt(-m1.s)} em ${mesAno(m1.ym+'-01')}. Crédito novo aumenta esse buraco.`,['Ver meu plano','data-an="plano"'])}
  const t=terminos().find(x=>x.fixa&&x.fim>=h&&dias(h,x.fim)<=40),fo=proximoFoco();if(t)add('t:'+t.k,`${cred(t.g.cred)?.nome||nomeG(t.g)} está acabando`,`A última é em ${curto(t.fim)}. Depois, use os ${fmt(t.ult)} por mês${fo&&fo.g.cred!==t.g.cred?` em ${nomeG(fo.g)}`:' na sua reserva'}.`,['Ver meu plano','data-an="plano"']);
  if(renda&&!j.nao.length&&!fo&&m1.s>0)add('i:'+ym,'Comece sua reserva',`Sem dívida com juros à frente e com sobra em ${mesAno(m1.ym+'-01')}. Compare onde guardar.`,['Comparar investimentos','data-ir="investir"']);
  return r;
}
/* Passos combinados na conversa: chegam no texto de Colocar meus dados e ficam só no aparelho. */
const feitoP=x=>(cfg.dd||{})[x.k]?.[0]==='f',passosP=()=>(cfg.passos||[]).filter(x=>!feitoP(x)).sort((a,b)=>(a.ate||a.de).localeCompare(b.ate||b.de)||a.de.localeCompare(b.de));
const prazoP=(x,h)=>x.ate?x.ate<h?`O prazo era ${curto(x.ate)}`:x.ate===h?'Até hoje':`Até ${curto(x.ate)}`:x.de<=h?'Já pode fazer':`Em ${curto(x.de)}`;
const botP=(x,p)=>`${x.m?`<button ${p?'class="p"':''} data-pmsg="${esc(x.k)}">Copiar mensagem</button>`:''}<button ${p&&!x.m?'class="p"':''} data-dfeito="${esc(x.k)}">Feito</button>`;
function cardPassos(){
  const h=hoje(),l=passosP(),n=(cfg.passos||[]).length;if(!n)return'';
  const it=(x,i)=>`<div class="li ${i?'':'f'}" style="display:block"><p class="m ${x.ate&&x.ate<h?'venc':''}">${prazoP(x,h)}</p><b>${esc(x.t)}</b><p style="margin-top:4px">${esc(x.x)}</p>${x.m?`<details><summary class="m">Ver mensagem</summary><p>${esc(x.m)}</p></details>`:''}<div class="bts">${botP(x)}</div></div>`;
  return det('passos','Seus próximos passos',l.length?l.length===1?'falta 1':`faltam ${l.length}`:'Tudo feito',l.length?l.slice(0,3).map(it).join('')+(l.length>3?`<details><summary>Ver os outros ${l.length-3}</summary>${l.slice(3).map((x,i)=>it(x,i+1)).join('')}</details>`:''):'<p>Você terminou todos os passos combinados.</p>',true);
}
function cardDica(){
  const h=hoje(),dd=cfg.dd||{},ps=passosP(),y=ps.find(x=>x.de<=h&&!(dd[x.k]&&dd[x.k].slice(1)>h));
  if(y)return`<div class="card dc"><p class="m">Seu próximo passo. ${prazoP(y,h)}</p><h2>${esc(y.t)}</h2><p>${esc(y.x)}</p><div class="bts">${botP(y,1)}<button data-ddepois="${esc(y.k)}">Depois</button></div><div class="bts"><button data-an="plano">Ver todos os passos (${ps.length})</button></div></div>`;
  const ft=Object.values(dd).filter(v=>v==='f'+h).length;
  if(ft>=3)return'<div class="card dc"><h2>Dica de hoje</h2><p>Você já fez 3 passos hoje. Amanhã tem mais.</p></div>';
  const x=dicasDia().find(x=>{const v=dd[x.k];return !v||(v[0]==='d'&&v.slice(1)<=h)});
  return x?`<div class="card dc"><p class="m">Dica de hoje</p><h2>${esc(x.t)}</h2><p>${esc(x.x)}</p><div class="bts"><button class="p" ${x.b[1]}>${x.b[0]}</button><button data-dfeito="${esc(x.k)}">Feito</button><button data-ddepois="${esc(x.k)}">Depois</button></div></div>`:'';
}
const marcaDica=(k,v)=>{const lim=somaDias(hoje(),-120),dd=Object.fromEntries(Object.entries({...cfg.dd,[k]:v}).filter(([k,x])=>k.startsWith('m:')||x.slice(1)>lim));return gravaCfg({dd})};
/* ---------- Extrato: lido e somado no aparelho. Só o resumo do dia a dia fica guardado. ---------- */
const TE={salario:'Salário',renda:'Outras entradas',casa:'Contas da casa',mercado:'Mercado e padaria',comer:'Comer fora',transporte:'Carro e transporte',saude:'Saúde',cartao:'Cartões e empréstimos',juros:'Juros, IOF e tarifas',estudo:'Estudo e seguros',assina:'Assinaturas',doacao:'Doações',pessoas:'Pix para pessoas',boleto:'Boletos sem nome claro',outros:'Outros'};
const RE=[['juros',/\b(juros|iof|tarifa|encargos?|multa|anuidade)\b/],['interno',/\b(aplic\w*|cofrinhos?|resgate|rend pago|rendimentos?|saldo|poupanca|cdb|rdb)\b/],['cartao',/\b(fatura|pgto min|realize|bradescard|csf|dm financeira|nu pagamentos|nubank|zippi|credz|midway|cetelem|crefisa|emprestimo|consignado|financeira|credito pessoal|parcelamento|crediario|mercado credito|portoseg)\b/],['doacao',/\b(igreja|dizimo|doacao|pentecostal|paroquia)\b/],['saude',/\b(drog\w*|farmac\w*|raia|hospital|clinica|odonto\w*|dentista|laboratorio)\b/],['transporte',/\b(posto|estacionam\w*|park|conectcar|sem parar|uber|99app|99 ?tecnologia|combustive\w*|oleo|pedagio|metro|sptrans|auto pecas|oficina)\b/],['mercado',/\b(supermercados?|mercado(?! (pago|livre))|paes|padaria|panificadora|hortifruti|atacad\w*|assai|carrefour|pao de acucar|oxxo|acougue|mercearia)\b/],['comer',/\b(restaurante?|food|lanch\w*|ifood|burg\w*|pizza\w*|sorvet\w*|bar|cafe|churrasc\w*|marmit\w*)\b|restaurant/],['assina',/\b(netflix|spotify|ebanx|google|apple|amazon|prime|disney|hbo|youtube|streaming)\b/],['casa',/\b(claro|vivo|tim|oi|enel|sabesp|energia|agua|gas|luz|internet|aluguel|condominio|caixa economica|comgas|cpfl|cemig|light|copasa)\b/],['estudo',/\b(educacao|educacional|faculdade|escola|colegio|curso|vstp|seguro|seguradora)\b/]];
const APEL=[[/\brealize\b/,'Cartão Renner'],[/\bcsf\b/,'Cartão Carrefour ou Atacadão'],[/\bbradescard\b/,'Cartão Bradescard'],[/\bdm financeira\b/,'Cartão DM'],[/\b(nu pagamentos|nubank)\b/,'Nubank'],[/\bzippi\b/,'Zippi'],[/\blatam pass\b/,'Cartão Itaú Latam'],[/\bvstp\b/,'Mensalidade VSTP'],[/\bclaro\b/,'Claro'],[/\bvivo\b/,'Vivo']];
const DDIA=['mercado','comer','transporte','saude'];
function tipoEx(d,v,tit){
  const n=seNome(d);if(tit&&n.includes(seNome(tit)))return'interno';
  if(v>0)return /\b(aplic\w*|cofrinhos?|resgate|rend pago|rendimentos?|saldo|estorno|devolucao)\b/.test(n)?'interno':/\b(salario|remuneracao|folha|proventos?|adiantamento|13o?)\b/.test(n)?'salario':'renda';
  const r=RE.find(x=>x[1].test(n));if(r)return r[0];return /\bboleto\b/.test(n)?'boleto':/\b(pix|ted|doc|transf\w*)\b/.test(n)?'pessoas':'outros';
}
const rotEx=d=>{const n=seNome(d);return APEL.find(x=>x[0].test(n))?.[1]||d.replace(/^(pagamento de (pix qr( code)?|boleto|seguro|imposto|fatura)|pix (enviado|recebido|autom[aá]tico|qr( code)?)|compra d[eé]bito|compra (no )?(cart[aã]o|d[eé]bito)|sa[ií]da|entrada( de)?|d[eé]b(ito)?\.? aut\w*)\s+/i,'').replace(/\d{2}\/\d{2}(\/\d{2,4})?|\d{5,}/g,'').replace(/\s+/g,' ').trim().slice(0,40)||d.slice(0,40)};
const VAL=/^-?\s?(R\$\s?)?-?\d{1,3}(\.\d{3})*,\d\d\s?[-CD]?$/;
const valEx=s=>{s=String(s).trim();const n=/-|D$/.test(s);return cent(s)*(n?-1:1)};
/* PDF: cada data no começo da linha abre um lançamento; o texto em volta pertence à data mais próxima. */
function linhasPdf(pags){
  const r=[];for(const p of pags){const it=p.filter(x=>x.s.trim()).map(x=>({...x,s:x.s.trim()})),an=[];
    for(const x of it){const m=x.s.match(/^(\d{2}\/\d{2}\/\d{4})\b\s*(.*)$/);if(m&&x.x<150){an.push({y:x.y,x:x.x,d:m[1],t:m[2]?[{x:x.x+1,y:x.y,s:m[2]}]:[]});x.uso=1}}
    an.sort((a,b)=>b.y-a.y);for(const x of it){if(x.uso)continue;const a=an.reduce((m,k)=>!m||Math.abs(k.y-x.y)<Math.abs(m.y-x.y)?k:m,null);if(a&&Math.abs(a.y-x.y)<18)a.t.push(x)}
    for(const a of an){const v=a.t.filter(x=>VAL.test(x.s)&&Math.abs(x.y-a.y)<6).sort((p,q)=>p.x-q.x);if(!v.length)continue;const d=a.t.filter(x=>!VAL.test(x.s)).sort((p,q)=>Math.abs(p.x-q.x)>25?p.x-q.x:q.y-p.y).reduce((t,x,i,l)=>{const p=l[i-1];return t+(p&&!(p.y===x.y&&x.x-p.x-(p.w||0)<1.5)?' ':'')+x.s},'');r.push([a.d.split('/').reverse().join('-'),d,valEx(v[0].s)])}}
  return r;
}
function linhasTxt(t){
  const r=[];if(/<STMTTRN>/i.test(t)){for(const b of t.split(/<STMTTRN>/i).slice(1)){const c=k=>b.match(new RegExp('<'+k+'>([^<\\r\\n]*)','i'))?.[1].trim()||'',d=c('DTPOSTED'),v=Number(c('TRNAMT').replace(',','.'));if(/^\d{8}/.test(d)&&v)r.push([`${d.slice(0,4)}-${d.slice(4,6)}-${d.slice(6,8)}`,c('MEMO')||c('NAME'),Math.round(v*100)])}return r}
  for(const l of t.split(/\r?\n/)){const sp=l.includes(';')?';':l.includes('\t')?'\t':',',c=(l.match(new RegExp(`("[^"]*"|[^${sp}]*)(${sp}|$)`,'g'))||[]).map(x=>x.replace(new RegExp(sp+'$'),'').replace(/^"|"$/g,'').trim()),i=c.findIndex(x=>/^(\d{2}\/\d{2}\/\d{4}|\d{4}-\d{2}-\d{2})$/.test(x));if(i<0)continue;
    const d=c[i].includes('/')?c[i].split('/').reverse().join('-'):c[i],vs=c.map((x,k)=>k===i?null:VAL.test(x)?valEx(x):/^-?\d+(\.\d{1,2}|,\d{1,2})?$/.test(x)&&/[.,]/.test(x)?Math.round(Number(x.replace(',','.'))*100):null),k=vs.findIndex(x=>x!==null);if(k<0||!vs[k])continue;r.push([d,c.filter((x,q)=>q!==i&&vs[q]===null).join(' '),vs[k]])}
  return r;
}
let ex=null,exErro='';
function lerExtrato(l,tit){
  const h=hoje();l=l.filter(x=>dataOk(x[0])&&x[0]<=h&&x[2]&&!/^\s*saldo\b/i.test(x[1])&&!/\bsaldo (do dia|anterior|total|final|em conta)/i.test(x[1])).map(([data,d,v])=>({data,d,v,t:tipoEx(d,v,tit),r:rotEx(d)}));
  if(!l.length)throw'Não encontrei lançamentos com data completa e valor.';
  l.sort((a,b)=>a.data.localeCompare(b.data));const de=l[0].data,ate=l.at(-1).data,ms=Math.max(1,(dias(de,ate)+1)/30),tot={};
  for(const x of l)if(x.t!=='interno')tot[x.t]=(tot[x.t]||0)+Math.abs(x.v);
  const g={};for(const x of l)if(x.v<0&&['cartao','casa','estudo','assina','boleto'].includes(x.t))(g[seNome(x.r)]??={r:x.r,t:x.t,l:[]}).l.push(x);
  return{l,de,ate,ms,tot,n:l.length,rep:Object.values(g).map(x=>({...x,k:seNome(x.r),tot:soma(x.l,y=>-y.v),m:new Set(x.l.map(y=>y.data.slice(0,7))).size,u:x.l.at(-1)})).sort((a,b)=>(b.t==='cartao')-(a.t==='cartao')||b.tot-a.tot)};
}
const noApp=r=>{const h=somaDias(hoje(),-40);return gastos.some(g=>(!g.pagoEm||g.data>=h)&&(parecido(r,nomeG(g))||parecido(r,cred(g.cred)?.nome)))};
function vExtrato(){
  let o=segA();
  if(!LOCAL?.pdf)return o+'<div class="card"><p>A leitura do extrato funciona no app instalado no celular.</p></div>';
  const bot=t=>`<button class="p" data-ex="ler" style="width:100%;min-height:54px">${t}</button>`;
  if(!ex){const e=cfg.ext;return o+`<div class="card"><h2>Traga o extrato do banco</h2><p>O app soma seus gastos, acha dívidas que não estão lançadas e mostra onde cortar.</p><ol class="pas"><li>No app do banco, abra o extrato e escolha 90 dias.</li><li>Salve em PDF, OFX ou CSV, em Arquivos.</li><li>Toque abaixo e escolha o arquivo.</li></ol><p id="ex-erro" class="venc" role="alert">${esc(exErro)}</p>${bot('Escolher arquivo')}<p class="m" style="margin-top:10px">O extrato é lido só neste celular e não fica guardado.</p></div>${e?`<div class="card"><h2>Do último extrato</h2><p>De ${curto(e.de)} a ${curto(e.ate)}. Mercado, comer fora, transporte e saúde: cerca de <b>${fmt(e.dia)}</b> por mês.</p><p class="m">O plano separa ${fmt(diaMes())} por mês.</p></div>`:''}`}
  const ig=cfg.exIg||{},pm=v=>Math.round(v/ex.ms),fora=ex.rep.filter(x=>!ig[x.k]&&!noApp(x.r)&&(x.t==='cartao'||x.t==='boleto'||x.m>1)),h=hoje(),ab=gastos.filter(g=>!g.pagoEm),us=new Set(),quit=[];
  for(const x of ex.l)if(x.v<0&&x.t!=='interno'){const g=ab.find(g=>!us.has(g.id)&&g.valor===-x.v&&Math.abs(dias(g.data,x.data))<=35);if(g){us.add(g.id);quit.push({g,x})}}
  o+=`<div class="card"><h2>De ${curto(ex.de)} a ${curto(ex.ate)}</h2><div class="ct3" style="margin-top:8px"><p><span>${ex.tot.salario?'Salário':'Entrou'} por mês</span><b class="n">${fmt(pm(ex.tot.salario||ex.tot.renda||0))}</b></p><p><span>Saiu por mês</span><b class="n">${fmt(pm(soma(Object.entries(ex.tot).filter(([k])=>k!=='renda'&&k!=='salario'),x=>x[1])))}</b></p><p><span>Dia a dia por mês</span><b class="n">${fmt(cfg.ext.dia)}</b></p></div><p class="m">Médias de ${ex.n} lançamentos. Transferências entre suas contas e aplicações ficam de fora quando o app reconhece. O plano separa ${fmt(diaMes())} por mês para o dia a dia.</p>${ex.tot.salario&&ex.tot.renda?`<p style="margin-top:8px">Também entraram <b>${fmt(pm(ex.tot.renda))}</b> por mês de outras origens. Se for empréstimo ou dinheiro que volta, não conte com ele.</p>`:''}</div>`;
  if(quit.length)o+=`<div class="card"><h2>Já pagou estas?</h2><p class="m">Há no extrato um pagamento de mesmo valor.</p>${quit.map(({g,x},i)=>`<div class="li ${i?'':'f'}"><span style="flex:1"><b>${esc(nomeG(g))}</b><span class="m">${fmt(g.valor)} em ${curto(x.data)}</span></span><button data-exp="${esc(g.id)}" data-dt="" data-d="${x.data}">Conferir</button></div>`).join('')}</div>`;
  if(fora.length)o+=`<div class="card"><h2>${fora.length===1?'1 pagamento não está':fora.length+' pagamentos não estão'} no app</h2><p class="m">Se ainda tiver o que pagar, lance com o valor e a data certos.</p>${fora.map((x,i)=>`<div class="li ${i?'':'f'}" style="display:block"><p class="row"><b>${esc(x.r)}</b><b class="n">${fmt(pm(x.tot))} por mês</b></p><p class="m">${TE[x.t]}. ${x.l.length===1?'1 pagamento':x.l.length+' pagamentos'}, o último de ${fmt(-x.u.v)} em ${curto(x.u.data)}.</p><div class="bts"><button data-exl="${esc(x.k)}">Lançar</button><button data-exi="${esc(x.k)}">Não preciso</button></div></div>`).join('')}</div>`;
  const cor=[];if(ex.tot.juros)cor.push([`${fmt(pm(ex.tot.juros))} por mês em juros, IOF e tarifas`,'Saia do limite da conta e peça ao banco para tirar tarifas.']);if(ex.tot.comer)cor.push([`${fmt(pm(ex.tot.comer))} por mês comendo fora`,`Cortando metade, sobram ${fmt(Math.round(pm(ex.tot.comer)/2))} por mês.`]);if(ex.tot.assina)cor.push([`${fmt(pm(ex.tot.assina))} por mês em assinaturas`,'Fique com uma e pause as outras até as dívidas acabarem.']);if((ex.tot.pessoas||0)>((ex.tot.salario||0)+(ex.tot.renda||0))*.1)cor.push([`${fmt(pm(ex.tot.pessoas))} por mês em Pix para pessoas`,'Veja o que é gasto da casa, empréstimo ou ajuda, e combine um limite.']);
  if(cor.length)o+=`<div class="card"><h2>Onde dá para cortar</h2>${cor.map((x,i)=>`<div class="li ${i?'':'f'}" style="display:block"><b>${x[0]}</b><p class="m">${x[1]}</p></div>`).join('')}</div>`;
  o+=det('ex-t','Para onde foi o dinheiro','',Object.entries(ex.tot).filter(([k])=>k!=='renda'&&k!=='salario').sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<details><summary style="gap:8px"><span style="flex:1">${TE[k]}</span><b class="n">${fmt(v)}</b></summary>${ex.l.filter(x=>x.t===k&&(k==='renda'?x.v>0:x.v<0)).reverse().slice(0,60).map(x=>`<p class="row" style="padding:5px 0"><span class="m">${curto(x.data)} ${esc(x.r)}</span><span class="n">${fmt(-x.v)}</span></p>`).join('')}</details>`).join('')+'<p class="m">Somas de todo o período. O app separa pelo nome e pode errar.</p>');
  return o+`<div class="card"><p id="ex-erro" class="venc" role="alert">${esc(exErro)}</p><div class="bts"><button data-ex="ler">Trazer outro</button><button data-ex="fim">Fechar extrato</button></div></div>`;
}
function acaoEx(a){
  if(a==='fim'){ex=null;exErro='';vAnalise();return scrollTo(0,0)}
  const i=document.createElement('input');i.type='file';i.accept='.pdf,.ofx,.csv,.txt,application/pdf,text/csv,text/plain';
  i.onchange=async()=>{const f=i.files[0];if(!f)return;exErro='';const e=$('ex-erro');if(e)e.textContent='Lendo o extrato…';
    try{if(f.size>2e7)throw'Este arquivo é grande demais.';const b=await f.arrayBuffer();let l,tit='';
      if(new TextDecoder('latin1').decode(b.slice(0,5))==='%PDF-'){const p=await LOCAL.pdf(b);l=linhasPdf(p);const cab=(p[0]||[]).map(x=>x.s.trim()).filter(Boolean),q=cab.findIndex(s=>/\bCPF\b/.test(s));tit=[cab[q]?.split(/CPF/)[0],cab[q-1]].map(s=>(s||'').trim()).find(s=>/^[A-ZÀ-Ú ]{8,}$/.test(s)&&s.includes(' '))||''}
      else{let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{t=new TextDecoder('windows-1252').decode(b)}l=linhasTxt(t)}
      ex=lerExtrato(l,tit);an='extrato';await gravaCfg({ext:{em:hoje(),de:ex.de,ate:ex.ate,dia:Math.round(soma(DDIA,k=>ex.tot[k]||0)/ex.ms)}});scrollTo(0,0)}
    catch(x){exErro=x?.name==='PasswordException'?'Este PDF tem senha. Salve uma cópia sem senha ou use OFX.':typeof x==='string'?x+' Tente OFX ou CSV.':'Não consegui ler este arquivo. Tente OFX ou CSV.'}
    vAnalise()};i.click();
}
function vAnalise(){
  if(an==='plano')return $('v-analise').innerHTML=vMeuPlano();if(an==='extrato')return $('v-analise').innerHTML=vExtrato();
  const a=analisar(),nm=mesAno(a.pm),gap=a.fixo-a.renda,ct=soma(a.corta,x=>x.v),p=a.renda?Math.round(a.fixo*100/a.renda):0,pc=x=>pct(x,1);
  const li=(x,i)=>`<div class="la ${i?'':'f'}"><button class="l li f" style="width:100%" data-pagar="${esc(x.g.id)}"><span class="ic ${sit(x.g)[0]==='atraso'?'atraso':''}">${x.o}</span><span style="flex:1"><span class="row"><b>${esc(x.g.desc||nomeCat(x.g.cat))}</b><b class="n">${fmt(x.g.valor)}</b></span>${quando(x.g.data,a.h)}<span class="m" style="display:block">${TIPOS[x.t].r}</span><span class="m" style="display:block">Esperar 30 dias: cerca de <b>${fmt(x.e.c)}</b> a mais (${pc(x.e.p)}).</span></span></button><div class="bts" style="margin:0 0 4px 56px">${chip(x.g)}</div></div>`;
  a.ab.forEach((x,i)=>x.o=i+1);const sim=a.ab.filter(x=>x.cabe),nao=a.ab.filter(x=>!x.cabe),esp=nao.filter(x=>[2,3].includes(TIPOS[x.t].p)).sort((x,y)=>x.e.j-y.e.j||x.g.valor-y.g.valor),jrs=nao.filter(x=>TIPOS[x.t].p===2)[0];
  let o=segA();
  if(!a.renda&&!a.ab.length)return $('v-analise').innerHTML=o+'<div class="card"><p>Para analisar, preciso saber quanto você recebe e quais contas tem a pagar.</p><div class="bts"><button class="p" data-ir="orc">Dizer quanto recebo</button><button data-novo>Lançar uma conta</button></div></div>';
  o+=`<div class="card"><p>${a.saldo<0?'Faltam':'Sobram'} até ${curto(a.fim)}</p><p class="n ${a.saldo<0?'neg':'pos'}" style="font-size:30px">${fmt(Math.abs(a.saldo))}</p><div class="ct3" style="margin-top:8px"><p><span>Em caixa hoje</span><b class="n ${corCx(a.cx)}">${fmt(a.cx)}</b></p><p><span>Vai receber até lá, ainda não caiu</span><b class="n">${fmt(a.rec)}</b></p><p><span>Contas a pagar</span><b class="n">${fmt(a.tot)}</b></p></div></div>`;
  if(a.falta.length)o+=`<div class="aviso n1"><b>Esta análise ainda está incompleta</b><div class="bts">${a.falta.map(x=>`<button data-ir="${x[1]}">${x[0]}</button>`).join('')}</div></div>`;
  if(a.renda&&a.fixo)o+=`<div class="aviso ${gap>0?'n2':'n1'}"><b>As contas de ${nm} já levam ${p}% do que você recebe</b><p>${gap>0?`Faltam ${fmt(gap)} naquele mês. ${ct?ct>=gap?`Cortar lazer e assinaturas (${fmt(ct)}) já resolve.`:`Cortar lazer e assinaturas ajuda só ${fmt(ct)}. É preciso negociar dívidas ou aumentar a renda.`:'Não há lazer nem assinatura para cortar. É preciso negociar dívidas ou aumentar a renda.'}`:`Sobram ${fmt(-gap)} para mercado, imprevistos e reserva.`}</p>${a.div?`<p style="margin-top:6px">Só as dívidas levam ${Math.round(a.div*100/a.renda)}% da renda.</p>`:''}${a.emp?`<p style="margin-top:6px">${fmt(a.emp)} são da empresa. Veja se a empresa pode pagar.</p>`:''}</div>`;
  if(sim.length)o+=`<div class="card"><h2>Pague nesta ordem</h2><p class="m">O dinheiro de até ${curto(a.fim)} cobre ${nao.length?'estas':'todas'}. Primeiro o essencial, depois os juros mais altos.</p>${sim.map(li).join('')}</div>`;
  if(nao.length)o+=`<div class="card"><h2>Não cabe no que você tem e vai receber</h2><p class="m">Somam ${fmt(soma(nao,x=>x.g.valor))}. Negocie antes de atrasar, começando pela primeira.</p>${nao.map(li).join('')}${a.disp>0&&jrs?`<p style="margin-top:12px">Ainda restam <b>${fmt(a.disp)}</b>. Pergunte quanto é o mínimo de ${esc(jrs.g.desc||nomeCat(jrs.g.cat))}: abater uma parte já diminui os juros.</p>`:''}${new Set(esp.map(x=>x.g.cred||x.g.desc)).size>1?`<p style="margin-top:12px">Se uma dívida tiver que esperar, <b>${esc(esp[0].g.desc||nomeCat(esp[0].g.cat))}</b> é a que cresce menos: ${esp[0].e.j?`juros de ${pc(esp[0].e.j)} ao mês`:'só multa e juros de atraso'}.</p>`:''}<p class="m">Atrasar pode sujar o nome e gerar cobrança. Confirme com quem você deve.</p></div>`;
  if(a.corta.length||a.sobe.length)o+=`<div class="card"><h2>Onde cortar</h2>${a.corta.map((x,i)=>`<div class="li ${i?'':'f'}" style="display:block"><p class="row"><b>${esc(x.n)}</b><b class="n">${fmt(x.v)}</b></p><p class="m">Dá para cancelar ou pausar.${x.a>x.v?` No que já está lançado, economiza ${fmt(x.a)}.`:''}</p></div>`).join('')}${a.sobe.map(x=>`<div class="li" style="display:block"><p class="row"><b>${esc(x.n)}</b><b class="n">${fmt(x.v)}</b></p><p class="m">${x.l&&x.v>x.l?`Passou ${fmt(x.v-x.l)} do seu limite neste mês.`:`Subiu ${Math.round((x.v/x.md-1)*100)}% contra a média dos meses anteriores (${fmt(x.md)}).`}</p></div>`).join('')}</div>`;
  o+=`<div class="bts" style="margin:0 0 14px"><button class="p" data-an="plano" style="width:100%">Ver meu plano para zerar as dívidas</button></div><div class="card"><h2>Resumo para a assessoria</h2><p>Copie e cole na conversa com o Claude. Leva nomes e valores das contas, sua renda e seu saldo. Não leva telefone, e-mail nem Pix.</p><div class="bts"><button class="p" data-res style="width:100%">Copiar resumo</button></div>${det('res','Ver o que vai no resumo','',`<pre style="white-space:pre-wrap;font:14px/1.45 inherit;font-family:inherit;margin:0">${oculto?'Toque no olho, no alto, para ver.':esc(resumo(a))}</pre>`)}</div>`;
  o+=`<p class="m" style="margin:0 4px 14px">Os custos são estimativas: juros, mais 1% ao mês de atraso e 2% de multa.</p>${fonteTx().replace('class="m"','class="m" style="margin:0 4px 14px"')}`;
  $('v-analise').innerHTML=o;
}
function resumo(a=analisar()){return veja(()=>{
  const L=['Resumo da Carteira DFTV, em '+curto(a.h),'',`Renda por mês: ${fmt(a.renda)} (vale ${fmt(cfg.vale)} no dia ${Number(cfg.dVale)||15}, pagamento ${fmt(cfg.pag)} no dia ${Number(cfg.dPag)||30})`,`Em caixa: ${temCaixa()?fmt(a.cx):'não informado'}`,`Até ${curto(a.fim)}: ainda recebe ${fmt(a.rec)}, tem ${fmt(a.tot)} a pagar, ${a.saldo<0?'faltam':'sobram'} ${fmt(Math.abs(a.saldo))}`,`Contas de ${mesAno(a.pm)}: ${fmt(a.fixo)}, sendo ${fmt(a.div)} de dívidas`,'','Contas a pagar em 30 dias, na ordem sugerida pelo app:'];
  a.ab.forEach((x,i)=>L.push(`${i+1}. ${x.g.desc||nomeCat(x.g.cat)}: ${fmt(x.g.valor)}, vencimento ${curto(x.g.data)}, ${sit(x.g)[1].toLowerCase()}, ${TIPOS[x.t].n.toLowerCase()}${x.g.emp?', empresa':''}${x.g.de?`, ${x.g.n} de ${x.g.de}`:''}, ${x.e.j?`juros ${pct(x.e.j,1)} ao mês (${x.e.o})`:'sem juros conhecidos, só multa e juros de atraso'}, ${x.cabe?'cabe':'não cabe'} no dinheiro`));if(!a.ab.length)L.push('Nenhuma.');
  const cs=credores.filter(c=>deve(c)||c.limite);if(cs.length){L.push('','Dívidas e cartões:');for(const c of cs)L.push(`- ${c.nome}: ${[deve(c)?'deve '+fmt(deve(c)):'',c.juros?pct(c.juros,2)+' ao mês':'',c.limite?`limite ${fmt(c.limite)}, usado ${fmt(usado(c))}`:''].filter(Boolean).join(', ')}`)}
  const ym=a.h.slice(0,7),k=situ(gastos,ym).slice(1).filter(x=>x.g);if(k.length){L.push('',`Gastos de ${mesAno(ym)} por tipo:`);for(const x of k)L.push(`- ${x.nome}: ${fmt(x.g)}${x.l?`, limite ${fmt(x.l)}`:''}`)}
  if(invest.length){L.push('','Investimentos:');for(const x of invest)L.push(`- ${x.nome}: ${fmt(x.atual||0)}`)}
  if(faltam().length)L.push('',`Contas ainda sem valor atual: ${faltam().map(x=>x.nome).join(', ')}.`);
  return L.join('\n')})}
function vInvestir(){
  const T=TX().t,it=rende().sort((a,b)=>b.v-a.v),mx=Math.max(1,...it.map(x=>x.v-100000)),ap=soma(invest,x=>x.aplicado||0),at=soma(invest,x=>x.atual||0),atr=gastos.some(g=>!g.pagoEm&&g.data<hoje());
  $('v-investir').innerHTML=titulo('Investir')+`<div class="card"><h2>Seus investimentos</h2>${invest.length?`<p class="n" style="font-size:25px;margin-top:4px">${fmt(at)}</p><p>${at>=ap?'Rendeu':'Perdeu'} ${fmt(Math.abs(at-ap))}${ap?` (${pct((at-ap)*100/ap,2)})`:''} sobre ${fmt(ap)} aplicados.</p>${invest.map((x,i)=>`<button class="l li ${i?'':'f'}" style="width:100%" data-dg="invest" data-id="${esc(x.id)}">${ico('investir')}<span style="flex:1"><b>${esc(x.nome)}</b><span class="m">${esc(x.onde||'')}${x.desde?` desde ${curto(x.desde)}`:''}</span></span><span style="text-align:right"><b class="n">${fmt(x.atual||0)}</b><span class="m">${x.atual>=x.aplicado?'+':'−'} ${fmt(Math.abs(x.atual-x.aplicado))}</span></span></button>`).join('')}`:'<p class="m">Cadastre o que você já aplicou para ver quanto está rendendo.</p>'}<div class="bts"><button class="p" data-dg="invest">Adicionar investimento</button></div></div>
  <div class="card"><h2>Quanto R$ 1.000 viram em 1 ano</h2><p class="m">Do que rende mais para o que rende menos, já sem impostos.</p><div id="inv">${it.map(x=>`<div style="padding:10px 0"><p class="row"><b>${esc(x.n)}</b><b class="n">${fmt(x.v)}</b></p><span class="lm"><u style="width:${Math.max(0,(x.v-100000)*100/mx)}%"></u></span><p class="m">Onde: ${esc(x.o)}</p></div>`).join('')}</div><p class="m">Estimativa com as taxas de hoje: Selic de ${pct(T.selic.v,2)} e CDI de ${pct(T.cdi.v,2)} ao ano. A inflação de 12 meses é de ${pct(T.ipca.v,2)}. LCI e LCA emitidas a partir de 2027 pagam 5% de imposto. É uma comparação, não uma recomendação.</p>${fonteTx()}</div>
  <div class="aviso ${atr?'n2':'n1'}"><b>Dívida costuma custar mais do que o investimento rende</b><p>O rotativo do cartão cobrava em média ${pct(T.rotativo.v,1)} ao ano em ${mesAno(T.rotativo.em)}.${atr?' Você tem conta em atraso.':''}</p></div>`;
}
const CORES=[['Laranja','#f26a1b,#ffd2ad'],['Azul','#3d5f96,#0b1526'],['Prata','#fff,#b9c0c8'],['Laranja e azul','#ff9a55,#1f3f73'],['Grafite','#5a5e66,#7a3a14'],['Verde','#23887c,#0c3a4b'],['Azul claro','#ffffff,#b4d6f7'],['Roxo','#b8605a,#4b3183 45%'],['Pêssego','#fde7d6,#ffb98a'],['Azul vivo','#2f62b8,#16305f'],['Terracota','#c9702e,#34508f']],ORDC=[7,6,10,8,11,9,3,2,5,4,1],CLARAS=[7,9,3,1];
const LAY9=[9,'Tudo na primeira tela','Caixa em cima e contas embaixo, por situação.','<rect x="8" y="10" width="46" height="16" rx="5"/><rect x="8" y="30" width="14" height="10" rx="4"/><rect x="24" y="30" width="14" height="10" rx="4" opacity=".6"/><rect x="40" y="30" width="14" height="10" rx="4" opacity=".6"/><rect x="8" y="44" width="46" height="36" rx="5"/>'],LAY=[['Vidro','Cartões em lista, um assunto por vez.','<rect x="8" y="10" width="46" height="24" rx="5"/><rect x="8" y="38" width="46" height="18" rx="5"/><rect x="8" y="60" width="46" height="18" rx="5"/>'],['Círculo','Um círculo mostra quanto do mês já foi usado.','<circle cx="31" cy="28" r="16" fill="none" stroke="#fff" stroke-width="6"/><rect x="8" y="52" width="13" height="12" rx="3"/><rect x="24.500" y="52" width="13" height="12" rx="3"/><rect x="41" y="52" width="13" height="12" rx="3"/><rect x="8" y="68" width="46" height="12" rx="4"/>'],['Lista','Linhas diretas, como os Ajustes do iPhone.','<rect x="8" y="10" width="30" height="7" rx="3"/><rect x="8" y="23" width="46" height="11" rx="3"/><rect x="8" y="37" width="46" height="11" rx="3"/><rect x="8" y="51" width="46" height="11" rx="3"/><rect x="8" y="65" width="46" height="11" rx="3"/>'],['Blocos','Quadros coloridos, como os widgets.','<rect x="8" y="10" width="46" height="20" rx="5"/><rect x="8" y="34" width="21" height="21" rx="5"/><rect x="33" y="34" width="21" height="21" rx="5"/><rect x="8" y="59" width="21" height="21" rx="5"/><rect x="33" y="59" width="21" height="21" rx="5"/>'],['Carteira','Cartões empilhados, como na Carteira da Apple.','<rect x="8" y="12" width="46" height="26" rx="5" opacity=".55"/><rect x="8" y="24" width="46" height="26" rx="5" opacity=".7"/><rect x="8" y="36" width="46" height="26" rx="5" opacity=".85"/><rect x="8" y="48" width="46" height="30" rx="5"/>']];
const FUNDO=['#c24d0c','#1c3761','#6d7681','#31558c','#33363c'];
function vCor(){const at=cfg.lay||1,tm=cfg.tema||1;$('v-cor').innerHTML=voltar()+titulo('Cores e layout','Toque para trocar quando quiser. Seus dados não mudam.')+`<div class="card"><h2>Cores</h2><p class="m" style="margin-bottom:12px">A cor muda na hora, em todas as telas.</p><div class="tm">${ORDC.map(n=>`<button data-tema="${n}" aria-pressed="${tm===n}" class="${CLARAS.includes(n)?'cl':''}" style="background:linear-gradient(160deg,${CORES[n-1][1]})">${CORES[n-1][0]}${tm===n?' ✓':''}</button>`).join('')}</div><div class="bts"><button class="p" data-ir="inicio" style="width:100%">Ver como ficou no Início</button></div></div><div class="card"><h2>Layout</h2><p class="m" style="margin-bottom:12px">Muda a organização do Início.</p><div class="lay">${[LAY9,...LAY.map((l,i)=>[i+1,...l])].map(l=>`<button data-lay="${l[0]}" aria-pressed="${at===l[0]}"><svg viewBox="0 0 62 92" aria-hidden="true"><rect width="62" height="92" fill="${l[0]===9?'#1d4fa8':FUNDO[l[0]-1]}"/><g fill="#fff">${l[3]}</g></svg><span><b>${l[0]}. ${l[1]}${at===l[0]?' ✓':''}</b><span class="m">${l[2]}</span></span></button>`).join('')}</div></div>`}

/* Dicas: uma por tela, até a pessoa tocar em Entendi. O botão Dicas mostra tudo de novo. */
const DICAS={parcelas:'diga quantas são no total e qual é a próxima. O app calcula quantas faltam e já coloca as datas.',analise:'<b>Meu plano</b> diz o que pagar com cada dinheiro que entra. <b>Extrato</b> lê o arquivo do banco e acha gastos e dívidas.',inicio:'no alto, o <b>olho</b> mostra os valores, <b>Cores</b> serve para trocar a cor e o layout e <b>Dicas</b> mostra onde fica tudo.',gastos:'toque no nome para corrigir. Toque em <b>Pendente</b> para marcar como paga e em <b>Pago</b> para desfazer. As setas no alto trocam o mês.',conferir:'toque na conta, digite o valor atual e escolha a data completa do vencimento, depois toque em <b>Salvar</b>. Se a conta não existe mais, toque em <b>Não tenho mais</b>.',orc:'aqui você diz quanto recebe, quanto tem no banco e o máximo para cada tipo de gasto.',cartoes:'toque em <b>Informar limite</b> para o app dizer quanto está livre e qual cartão usar.',dividas:'pagou? Toque em <b>Pendente</b> ou <b>Em atraso</b>. Para desfazer, toque em <b>Pago</b>. Em <b>Contatos</b> você guarda telefone e Pix.',fichas:'toque em um nome para salvar telefone, e-mail e chave Pix.',investir:'aqui você compara quanto rende cada aplicação e anota o que já investiu.',ficha:'toque em <b>Editar ficha</b> para salvar telefone, e-mail e chave Pix.',rel:'escolha <b>Por mês</b>, <b>Ano inteiro</b> ou <b>Histórico</b>. Toque em um mês para ver os valores.',plano:'digite quanto consegue separar por mês e toque em <b>Calcular</b>.',juros:'preencha os campos e o resultado aparece embaixo.',avisos:'você só precisa criar os lembretes de novo quando lançar contas novas.'};
let antesAj='inicio';
const ONDE=[['Ver o plano para zerar as dívidas','analise'],['Trazer o extrato do banco','analise'],['Lançar as parcelas que faltam de uma dívida','parcelas'],['Saber o que pagar primeiro e onde cortar','analise'],['Copiar um resumo para a assessoria','analise'],['Mostrar ou esconder os valores','seg'],['Trocar o layout ou as cores','cor'],['Ver as contas da planilha e colocar os valores','conferir'],['Dizer quanto recebo e quanto tenho na conta','orc'],['Pagar uma conta ou ver o que está em atraso','dividas'],['Salvar telefone e chave Pix de quem eu devo','fichas'],[LOCAL?'Salvar ou trazer uma cópia de segurança':'Levar meus dados para outro app','copia'],['Ver o crédito livre dos cartões','cartoes'],['Ver tudo que lancei no mês','gastos'],['Ver o que já paguei em 1, 3, 6, 9 ou 12 meses','hist'],['Ver os gráficos e a análise do ano','rel'],['Montar um plano para sair do vermelho','plano'],['Calcular os juros de um parcelamento','juros'],['Comparar investimentos','investir'],['Receber avisos das contas no celular','avisos'],['Proteger o app com Face ID ou senha','seg']];
function vOnde(){const o=voltar(antesAj,'Voltar')+titulo('Dicas e ajuda')+(DICAS[antesAj]?`<div class="dica"><p><b>Na tela em que você estava:</b> ${DICAS[antesAj]}</p></div>`:'')+`<div class="card"><h2>Onde fica cada coisa</h2><p class="m">Toque e eu levo você até lá.</p><button class="l li f" style="width:100%" data-novo><span style="flex:1"><b>Lançar um gasto ou um valor recebido</b></span><span aria-hidden="true">›</span></button>${ONDE.filter(x=>x[1]!=='conferir'||conferir.length).map(x=>`<button class="l li" style="width:100%" data-ir="${x[1]}"><span style="flex:1"><b>${x[0]}</b></span><span aria-hidden="true">›</span></button>`).join('')}</div>`;if($('onde').dataset.o!==o){$('onde').dataset.o=o;$('onde').innerHTML=o}}

/* Lembretes: arquivo de calendário com um evento por conta, sem valores, com alerta alguns dias antes e no dia. */
const droid=/Android/i.test(navigator.userAgent);
let baixar=null,calN=3,calNovas=true;
const contasCal=()=>{const h=hoje(),ate=somaDias(noDia(maisMes(h.slice(0,7),calN),Number(h.slice(8))),0);return gastos.filter(g=>!g.pagoEm&&g.data>=h&&g.data<=ate&&(!cfg.calTs||!calNovas||g.data>(cfg.calAte||'')||(g.em||0)>cfg.calTs)).sort((a,b)=>a.data.localeCompare(b.data))};
const dicasCal=()=>{if(cfg.calDic===false)return[];const h=hoje(),fim=noDia(maisMes(h.slice(0,7),calN),Number(h.slice(8))),r=rendas(24).map(x=>({id:'dica-'+x.data,data:x.data,t:'Entrou dinheiro? Veja o que pagar primeiro'}));for(const x of passosP())if((x.ate||x.de)>=h)r.push({id:'passo-'+x.k.replace(/[^a-z0-9]/g,'').slice(0,40),data:x.de>h?x.de:x.ate||x.de,t:'Você tem um passo do plano para fazer'});for(let d=somaDias(semana(),7);d<=fim;d=somaDias(d,7))r.push({id:'dica-s-'+d,data:d,t:'Dica da semana: veja quanto dá para gastar'});return r.filter(x=>x.data<=fim&&(!cfg.calTs||!calNovas||x.data>(cfg.calAte||'')))};
function ics(l){
  const t=x=>String(x).replace(/\\/g,'\\\\').replace(/[;,]/g,'\\$&').replace(/\r?\n/g,' '),c=new TextEncoder(),z=new Date().toISOString().replace(/[-:]|\.\d+/g,''),av=cfg.perto??3;
  const dobra=x=>{let o='',n=0;for(const k of x){const b=c.encode(k).length;if(n+b>74){o+='\r\n ';n=1}o+=k;n+=b}return o};
  const al=(q,m)=>['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+m,'TRIGGER:'+q,'END:VALARM'];
  return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Minhas contas//PT-BR','CALSCALE:GREGORIAN','METHOD:PUBLISH',...dicasCal().flatMap(x=>['BEGIN:VEVENT','UID:'+x.id+'@minhas-contas','DTSTAMP:'+z,'DTSTART:'+x.data.replace(/-/g,'')+'T090000','DTEND:'+x.data.replace(/-/g,'')+'T091500','SUMMARY:'+t(x.t),'DESCRIPTION:Abra a Carteira DFTV. A dica do dia aparece no Início.',...al('PT0S',t(x.t)),'END:VEVENT']),...l.flatMap(g=>{const n=t(g.desc||nomeCat(g.cat)),d=g.data.replace(/-/g,'');return['BEGIN:VEVENT','UID:'+t(g.id)+'@minhas-contas','DTSTAMP:'+z,'DTSTART:'+d+'T090000','DTEND:'+d+'T091500','SUMMARY:Vence hoje: '+n,'DESCRIPTION:Depois de pagar\\, marque como paga no app Minhas contas.',...al('-P'+av+'D','Vence em '+av+' dias: '+n),...al('PT0S','Vence hoje: '+n),'END:VEVENT']}),'END:VCALENDAR'].map(dobra).join('\r\n')+'\r\n';
}
function vAvisos(){
  const l=contasCal(),n=l.length;
  $('v-avisos').innerHTML=voltar()+titulo('Avisos no celular','Para as contas avisarem mesmo com o app fechado.')+`<div class="card fm"><div><h2>1. Lembretes no Calendário</h2><p>O celular avisa às 9h, ${cfg.perto??3} dias antes e no dia do vencimento.</p></div><label>Criar lembretes para<select id="cal-n">${[1,3,6,12].map(x=>`<option value="${x}" ${x===calN?'selected':''}>${x===1?'o próximo mês':`os próximos ${x} meses`}</option>`).join('')}</select></label>${cfg.calTs?`<label>Quais contas?<select id="cal-q"><option value="1">Só as que ainda não têm lembrete</option><option value="" ${calNovas?'':'selected'}>Todas de novo (pode repetir no Calendário)</option></select></label>`:''}<p><b>${n===1?'1 lembrete':n+' lembretes'}</b> para criar.${n?'':gastos.length?' As contas deste período já têm lembrete ou foram pagas.':' Primeiro lance suas contas a pagar.'}</p><label style="display:flex;gap:12px;align-items:center;font-weight:400"><input type="checkbox" id="cal-dic" style="width:24px;min-height:24px;margin:0;flex:none;accent-color:var(--p)" ${cfg.calDic===false?'':'checked'}><span>Incluir lembretes da assessoria: no dia em que entra dinheiro e toda segunda-feira</span></label>${n?'<button class="p" data-cal style="min-height:54px">Criar lembretes</button>':faltam().length?'<button class="p" data-ir="conferir">Preencher as contas</button>':''}
  <div><h3>Depois de tocar</h3><ol class="pas">${droid?'<li>Abra o arquivo <b>vencimentos.ics</b> que foi salvo.</li><li>Escolha a <b>Agenda</b> e confirme.</li><li>Se a Agenda não abrir o arquivo, importe pelo computador, em calendar.google.com.</li>':`<li>Escolha <b>Salvar em Arquivos</b>. Se aparecer <b>Calendário</b>, escolha ele e pule o passo 2.</li><li>Abra o app <b>Arquivos</b> e toque em <b>vencimentos.ics</b>.</li><li>Toque para adicionar todos os eventos.</li>`}</ol><p class="m" style="margin-top:10px">Os valores não vão para o Calendário, só o nome da conta. Se você pagar antes, o lembrete ainda aparece: pode ignorar.</p></div></div>
  ${LOCAL?.numero?`<div class="card"><h2>2. Número no ícone</h2><p>${LOCAL.numero()==='granted'?'Ligado. O ícone mostra quantas contas estão em atraso ou a vencer. O número muda quando você abre o app.':LOCAL.numero()==='denied'?'As notificações deste app estão bloqueadas nos Ajustes do celular.':'O ícone pode mostrar quantas contas estão em atraso ou a vencer.'}</p>${LOCAL.numero()==='default'?'<div class="bts"><button data-numero>Mostrar o número</button></div>':''}</div>`:conferir.length&&!LOCAL?`<div class="card"><h2>2. Avisos do Claude</h2><p>Todo dia, às 19h42, o Claude confere suas contas. Ele escreve na conversa do projeto se algo estourou o limite, vai vencer ou atrasou.</p><p class="m" style="margin-top:8px">Para tocar no celular, permita as notificações do Claude nos Ajustes.</p></div>`:''}
  <div class="card"><h2>${LOCAL?LOCAL.numero?3:2:conferir.length?3:2}. Avisos dentro do app</h2><p>Ao lançar um gasto que passa do limite, o aviso aparece na hora.</p><div class="bts"><button data-ir="orc">Mudar quando avisar</button></div></div>`;
}
/* Cópia com todos os dados. O mesmo formato sai do app no Claude e entra no app instalado. */
const copia=()=>{const docs={'config/geral':cfg};for(const[k,l]of[['gastos',gastos],['entradas',entradas],['credores',credores],['invest',invest]])for(const x of l)docs[k+'/'+x.id]=corpo(x);for(const x of conferir){const{data,...c}=corpo(x);docs['conferir/'+x.id]=c}if(taxas)docs['config/taxas']=taxas;return JSON.stringify({app:'carteira-dftv',v:1,em:new Date().toISOString(),docs})};
const diasCop=()=>cfg.copTs?dias(iso(new Date(cfg.copTs)),hoje()):null;
function vCopia(){const n=diasCop();$('v-copia').innerHTML=voltar()+(LOCAL?titulo('Cópia de segurança','Seus dados ficam só neste celular.')+`<div class="card"><h2>Salvar uma cópia</h2><p>Se você apagar o app ou perder o celular, só a cópia traz tudo de volta.</p><p class="m" style="margin-top:8px">${n===null?'Você ainda não salvou nenhuma cópia.':n<1?'Última cópia: hoje.':n===1?'Última cópia: ontem.':`Última cópia: há ${n} dias.`}</p><div class="bts"><button class="p" data-cop="arquivo" style="width:100%">Salvar cópia</button></div><p class="m" style="margin-top:10px">Escolha <b>Salvar em Arquivos</b> e uma pasta do ${droid?'Google Drive':'iCloud Drive'}. A cópia tem nomes e valores: não mande para ninguém.</p></div><div class="card"><h2>Trazer uma cópia</h2><p>Substitui o que está neste app.</p><div class="bts"><button data-traz="colar">Colar dados copiados</button><button data-traz="arquivo">Escolher arquivo</button></div></div>`:titulo('Levar meus dados','Para o app instalado no celular, com o ícone da carteira.')+`<div class="card"><h2>Copiar tudo de uma vez</h2><ol class="pas"><li>Toque em <b>Copiar meus dados</b>.</li><li>Abra o app instalado e toque em <b>Colar meus dados</b>.</li></ol><div class="bts"><button class="p" data-cop="colar" style="width:100%">Copiar meus dados</button><button data-cop="arquivo">Salvar em arquivo</button></div><p class="m" style="margin-top:10px">Nada é apagado daqui. Depois de levar, use só um dos dois: o que você lançar em um não aparece no outro.</p></div>`)}
function vSeg(){const olhoC=`<div class="card"><h2>Valores escondidos</h2><p>${cfg.mostra?'O app abre com os valores à vista.':'O app abre com os valores escondidos e esconde de novo depois de 1 minuto fora dele.'} O olho, no alto, mostra e esconde.</p><div class="bts"><button data-mostra>${cfg.mostra?'Abrir com valores escondidos':'Abrir sempre mostrando'}</button></div></div>`;
  if(LOCAL){const t=LOCAL.travado();$('v-seg').innerHTML=voltar()+titulo('Privacidade','Quem pode ver suas contas neste celular.')+`<div class="card"><h2>${droid?'Digital, rosto ou senha':'Face ID ou senha'}</h2><p>${t?'Ligado. O app pede para desbloquear ao abrir e depois de 1 minuto fora dele.':'Desligado. Quem abrir o app vê suas contas.'}</p><div class="bts"><button class="${t?'':'p'}" data-trava>${t?'Desligar':'Ligar agora'}</button></div><p class="m" style="margin-top:10px">É o desbloqueio do próprio celular. O app não recebe seu rosto nem sua senha.</p></div>${olhoC}<div class="card"><h2>Onde ficam seus dados</h2><p>Só neste celular. O app não envia nada: ele só baixa as taxas públicas do Banco Central. Ninguém vê suas contas pelo endereço do app.</p><p style="margin-top:8px">O bloqueio protege a tela. Quem tiver o celular desbloqueado e conhecimento técnico ainda poderia chegar aos dados, por isso mantenha a senha do aparelho.</p><div class="bts"><button data-ir="copia">Cópia de segurança</button></div></div>`;return}
  $('v-seg').innerHTML=voltar()+titulo('Privacidade','Quem pode ver suas contas neste celular.')+olhoC+`<div class="card"><h2>${droid?'Bloqueio no Android':'Face ID ou senha'}</h2><p>Este app abre dentro do app Claude. Por isso, o bloqueio é colocado no app Claude.</p>${droid?'<p style="margin-top:12px">Procure por <b>bloqueio de apps</b> nos Ajustes do celular e escolha o Claude. O nome e o lugar mudam conforme a marca, e alguns aparelhos não têm essa opção.</p></div>':`<ol class="pas"><li>Na Tela de Início do iPhone, <b>toque e segure</b> o ícone do Claude.</li><li>Toque em <b>Exigir Face ID</b>.</li><li>Toque em <b>Exigir Face ID</b> de novo e confirme com o rosto.</li></ol><p style="margin-top:12px">Pronto. Se o rosto não for reconhecido, o iPhone pede a senha do aparelho.</p></div>`}
  <div class="card"><h2>O que saber</h2><p>Abra suas contas sempre pelo app Claude. O bloqueio não vale para o navegador nem para o computador.</p><p style="margin-top:8px">${droid?'':'Com o bloqueio ligado, o iPhone esconde o texto das notificações do Claude. '}Os lembretes do Calendário continuam aparecendo por inteiro.</p><p style="margin-top:8px">Este app não consegue pedir o rosto nem a senha sozinho. Uma senha criada aqui dentro protegeria menos que a do celular, por isso não coloquei.</p></div>
  <div class="card"><h2>Quem vê seus dados</h2><p>Só a sua conta Claude abre estes dados. Não passe a senha dela para ninguém.</p></div>`}
const VN={parcelas:vParcelas,cartoes:vCartoes,dividas:vDividas,ficha:vFicha,rel:vRel,plano:vPlano,juros:vJuros,investir:vInvestir,fichas:vFichas,copia:vCopia,analise:vAnalise,cor:vCor,avisos:vAvisos,seg:vSeg};

/* Folha de pagamento de uma conta */
const nova=g=>!g.pagoEm&&g.data<hoje()&&cred(g.cred)?.cartao&&gastos.some(x=>x.cred===g.cred&&!x.pagoEm&&x.data>g.data);
function abrirPagar_(id){
  const g=gastos.find(x=>x.id===id);if(!g)return;const c=cred(g.cred),[k,n]=sit(g),h=hoje();
  $('pg-f').innerHTML=`<header><h2>${esc(g.desc||nomeCat(g.cat))}</h2><button class="t">Fechar</button></header><p class="n" style="font-size:25px;margin:10px 0 6px">${fmt(g.valor)}</p><p style="margin-bottom:12px"><span class="st ${k}" style="display:inline-grid;place-items:center">${n}</span> ${quando(g.data,h)}</p>${c?contatos(c):''}${g.pagoEm?'':`<p class="m" style="margin-top:12px">Esperar mais 30 dias custa cerca de <b>${fmt(espera(g).c)}</b> (${pct(espera(g).p,1)}, ${espera(g).o}).</p>`}${g.pagoEm?'':`${g.est?`<label style="margin-top:14px">Quanto veio no boleto?<input id="pg-v" inputmode="numeric" autocomplete="off" value="${masc(g.valor)}"></label><p class="m">O valor guardado era uma estimativa.</p>`:''}<label style="margin:14px 0">Pago em<input id="pg-d" type="date" value="${h}" max="${h}"></label><button type="button" class="p" data-paguei="${esc(id)}" style="width:100%;min-height:54px;font-size:18px">Marcar como paga</button>${cfg.inicio&&g.data<cfg.inicio?`<button type="button" data-paguei="${esc(id)}" data-antes="${g.data}" style="width:100%;margin-top:8px">Paguei antes de ${curto(cfg.inicio)}</button><p class="m" style="margin-top:6px">Use o segundo botão se o dinheiro já tinha saído quando você informou o saldo. O caixa não muda.</p>`:''}`}<div class="bts">${nova(g)?`<button type="button" data-junta="${esc(id)}">Já veio somada na fatura nova</button>`:''}<button type="button" data-edpg="${esc(id)}">Corrigir</button>${c?`<button type="button" data-ficha="${esc(c.id)}">Abrir ficha</button>`:`<button type="button" data-dg="credores" data-g="${esc(id)}">Adicionar contato e Pix</button>`}</div>`;
  $('pagar').showModal();
}
/* Formulários de ficha, proposta e investimento */
const F={credores:['Ficha da instituição',[['h','Quem é'],['nome','Nome','t'],['emp','De quem é esta dívida?','s',[['','Pessoal'],['1','Empresa']]],['tipo','Tipo da conta','s',[['','Descobrir pelo nome'],...Object.entries(TIPOS).map(([k,t])=>[k,t.n])]],['h','Contato'],['tel','Telefone','tel'],['email','E-mail','email'],['h','Pix para pagar'],['pixTipo','Tipo de chave','s',['CPF','CNPJ','E-mail','Celular','Aleatória'].map(x=>[x,x])],['pix','Chave Pix','t'],['pixNome','Nome de quem recebe','t'],['h','Quanto ainda deve'],['total','Total da dívida hoje','m'],['juros','Juros ao mês, em %','n'],['h','Cartão de crédito'],['cartao','Esta ficha é de um cartão','c'],['limite','Limite total do cartão','m'],['usado','Quanto do limite já usou','m']]],
proposta:['Proposta de negociação',[['desc','Nome da proposta','t'],['entrada','Entrada ou valor à vista','m'],['n','Quantas parcelas? Vazio se for à vista','i'],['parcela','Valor de cada parcela','m']]],
invest:['Investimento',[['nome','Nome, como CDB ou Tesouro','t'],['onde','Banco ou corretora','t'],['aplicado','Quanto você aplicou','m'],['atual','Quanto tem hoje','m'],['desde','Desde quando','d']]]};
function abrirDg(k,id,v,pai){
  const o=k==='proposta'?{}:(k==='credores'?credores:invest).find(x=>x.id===id)||{},x={...o};if(k==='credores'&&o.id){x.total=deve(o);x.usado=usado(o)}
  dg={k,id:id||null,pai:pai||null};const at=v||x;
  $('dgf').innerHTML=`<header><h2 id="dgt">${F[k][0]}</h2><button type="button" class="t" data-fdg>Cancelar</button></header>${F[k][1].map(([n,r,t,ops])=>n==='h'?`<h3 style="margin-top:6px">${r}</h3>`:t==='c'?`<label style="display:flex;gap:12px;align-items:center;min-height:44px"><input type="checkbox" id="d-${n}" style="width:24px;min-height:24px;margin:0;accent-color:var(--p)" ${at[n]?'checked':''}> ${r}</label>`:`<label>${r}${t==='s'?`<select id="d-${n}">${ops.map(a=>`<option value="${a[0]}" ${String(at[n]===true?1:at[n]||'')===a[0]?'selected':''}>${a[1]}</option>`).join('')}</select>`:`<input id="d-${n}" data-dt="${t}" autocomplete="off" ${t==='m'?'inputmode="numeric" placeholder="0,00"':t==='n'?'inputmode="decimal" placeholder="Ex.: 12,5"':t==='i'?'inputmode="numeric"':t==='tel'||t==='email'||t==='d'?`type="${t==='d'?'date':t}"`:'maxlength="120"'} value="${esc(t==='m'?masc(at[n]||0):t==='n'&&at[n]?String(at[n]).replace('.',','):at[n]||'')}">`}</label>`).join('')}<p id="d-erro" class="venc" role="alert"></p><button class="p" style="min-height:54px;font-size:18px">Salvar</button>${o.id?'<button type="button" class="x" data-xdg>Excluir</button>':''}`;
  if(!$('dg').open)$('dg').showModal();
}
function lerDg(){const r={};for(const[n,,t]of F[dg.k][1])if(n!=='h'){const e=$('d-'+n);r[n]=t==='c'?e.checked:t==='m'?cent(e.value):t==='n'?dec(e.value):t==='i'?Math.min(600,cent(e.value)):n==='emp'?!!e.value:e.value.trim()}return r}
$('dgf').addEventListener('input',e=>{if(e.target.dataset.dt==='m')e.target.value=masc(cent(e.target.value))});
$('dgf').addEventListener('submit',async e=>{
  e.preventDefault();if(salvando||!dg)return;const v=lerDg(),er=t=>$('d-erro').textContent=t,{k,id,pai}=dg;
  if('nome'in v&&!v.nome)return er('Informe o nome.');
  if(k==='proposta'&&!(v.entrada||(v.n&&v.parcela)))return er('Informe o valor à vista ou as parcelas.');
  if(k==='credores'&&v.cartao&&v.limite&&v.usado>v.limite)return er('O valor usado é maior que o limite.');
  salvando=true;
  try{
    if(k==='proposta'){const c=cred(id);await db.doc('credores/'+id).update({propostas:[...(c.propostas||[]),{id:novoId(),em:Date.now(),...v}]})}
    else{const l=k==='credores'?credores:invest,o=l.find(x=>x.id===id),nid=id||(dg.novo=dg.novo||novoId()),d={...(o?corpo(o):{}),...v};
      if(k==='credores'){if(o&&v.total===deve(o)){d.total=o.total||0;d.totalTs=o.totalTs||0}else d.totalTs=Date.now();if(o&&v.usado===usado(o)){d.usado=o.usado||0;d.usadoTs=o.usadoTs||0}else d.usadoTs=Date.now()}
      await db.doc(k+'/'+nid).set(d);
      const g=pai&&gastos.find(x=>x.id===pai);if(g)for(const x of gastos.filter(x=>x.id===g.id||(g.grupo&&x.grupo===g.grupo)))await db.doc('gastos/'+x.id).set({...corpo(x),cred:nid})}
    $('dg').close();dg=null;toast('Pronto, salvo.')}catch(x){er(msgErro(x))}
  salvando=false;render();
});
const gravaCfg=p=>{Object.assign(cfg={...cfg},p);if(!sujo)rasc=null;return db.doc('config/geral').set(cfg).catch(x=>toast(msgErro(x)))};
function novos(b,d,ir){
  if('meus'in d&&pronto())meusDados();if('nmeus'in d)gravaCfg({trouxe:1}).then(render);if(d.exc){const e={...cfg.exc};delete e[d.exc];gravaCfg({exc:e}).then(()=>{if(!sujo)rasc=null;vOrc()})}
  if(d.pagar)abrirPagar(d.pagar);if(d.pc)acaoPc(d.pc);if('parc'in d||d.ir==='parcelas'){pc=novaPc({cid:d.parc||'',volta:aba==='parcelas'?'dividas':aba});ir('parcelas')}
  if(d.paguei){const g=gastos.find(x=>x.id===d.paguei),dt=$('pg-d').value;if(!g)return;if(!/^\d{4}-\d\d-\d\d$/.test(dt)||dt>hoje())return toast('Escolha uma data até hoje.');
    const v=g.est?cent($('pg-v').value):g.valor;if(!v)return toast('Digite o valor pago.');
    $('pagar').close();pagaJa(g,v,d.antes||dt)}
  if(d.st)trocaSit(d.st);
  if(d.junta){const g=gastos.find(x=>x.id===d.junta);$('pagar').close();if(g)db.doc('gastos/'+g.id).delete().then(()=>toast('Fatura antiga retirada, para não contar duas vezes.',async()=>{await db.doc('gastos/'+g.id).set(corpo(g));toast('Restaurada.')})).catch(x=>toast(msgErro(x)))}
  if(d.edpg){$('pagar').close();const g=gastos.find(x=>x.id===d.edpg);if(g)abrir('gasto',g)}
  if(d.ficha){if($('pagar').open)$('pagar').close();fid=d.ficha;ir('ficha')}
  if(d.dg){if(!pronto())return;if($('pagar').open)$('pagar').close();const g=d.g&&gastos.find(x=>x.id===d.g);abrirDg(d.dg,d.id,d.card?{cartao:true}:g?{nome:g.desc,emp:g.emp}:null,d.g)}
  if('fdg'in d){$('dg').close();dg=null}
  if('xdg'in d){const{k,id}=dg,o=(k==='credores'?credores:invest).find(x=>x.id===id);$('dg').close();dg=null;if(o)db.doc(k+'/'+id).delete().then(()=>{if(aba==='ficha')ir('fichas');toast('Excluído.',async()=>{await db.doc(k+'/'+id).set(corpo(o));toast('Restaurado.')})}).catch(x=>toast(msgErro(x)))}
  if(d.xp){const c=cred(fid);if(c)db.doc('credores/'+c.id).update({propostas:c.propostas.filter(p=>p.id!==d.xp)}).then(()=>toast('Proposta removida.',async()=>{await db.doc('credores/'+c.id).update({propostas:c.propostas})})).catch(x=>toast(msgErro(x)))}
  if(d.copia){const c=cred(d.copia);if(c)navigator.clipboard.writeText(c.pix).then(()=>toast('Pix copiado. Confira o nome de quem recebe.')).catch(()=>toast('Chave: '+c.pix))}
  if(d.fat){const c=cred(d.fat);abrir('gasto',null,{desc:'Fatura '+c.nome,cat:cfg.cats.some(x=>x.id==='dividas')?'dividas':cfg.cats[0].id,cred:c.id,emp:c.emp?'1':'',pago:false})}
  if(d.rs){rs=d.rs;render()}if(d.per){per=Number(d.per);render()}if(d.ano){ano+=Number(d.ano);render()}if(d.mes){mes=d.mes;render()}
  if(d.po){po=d.po;render()}if('plano'in d)gravaCfg({plano:cent($('pl-v').value)}).then(render);
  if(d.lay){const n=Number(d.lay),par=l=>l===9?7:l,l=cfg.lay||1;gravaCfg({lay:n,nv9:1,...((cfg.tema||1)===par(l)?{tema:par(n)}:{})});if(aba==='inicio')scrollTo(0,0);render()}if('nlay'in d)gravaCfg({nv9:1}).then(render);if(d.sf){sf=d.sf;render()}
  if(d.cop==='colar')navigator.clipboard.writeText(copia()).then(()=>toast('Dados copiados. Agora abra o app instalado e toque em Colar meus dados.')).catch(()=>toast('Não consegui copiar. Use Salvar em arquivo.'));
  if(d.cop==='arquivo'){if(!baixar)return toast('Não dá para salvar o arquivo aqui.');baixar.save({filename:`carteira-dftv-${hoje()}.json`,data:copia()}).then(()=>{gravaCfg({copTs:Date.now()});toast('Cópia salva.');render()}).catch(e=>{if(e?.code!=='declined')toast('Não consegui salvar a cópia. Tente de novo.')})}
  if(d.traz)LOCAL.trazer(d.traz);
  if(d.pmsg){const x=(cfg.passos||[]).find(x=>x.k===d.pmsg);if(x)navigator.clipboard.writeText(x.m).then(()=>toast('Mensagem copiada. Agora é só colar na conversa.')).catch(()=>toast('Não consegui copiar. Abra Meu plano e copie o texto.'))}
  if('res'in d)navigator.clipboard.writeText(resumo()).then(()=>toast('Resumo copiado. Cole na conversa com o Claude.')).catch(()=>toast('Não consegui copiar. Abra Ver o que vai no resumo e copie o texto.'));
  if('trava'in d)(LOCAL.travado()?LOCAL.destravar():LOCAL.travar()).then(x=>{if(x)toast(LOCAL.travado()?'Pronto. O app agora pede para desbloquear.':'Bloqueio desligado.');render()});
  if('numero'in d)LOCAL.pedirNumero().then(render);
  if('mostra'in d){gravaCfg({mostra:!cfg.mostra});oculto=!cfg.mostra;render()}
  if(d.dica){gravaCfg({dicas:{...cfg.dicas,[d.dica]:true}});render()}
  if(d.conf){abC=d.conf;const y=aba==='conferir';if(y)render();else ir('conferir');if(!y||$('cv-'+d.conf)?.getBoundingClientRect().bottom>innerHeight-160)$('cv-'+d.conf)?.closest('.cta').scrollIntoView({block:'center'})}
  if('cal'in d){const l=contasCal();if(!baixar)return toast('Não dá para criar o arquivo aqui. Abra pelo app Claude ou pelo navegador, na sua conta.');
    b.disabled=true;baixar.save({filename:'vencimentos.ics',data:ics(l)}).then(()=>{gravaCfg({calTs:Date.now(),calAte:[cfg.calAte||'',l.at(-1).data].sort().at(-1)});toast('Agora adicione ao Calendário, como explicado abaixo.');render()}).catch(e=>{if(e?.code!=='declined')toast('Não consegui criar o arquivo. Tente de novo.')}).finally(()=>b.disabled=false)}
  if(d.tema&&b.tagName==='BUTTON'){gravaCfg({tema:Number(d.tema)});render()}
}
$('pg-f').addEventListener('input',e=>{if(e.target.id==='pg-v')e.target.value=masc(cent(e.target.value))});
$('v-parcelas').addEventListener('input',e=>{const t=e.target,d=t.dataset,k=t.id.slice(2);pc.erro='';if($('p-erro'))$('p-erro').textContent='';
  if(d.pv||t.id==='p-valor')t.value=masc(cent(t.value));
  if(d.pv||d.pd){const n=d.pv||d.pd;(pc.v??={})[n]={...pc.v?.[n],...(d.pv?{valor:cent(t.value)}:{data:t.value})}}
  if(['nome','cat','data','txt'].includes(k)&&t.id)pc[k]=t.value;if(k==='valor')pc.valor=cent(t.value);if(k==='de'||k==='n')pc[k]=Math.max(0,Math.floor(Number(t.value)||0));if(k==='est')pc.est=t.checked;resPc()});
$('v-parcelas').addEventListener('change',e=>{const t=e.target,d=t.dataset;
  if(t.id==='p-cid'){pc.cid=t.value;pc.cat='';pc.velhos={};pc.paga={}}
  if(d.vb){pc.varias.b[d.vb].sim=t.checked}if(t.id==='v-renda')pc.varias.simR=t.checked;if(t.id==='v-saldo')pc.varias.simS=t.checked;if(d.vp){const[i,...k]=d.vp.split(':');pc.varias.b[i].par[k.join(':')]=t.checked}if(pc.varias)return setTimeout(vParcelas);
  if(d.pok){const x=pc.l.find(x=>x.n===Number(d.pok));x.pago=t.checked;x.eu=true}
  if(d.pvelho)pc.velhos[d.pvelho]=t.checked;if(d.ppg)pc.paga[d.ppg]=Number(t.value);
  if(t.id==='p-cid'||t.id==='p-nome'||d.pok||d.pvelho||d.ppg||(pc.modo==='v'&&['p-de','p-n','p-data'].includes(t.id)))setTimeout(vParcelas)});
$('v-avisos').addEventListener('change',e=>{if(e.target.id==='cal-dic')gravaCfg({calDic:e.target.checked});if(e.target.id==='cal-n')calN=Number(e.target.value);if(e.target.id==='cal-q')calNovas=!!e.target.value;vAvisos()});
$('v-plano').addEventListener('input',e=>{if(e.target.id==='pl-v')e.target.value=masc(cent(e.target.value))});
$('v-juros').addEventListener('input',e=>{const k=e.target.dataset.j;if(!k)return;const v=cent(e.target.value);cal[k]=k==='n'?Math.min(600,v):v;e.target.value=k==='n'?cal.n||'':masc(v);resJuros()});

/* Se o app ficou aberto e o dia virou, atualiza situações e passa para o mês novo. */
let visto=hoje();
const virou=()=>{const h=hoje();if(h!==visto){if(mes===visto.slice(0,7))mes=h.slice(0,7);visto=h}render()};
/* Taxas públicas: só baixa, nunca envia dado nenhum. */
let txEm=0;
const baixaTx=async()=>{if(!LOCAL?.taxas||!pronto()||Date.now()-txEm<216e5)return;txEm=Date.now();try{const x=await LOCAL.taxas();if(!txOk(x))throw 0;if(x.data>(taxas?.data||'')||!txOk(taxas))await db.doc('config/taxas').set({data:x.data,fonte:'Banco Central',t:Object.fromEntries(Object.keys(TAXAS.t).map(k=>[k,{v:x.t[k].v,em:x.t[k].em}]))})}catch{txEm=Date.now()-216e5+6e4}};
let saiu=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden)saiu=Date.now();else{if(saiu&&Date.now()-saiu>60000&&!cfg.mostra)oculto=true;virou();baixaTx()}});
setInterval(()=>{if(hoje()!==visto)virou()},60000);

const CAMPOS=['valor','desc','data','cat','modo','qtd','cred','emp'];
window.claude?.hot?.snapshot?.(()=>({aba,mes,rc,x:{oculto,abC,abertos,rs,per,ano,cal,fid,de,dg:dg&&$('dg').open?{...dg,v:lerDg()}:null},rasc:sujo?rasc:null,f:ed&&$('folha').open?{ed,v:{...Object.fromEntries(CAMPOS.map(k=>[k,$(k).value])),pago:$('pago').checked}}:null}));
let volta=null;
async function iniciar(st){
  if(st?.aba){aba=st.aba;mes=st.mes;rc=st.rc||{};if(st.x){({rs,per,ano,cal,fid,de}=st.x);oculto=st.x.oculto??true;abC=st.x.abC||'';abertos=st.x.abertos||{};voltaDg=st.x.dg}if(st.rasc){rasc=st.rasc;sujo=true}volta=st.f}
  render();
  const lt=setTimeout(()=>{lento=true;render()},10000);
  if(window.claude?.use)claude.use('downloads').then(d=>baixar=d).catch(()=>{});
  db=window.claude?.use?await claude.use('db'):null;
  if(!db){clearTimeout(lt);erroDb='Seus dados não estão disponíveis aqui. Entre na sua conta Claude e abra o aplicativo de novo.';return render()}
  const falha=()=>{clearTimeout(lt);erroDb=pronto()?'Perdi a conexão com seus dados. Feche e abra o aplicativo.':'Não consegui abrir os dados. Se este app foi compartilhado com você, faça uma cópia na sua conta Claude e use a cópia. Se ele é seu, feche e abra de novo.';ok={};render()};
  const chega=(k,s,f)=>{f();if(!s.metadata.fromCache)ok[k]=1;if(pronto()){clearTimeout(lt);
    if(sujo&&!$('fo')&&aba==='orc')vOrc();
    if(!sujo)rasc=null;baixaTx()}render();
    if(pronto()&&voltaDg){const f=voltaDg;voltaDg=null;abrirDg(f.k,f.id,f.v,f.pai)}
    if(pronto()&&volta){const f=volta;volta=null;const x=f.ed.id?(f.ed.tipo==='gasto'?gastos:entradas).find(y=>y.id===f.ed.id)||(f.ed.novo?{id:f.ed.id,novo:true}:null):null;if(!f.ed.id||x){abrir(f.ed.tipo,x,f.v);ed.g=f.ed.g;tela()}}};
  const lista=s=>s.docs.map(d=>({...d.data(),id:d.id})).filter(x=>Number.isInteger(x.valor)&&/^\d{4}-\d\d-\d\d$/.test(x.data));
  db.doc('config/geral').onSnapshot(s=>chega('c',s,()=>{if(s.exists)cfg={...PADRAO,...s.data()};if(!ok.c&&!s.metadata.fromCache&&cfg.mostra)oculto=false}),falha);
  db.collection('gastos').onSnapshot(s=>chega('g',s,()=>{gastos=lista(s)}),falha);
  db.collection('conferir').onSnapshot(s=>chega('f',s,()=>{conferir=lista({docs:s.docs.map(d=>({id:d.id,data:()=>({...d.data(),data:'2000-01-01'})}))})}),falha);
  for(const[k,n,f]of[['k','credores',l=>credores=l],['i','invest',l=>invest=l]])db.collection(n).onSnapshot(s=>chega(k,s,()=>f(s.docs.map(d=>({...d.data(),id:d.id})))),falha);
  db.doc('config/taxas').onSnapshot(s=>{if(s.exists){taxas=s.data();render()}},()=>{});
  db.collection('entradas').onSnapshot(s=>chega('e',s,()=>{entradas=lista(s)}),falha);
}
if(window.claude?.hot?.ready)claude.hot.ready(iniciar);else iniciar(window.claude?.hot?.data);
}

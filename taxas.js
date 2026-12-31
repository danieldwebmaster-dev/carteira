// Busca taxas públicas do Banco Central e grava taxas.json. Não usa nenhum dado de quem usa o app.
const fs=require('fs'),S={selic:432,cdi:4389,poup:195,ipca:13522,rotativo:22022,parcelado:22023,cheque:20741,pessoal:20742};
const LIM={selic:[0.5,60],cdi:[0.5,60],poup:[0.01,5],ipca:[-5,60],rotativo:[20,2000],parcelado:[10,1000],cheque:[10,1000],pessoal:[5,500]};
const espera=ms=>new Promise(r=>setTimeout(r,ms));
async function serie(n){
  const f=d=>d.toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}),ini=new Date(Date.now()-150*864e5);
  for(let i=0;;i++)try{
    const r=await fetch(`https://api.bcb.gov.br/dados/serie/bcdata.sgs.${n}/dados?formato=json&dataInicial=${f(ini)}&dataFinal=${f(new Date())}`,{signal:AbortSignal.timeout(20000)});
    if(!r.ok)throw Error('HTTP '+r.status);const l=await r.json();if(!Array.isArray(l)||!l.length)throw Error('sem dados');
    const x=l.at(-1),v=Number(x.valor),[d,m,a]=x.data.split('/');if(!Number.isFinite(v))throw Error('valor inválido');return{v,em:`${a}-${m}-${d}`};
  }catch(e){if(i>=3)throw Error(`série ${n}: ${e.message}`);await espera(4000*(i+1))}
}
(async()=>{
  const velho=fs.existsSync('taxas.json')?JSON.parse(fs.readFileSync('taxas.json','utf8')):{},t={...velho.t};let ok=0;
  for(const k in S)try{const x=await serie(S[k]);if(x.v<LIM[k][0]||x.v>LIM[k][1])throw Error(k+' fora do esperado: '+x.v);t[k]=x;ok++;console.log(k,x.v,x.em)}catch(e){console.log('FALHOU',k,e.message)}
  if(!ok)process.exit(1);
  fs.writeFileSync('taxas.json',JSON.stringify({v:1,data:new Date().toLocaleDateString('sv-SE',{timeZone:'America/Sao_Paulo'}),fonte:'Banco Central',t},null,1)+'\n');
  if(ok<Object.keys(S).length)console.log('Mantidas as taxas anteriores do que falhou.');
})();

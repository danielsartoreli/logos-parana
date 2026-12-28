import { filterFlags, validFlagPath, parseFlags } from './flags-catalog.mjs';
const $ = id => document.getElementById(id);
const text = (tag, cls, value) => {
  const node = document.createElement(tag);
  if (cls) node.className=cls;
  if (value !== undefined) node.textContent=value;
  return node;
};
let flags=[];
function link(container,label,url,download=false) {
  if (!url) return;
  const a=text('a',download?'flag-download':'',label);
  if (download) { a.href='./'+url; a.download=''; }
  else {
    let parsed;
    try{ parsed=new URL(url); }catch{return}
    if(parsed.protocol!=='https:'||parsed.username||parsed.password)return;
    a.href=parsed.href; a.target='_blank'; a.rel='noopener noreferrer';
  }
  container.append(a);
}
function card(flag) {
  const el=text('article','card flag-item');
  const image=text('div','flag-image');
  const path=validFlagPath(flag);
  if(path) {
    const img=document.createElement('img');
    img.src='./'+path; img.alt='Bandeira de '+flag.nome; img.loading='lazy';
    img.addEventListener('error',()=>{ image.replaceChildren(text('span','','Imagem indisponível'));image.classList.add('unavailable'); },{once:true});
    image.append(img);
  } else { image.textContent='Arquivo não disponível'; image.classList.add('unavailable'); }
  const title=text('div');title.append(text('h3','',flag.nome),text('p','card-category',flag.tipo==='uf'?flag.uf+' · '+flag.regiao:'Município · Paraná'));
  const license=text('p','flag-credit',flag.arquivo?.licenca||'Licença não registrada');
  const credit=text('p','flag-credit','Crédito: '+(flag.arquivo?.autor||'Consulte a fonte'));
  const fmt=flag.arquivo?.tipo_mime?.split('/')[1]?.split('+')[0]?.toUpperCase()||'—';
  const meta=text('p','card-meta','IBGE '+flag.id+' · '+fmt);
  const links=text('div','card-links');
  link(links,'↓ Baixar arquivo',path,true);link(links,'Ficha / licença ↗',flag.arquivo?.fonte);link(links,'Referência oficial ↗',flag.referencia_oficial);
  el.append(image,title,meta,license,credit,links);return el;
}
function render() {
  const visible=filterFlags(flags,{query:$('search').value,tipo:$('tipo').value,formato:$('formato').value});
  $('results').replaceChildren(...visible.map(card));$('results-count').textContent=visible.length+' de '+flags.length+' bandeiras';$('empty').hidden=visible.length!==0;
}
async function init() {
  try{
    const response=await fetch('./bandeiras-brasil.json',{cache:'no-cache'});
    if(!response.ok)throw new Error('Falha HTTP');
    const data=await response.json();flags=parseFlags(data);
    $('total-uf').textContent=flags.filter(x=>x.tipo==='uf').length;
    $('total-municipios').textContent=flags.filter(x=>x.tipo==='municipio').length;
    $('total-svg').textContent=flags.filter(x=>x.arquivo?.tipo_mime==='image/svg+xml'&&validFlagPath(x)).length;
    $('version').textContent='Catálogo v'+data.versao;render();
  }catch{
    $('error').hidden=false;$('results-count').textContent='Catálogo indisponível';$('version').textContent='Versão indisponível';
    for(const id of ['search','tipo','formato','reset'])$(''+id).disabled=true;
  }
}
$('search').addEventListener('input',render);
for(const id of ['tipo','formato'])$(id).addEventListener('change',render);
$('reset').addEventListener('click',()=>{for(const id of ['search','tipo','formato'])$(id).value='';render();$('search').focus();});
init();

const normalize = value => String(value??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
export function validFlagPath(flag) {
  const path=flag?.arquivo?.caminho;
  if(typeof path!=='string')return null;
  const suffix={'image/svg+xml':'svg','image/png':'png','image/jpeg':'jpg'}[flag?.arquivo?.tipo_mime];
  if(!suffix)return null;
  const folder=flag.tipo==='uf'?'uf':flag.tipo==='municipio'?'municipios-pr':null;
  const name=flag.tipo==='uf'&&/^[A-Z]{2}$/.test(flag.uf)?flag.uf.toLowerCase():flag.tipo==='municipio'&&/^41\d{5}$/.test(flag.id)?flag.id:null;
  return name&&folder&&path==='assets/bandeiras/'+folder+'/'+name+'.'+suffix?path:null;
}
export function parseFlags(data){
  if(!Array.isArray(data?.bandeiras)||!data.bandeiras.length)throw new Error('Catálogo inválido');
  return data.bandeiras.filter(b=>b&&typeof b.nome==='string'&&['uf','municipio'].includes(b.tipo));
}
export function filterFlags(flags,{query='',tipo='',formato=''}={}){
  const q=normalize(query);
  return flags.filter(b=>(!tipo||b.tipo===tipo)&&(!formato||b.arquivo?.tipo_mime===formato)&&[b.nome,b.uf,b.id,b.regiao].some(v=>normalize(v).includes(q)));
}

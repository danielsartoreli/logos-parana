import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { findBrand, findTransactionBrand, approvedLogo } from '../integracao.mjs';

const catalog = JSON.parse(await readFile(new URL('../logos-parana.json', import.meta.url), 'utf8'));
test('preserves exact name and ID lookup', () => {
  assert.equal(findBrand(catalog, 'ÍTALO SUPERMERCADOS').id, 'italo-supermercados');
  assert.equal(findBrand(catalog, 'Fatura Copel'), null);
});
test('recognizes explicit transaction descriptions and aliases', () => {
  for (const [description, id] of [
    ['Fatura Copel', 'copel'], ['Pagamento Sanepar', 'sanepar'],
    ['Débito da Copel Distribuição', 'copel'], ['Conta de Sanepar 12/2026', 'sanepar'],
    ['PIX: O Boticário', 'o-boticario'], ['Compra Boticário', 'o-boticario'],
    ['Mensalidade Unimed Curitiba', 'unimed-curitiba'],
    ['Ítalo Supermercados', 'italo-supermercados'],
    ['Companhia de Saneamento do Paraná', 'sanepar'],
  ]) assert.equal(findTransactionBrand(catalog, description)?.id, id, description);
});
test('rejects substrings, generic or ambiguous terms, and unrelated text', () => {
  for (const description of [
    'copelzinho', 'Pagamento Copelzinho', 'Pagamento de fornecedor da Copel',
    'Pagamento Copel e Sanepar', 'Pagamento Muffato', 'Pagamento Unimed', 'Sanepar desconto',
    'Fatura Copel 13/2026', 'Pix para', '', null,
  ]) assert.equal(findTransactionBrand(catalog, description), null, description);
  const ambiguous = { brands: [...catalog.brands, { id: 'outro', name: 'Boticario' }] };
  assert.equal(findTransactionBrand(ambiguous, 'Compra Boticário'), null);
});
test('identifying a transaction does not approve a logo', () => {
  assert.equal(approvedLogo(findTransactionBrand(catalog, 'Fatura Copel')), null);
});
test('catalog IDs cannot resolve inherited alias properties', () => {
  const catalog = { brands: [{ id: 'constructor', name: 'Empresa Demo' }] };
  assert.equal(findTransactionBrand(catalog, 'Pagamento Empresa Demo')?.id, 'constructor');
  assert.equal(findTransactionBrand(catalog, 'Pagamento inválido'), null);
});

test('recognizes precise mobile bill and recharge descriptions', () => {
  for (const [description,id] of [
    ['Fatura Claro Móvel','claro'], ['Recarga TIM','tim'],
    ['Pagamento Vivo Controle 12/2026','vivo'], ['Conta Sercomtel Celular','sercomtel'],
    ['Recarga Correios Celular','correios-celular'], ['Mensalidade Nu Cel','nucel'],
    ['Pagamento InterCel','inter-cel'], ['Fatura Ligga','ligga'], ['Conta Ampernet','ampernet']
  ]) {
    const brand = findTransactionBrand(catalog,description);
    assert.equal(brand?.id,id,description);
    assert.equal(approvedLogo(brand),null);
  }
  for (const description of ['Recarga Correios','Compra de telefone','Fatura Vivo e TIM','recarga de celular']) {
    assert.equal(findTransactionBrand(catalog,description),null,description);
  }
});

test('recognizes explicitly identified food purchases without guessing generic abbreviations',()=>{
  for (const [description,id] of [["Compra McDonald's",'mcdonalds'],['Compra Burger King','burger-king'],['PIX Subway','subway'],['Pagamento KFC','kfc'],['Compra Pizza Hut','pizza-hut']]){
    assert.equal(findTransactionBrand(catalog,description)?.id,id);
  }
  assert.equal(findTransactionBrand(catalog,'Pagamento BK'),null);
});

test('recognizes new financial institutions without confusing mobile brands', () => {
  for(const [description,id] of [
    ['C6 Bank','c6-bank'], ['Cartão C6','c6-bank'], ['Fatura Banco C6 12/2026','c6-bank'],
    ['Pagamento Nubank','nubank'], ['Fatura Itaúcard','itau'], ['Boleto Caixa Econômica Federal','caixa'],
    ['Pagamento Banco do Brasil','banco-do-brasil'], ['Pix Mercado Pago','mercado-pago'],
    ['Fatura Banco Inter','banco-inter'], ['Pagamento Inter','banco-inter'], ['Pagamento InterCel','inter-cel'],
    ['Mensalidade Nu Cel','nucel'], ['Pagamento PagSeguro','pagbank'], ['Pix 99Pay','99pay'],
    ['Fatura Banco Safra','safra'], ['Cartão BTG','btg-pactual'], ['Recarga PicPay','picpay']
  ]) {
    const brand=findTransactionBrand(catalog,description);
    assert.equal(brand?.id,id,description);
    assert.equal(approvedLogo(brand),null);
  }
  for(const text of ['Fatura C6 e Nubank','99','Pagamento de cartão de terceiros','Inter desconto','Pix para fornecedor do C6']) {
    assert.equal(findTransactionBrand(catalog,text),null,text);
  }
});

test('recognizes streaming and AI expenses while preserving distinctions between related products', () => {
  for(const [description,id] of [
    ['Assinatura Netflix','netflix'], ['Assinatura Disney Plus','disney-plus'],
    ['Pagamento Amazon Prime','prime-video'], ['Assinatura Amazon Music Unlimited','amazon-music'],
    ['Mensalidade Apple TV+','apple-tv'], ['Pagamento Apple Music','apple-music'],
    ['Assinatura YouTube Premium','youtube-premium'], ['Assinatura YouTube Music','youtube-music'],
    ['Pagamento Claro tv+','claro-tv-plus'], ['Fatura Claro','claro'],
    ['Assinatura ChatGPT Plus','chatgpt'], ['Assinatura Codex','codex'], ['Mensalidade Claude Code','claude-code'],
    ['Pagamento Gemini Advanced','gemini'], ['Assinatura Antigravity','antigravity'],
    ['Assinatura GitHub Copilot','github-copilot'], ['Assinatura Microsoft Copilot','microsoft-copilot'],
    ['Pagamento Perplexity Pro','perplexity'], ['Assinatura Canva Pro','canva']
  ]) {
    const brand=findTransactionBrand(catalog,description);
    assert.equal(brand?.id,id,description);
    assert.equal(approvedLogo(brand),null);
  }
  for(const value of ['Assinatura Apple','Pagamento Google','Pagamento Amazon','Fatura OpenAI','Copilot','Max','Pagamento Netflix e Spotify','Assinatura GitHub','Pluto TV','Assinatura Pluto TV']) {
    assert.equal(findTransactionBrand(catalog,value),null,value);
  }
});

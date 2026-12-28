# Bandeiras do Brasil e municípios do Paraná

O catálogo `bandeiras-brasil.json` é separado de `logos-parana.json`. A versão inicial contém as 27 unidades federativas e 12 municípios do Paraná, com possibilidade de expansão gradual aos 399 municípios.

Os códigos IBGE, nomes e regiões foram obtidos da [API de localidades do IBGE](https://servicodados.ibge.gov.br/api/docs/localidades). As imagens foram identificadas via Wikidata e Wikimedia Commons, consultando a ficha e a declaração de domínio público de cada arquivo em 28/12/2026. As referências institucionais ajudam a consultar o símbolo, mas não certificam a reprodução e podem retratar versões distintas. Para atos oficiais ou outros usos regulados, confira o modelo e as normas locais. Não se trata de licença sobre logotipos comerciais, marcas de gestão ou chancela governamental.

O SVG foi preferido quando localizado. Onde não foi encontrado SVG adequado, preservou-se o PNG ou JPG referenciado. Seis SVGs tiveram exclusivamente a declaração DOCTYPE externa removida para evitar referência externa; seus elementos gráficos foram preservados. O JSON registra SHA-1 original, SHA-256 do arquivo disponibilizado, URL de origem, licença indicada, autoria quando informada, data e eventual alteração.

## Como utilizar

```js
const response = await fetch('./bandeiras-brasil.json');
if (!response.ok) throw new Error('Catálogo indisponível');
const { bandeiras } = await response.json();
const parana = bandeiras.find(item => item.tipo === 'uf' && item.uf === 'PR');
// parana.arquivo.caminho: assets/bandeiras/uf/pr.svg
const curitiba = bandeiras.find(item => item.id === '4106902');
```

Copie o JSON e a pasta `assets/bandeiras` preservando caminhos e créditos, ou consulte a galeria `bandeiras.html` servida por HTTP. O caminho local mantém o carregamento independente de serviços de imagem externos.

## Adicionar uma bandeira

1. Confirme o código e o nome no IBGE, encontre referência do ente público e ficha da imagem.
2. Registre a declaração de direitos, o autor quando identificado, as condições aplicáveis e a data.
3. Verifique o formato, integridade e segurança de SVG; não inclua scripts, DTDs, carregamentos externos ou arquivos sem referência.
4. Preserve as proporções e não simule endosso. Não confunda símbolo público com marca ou logotipo comercial.
5. Execute `node --test tests/flags.test.mjs` e revise visualmente antes de abrir o PR.

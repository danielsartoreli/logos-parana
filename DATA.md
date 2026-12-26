# Dados e integração

Versão **0.2.0** do catálogo: 50 marcas, 8 categorias, 43 referências diretas a possíveis arquivos de marca e 7 páginas institucionais contendo elementos de marca incorporados ou sem arquivo separado identificado. Pesquisa realizada em 26/12/2026 com leitura dos sites institucionais, metadados e navegação em navegador. Os 50 sites foram acessados; o endereço do Ítalo foi corrigido para sua loja oficial.

**Nenhum arquivo de marca de terceiros está incluído.** A presença de uma imagem no site, ainda que oficial, não comprova direito de republicação; as referências diretas não constituem garantia de disponibilidade, autenticidade visual ou licença. Não use `logo.url` como imagem por padrão e não trate a fonte como autorização. CNPJs permanecem nulos até confirmação.

## Campos

- `id`: identificador estável; `name`: nome da marca; `category`: categoria.
- `website`, `source`, `checked_at`, `website_status`: endereço, origem e data da conferência.
- `brand_guide`, `press_page`: manual e página de imprensa, quando identificados.
- `logo.url`: referência externa candidata (pode ser nula); `logo.source`: página que revelou a referência ou elemento de marca.
- `logo.reference_status`: referência encontrada na página, endpoint que respondeu com tipo de imagem, ou elemento de marca na página sem arquivo direto verificado.
- `logo.local_path`: arquivo autorizado presente no repositório, ou nulo.
- `logo.redistribution`: situação de redistribuição; `permission_source` e `permission_note`: evidência ou página de termos para revisão. Uma página de termos **não** é licença.
- `cnpj`: entidade jurídica identificada, ou nulo. Uma marca pode representar múltiplos CNPJs.

## Consumir

```js
import { findBrand, approvedLogo } from './integracao.mjs';

const response = await fetch('./logos-parana.json');
if (!response.ok) throw new Error('Catálogo indisponível');
const catalog = await response.json();
const brand = findBrand(catalog, 'Sanepar');
const image = approvedLogo(brand); // null enquanto pendente
// Mostre o nome ou iniciais quando image for null.
```

A função `approvedLogo` aceita apenas um caminho local sob `assets/brands/` com status autorizado e referência de permissão HTTPS. O consumidor ainda deve respeitar as condições específicas de cada titular.

A URL pública do JSON é [logos-parana.json](https://raw.githubusercontent.com/danielsartoreli/logos-parana/main/logos-parana.json). Para um projeto local, copie o arquivo de dados e o módulo de integração, seguindo as condições aplicáveis; não há licença geral de redistribuição de imagens.

## Revisão e contribuição

1. Confirme o titular e a versão atual do logotipo por uma fonte institucional.
2. Verifique autorização ou base jurídica específica para redistribuição pública no formato pretendido; não presuma que o arquivo disponível na internet seja livre.
3. Registre fonte, escopo da licença, restrições de marca, data e atribuição. Inclua o arquivo apenas se a permissão contemplar o uso.
4. Abra um PR com evidência verificável e execute `node scripts/validate-catalog.mjs` (teste de snapshot desta versão).
5. Se não houver confirmação, mantenha o caminho local nulo e a redistribuição pendente.

Projeto independente, sem vínculo com titulares ou órgãos públicos. Referências legais: [Lei 9.279/1996](https://www.planalto.gov.br/ccivil_03/leis/l9279.htm), [Lei 9.610/1998](https://www.planalto.gov.br/ccivil_03/leis/l9610.htm).

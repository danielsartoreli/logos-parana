# Dados e integração

Versão **0.6.1** do catálogo: 132 marcas, 11 categorias, 132 referências diretas (incluindo ícones de aplicativos e referências compartilhadas). A pesquisa original ocorreu em 26/12/2026; seis marcas de telefonia móvel foram adicionadas em 28/12/2026. As novas referências foram obtidas em fontes institucionais oficiais; os links diretos de Claro e TIM responderam com tipos de imagem por consulta HEAD, sem redistribuir arquivos. O endereço do Ítalo continua apontando para sua loja oficial. Cinco redes de alimentação foram adicionadas em 28/12/2026 e quatro marcas existentes receberam referências de imagem: Madero, Jeronimo Burger, Vivo e URBS. As 132 prévias opcionais consultam fontes externas identificadas, incluindo diretórios institucionais, coleções públicas e fontes oficiais, e podem usar versões monocromáticas ou anteriores da identidade visual. Nenhuma delas passa a constituir arquivo autorizado. Em 29/12/2026 foram adicionadas 19 marcas financeiras, todas com imagem externa que respondeu com tipo de imagem, conforme [metodologia e fontes](docs/bancos-brasileiros.md). No mesmo dia, 21 serviços de streaming e 31 ferramentas de IA foram adicionados, cada um com referência de imagem externa identificada; as fontes incluem páginas da App Store brasileira com desenvolvedor correspondente e coleções públicas de ícones. Veja [serviços digitais](docs/servicos-digitais.md) e a [revisão visual de 29/12/2026](docs/revisao-visual.md).

A categoria **Telefonia e internet** reúne operadoras móveis e internet fixa. Ligga, Sercomtel e Ampernet foram transferidas de Serviços essenciais sem alteração de IDs. Consumidores que filtram pela categoria antiga devem considerar a nova categoria. Consulte os links de origem de cada registro para evidência de atuação local, e os mapas oficiais para cobertura em um endereço específico.

**Nenhum arquivo de marca de terceiros está incluído.** A presença de uma imagem no site, ainda que oficial, não comprova direito de republicação; as referências diretas não constituem garantia de disponibilidade, autenticidade visual ou licença. A galeria oferece consulta visual opcional e separada em `visual-references.json`, com fontes HTTPS previamente conferidas, sem alterar `logo.local_path` ou o estado de redistribuição. Não use `logo.url` como imagem por padrão e não trate a fonte como autorização. CNPJs permanecem nulos até confirmação.

## Campos

- `id`: identificador estável; `name`: nome da marca; `category`: categoria.
- `website`, `source`, `checked_at`, `website_status`: endereço, origem e data da conferência.
- `brand_guide`, `press_page`: manual e página de imprensa, quando identificados.
- `logo.url`: referência externa candidata (pode ser nula); `logo.source`: página que revelou a referência ou elemento de marca.
- `logo.reference_status`: referência encontrada na página, endpoint que respondeu com tipo de imagem, ou elemento de marca na página sem arquivo direto verificado.
- `logo.local_path`: arquivo autorizado presente no repositório, ou nulo.
- `logo.redistribution`: situação de redistribuição; `permission_source` e `permission_note`: evidência ou página de termos para revisão. Uma página de termos **não** é licença.
- `billing` (categorias digitais): modalidade de cobrança paga, fonte oficial de planos/cobrança e data de conferência. Não significa que o usuário tenha contratado o serviço.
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
4. Abra um PR com evidência verificável e execute `node scripts/validate-catalog.mjs` (validação dos registros).
5. Se não houver confirmação, mantenha o caminho local nulo e a redistribuição pendente.

Projeto independente, sem vínculo com titulares ou órgãos públicos. Referências legais: [Lei 9.279/1996](https://www.planalto.gov.br/ccivil_03/leis/l9279.htm), [Lei 9.610/1998](https://www.planalto.gov.br/ccivil_03/leis/l9610.htm).

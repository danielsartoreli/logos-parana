<div align="center">

![Logos Paraná](assets/logos-parana.svg)

<a href="https://www.casamilitar.pr.gov.br/Pagina/Bandeira-e-Hino-do-Parana"><img src="assets/bandeira-parana.png" width="120" alt="Bandeira do Estado do Paraná"></a>

<sub>Paraná, Brasil · <a href="https://www.casamilitar.pr.gov.br/Pagina/Bandeira-e-Hino-do-Parana">Fonte da bandeira: Casa Militar do Paraná</a></sub>

![JSON](https://img.shields.io/badge/JSON-Cat%C3%A1logo-252525?style=for-the-badge&logo=json&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-Contribua-1F2328?style=for-the-badge&logo=github) ![Paraná](https://img.shields.io/badge/Paran%C3%A1-Brasil-24794E?style=for-the-badge) ![Marcas](https://img.shields.io/badge/Marcas-132-C89B40?style=for-the-badge)

**Catálogo brasileiro de marcas para sistemas financeiros, aplicações e interfaces.**

[![Abrir galeria](https://img.shields.io/badge/Galeria-Consultar%20marcas-24794E?style=for-the-badge)](https://danielsartoreli.github.io/logos-parana/)

**132 marcas · 132 referências diretas · 0 imagens de marcas distribuídas**

**39 bandeiras regionais · 27 UFs e 12 municípios do Paraná**

[Consultar catálogo](#catálogo) · [Bandeiras](#bandeiras-do-brasil-e-do-paraná) · [Como utilizar](#como-utilizar) · [Direitos de marca](#direitos-de-marca)

</div>

---

## Sobre o projeto

O **Logos Paraná** nasceu para facilitar a identificação de empresas e serviços em aplicativos financeiros e sistemas de gestão. A versão **0.6.2** reúne **132 marcas em 11 categorias**, com informações de origem e links institucionais. A [galeria pesquisável](https://danielsartoreli.github.io/logos-parana/) permite localizar instituições por nome, categoria e disponibilidade de imagem. É uma seleção editorial de marcas úteis para despesas cotidianas na região, incluindo serviços digitais; não é um ranking econômico nem uma lista de CNPJs distintos.

## Explore o catálogo

| Categoria | Marcas | Exemplos |
|:---|---:|:---|
| <img src="assets/icons/servicos-essenciais.svg" width="20" height="20" alt="" /> Serviços essenciais | **3** | Copel, Sanepar, Compagas |
| <img src="assets/icons/telefonia-internet.svg" width="20" height="20" alt="" /> Telefonia e internet | **9** | Claro, TIM, Vivo, Sercomtel, Ligga |
| <img src="assets/icons/mercados-atacarejo.svg" width="20" height="20" alt="" /> Mercados e atacarejo | **10** | Super Muffato, Max Atacadista, Condor |
| <img src="assets/icons/farmacias.svg" width="20" height="20" alt="" /> Farmácias | **5** | Nissei, Morifarma, CallFarma |
| <img src="assets/icons/saude.svg" width="20" height="20" alt="" /> Saúde | **7** | Unimed Curitiba, Nossa Saúde, Paraná Clínicas |
| <img src="assets/icons/comercio-beleza-casa.svg" width="20" height="20" alt="" /> Comércio, beleza e casa | **9** | O Boticário, Eudora, Quem disse, Berenice? |
| <img src="assets/icons/transporte-pedagio.svg" width="20" height="20" alt="" /> Transporte e pedágio | **6** | URBS, Viação Garcia, EPR Litoral Pioneiro |
| <img src="assets/icons/alimentacao.svg" width="20" height="20" alt="" /> Alimentação | **8** | Madero, McDonald’s, Burger King, Subway, KFC |
| <img src="assets/icons/financas-cooperativas.svg" width="20" height="20" alt="" /> Finanças e cooperativas | **23** | Nubank, C6 Bank, Itaú, Caixa, Sicredi, Cresol |

## Bandeiras do Brasil e do Paraná

Um catálogo independente das marcas comerciais para consultar símbolos regionais, com **27 UFs (26 estados e Distrito Federal) e 12 municípios do Paraná**, em arquivos SVG, PNG e JPG.

- [Catálogo JSON](bandeiras-brasil.json) com códigos IBGE, referências institucionais, origem, autoria e condição de direitos de cada imagem.
- [Galeria de bandeiras](https://danielsartoreli.github.io/logos-parana/bandeiras.html).
- [Documentação e exemplos de integração](docs/bandeiras.md).
- [Arquivos de bandeiras](assets/bandeiras).

As imagens são reproduções de referência cujas fichas no Wikimedia Commons indicam domínio público. Consulte as regras específicas de uso de insígnias, créditos e as fontes oficiais; não é certificação ou endosso governamental. O catálogo de logotipos comerciais continua separado, com sua própria política de redistribuição.

## Como utilizar

Os dados estão em [`logos-parana.json`](logos-parana.json). Para consultar localmente:

```bash
git clone https://github.com/danielsartoreli/logos-parana.git
cd logos-parana
````

Ou consuma o catálogo em uma aplicação JavaScript:

```js
const { brands } = await fetch(
  'https://raw.githubusercontent.com/danielsartoreli/logos-parana/main/logos-parana.json'
).then(response => {
  if (!response.ok) throw new Error('Catálogo indisponível');
  return response.json();
});
const empresas = brands.filter(marca => marca.category === 'Serviços essenciais');
````

Cada registro informa marca, categoria, site, fonte, situação da identificação e condições de redistribuição de imagens. CNPJs não verificados e caminhos locais de imagens pendentes permanecem nulos. Veja o [guia dos dados](DATA.md) e o [módulo de integração](integracao.mjs).

## Identidade visual das empresas

A pesquisa original foi realizada em 26/12/2026; as expansões de telefonia e alimentação foram conferidas em 28/12/2026 e as de finanças, streaming e inteligência artificial em 29/12/2026. O catálogo reúne **132 referências diretas** para consulta, incluindo ícones de aplicativos e duas referências compartilhadas. Links externos são somente referências, não licenças de uso. Os primeiros manuais oficiais identificados são:

| Marca | Material de identidade visual | Imagem no catálogo |
|:---|:---|:---|
| Caixa | [Manual oficial da identidade de 2026](https://marca.caixa.gov.br/caixa/marca) | Pendente de confirmação da redistribuição |
| Sicredi | [Manual oficial da marca](https://marca.sicredi.com.br/logo/) | Pendente de confirmação da redistribuição |
| Copel | [Identidade visual oficial](https://www.copel.com/site/institucional/identidade-visual/) | Pendente de confirmação da redistribuição |
| Sanepar | [Manual da marca oficial](https://www.sanepar.com.br/manual-de-marca-sanepar) | Pendente de confirmação da redistribuição |

A galeria oferece uma opção **Exibir logotipos de referência** para consultar 132 referências de imagem externas revisadas em 29/12/2026. O navegador consulta a fonte original somente quando a opção é ativada; a imagem pode deixar de responder. O modo não altera o estado de redistribuição, não incorpora os arquivos nem autoriza sua reutilização. Quando a fonte não responde, a galeria informa a indisponibilidade. Veja a [revisão visual de todas as marcas](docs/revisao-visual.md). A Copel usa a versão branca original sobre o laranja institucional, conforme identidade do site oficial. A revisão não certifica a versão mais recente de cada identidade. Os arquivos de marca ainda não foram incorporados ao repositório. A identidade visual original no cabeçalho representa apenas o projeto.

## Catálogo

<details>
<summary><img src="assets/icons/servicos-essenciais.svg" width="20" height="20" alt="" /> <strong>Serviços essenciais</strong> · 3 marcas</summary>

- [Copel](https://www.copel.com/site/)
- [Sanepar](https://www.sanepar.com.br/)
- [Compagas](https://www.compagas.com.br/)
</details>

<details>
<summary><img src="assets/icons/telefonia-internet.svg" width="20" height="20" alt="" /> <strong>Telefonia e internet</strong> · 9 marcas</summary>

- [Claro](https://www.claro.com.br/mapa-de-cobertura)
- [TIM](https://www.tim.com.br/para-voce/cobertura-e-roaming/mapa-de-cobertura)
- [Vivo](https://vivo.com.br/para-voce/por-que-vivo/qualidade/cobertura)
- [Sercomtel](https://www.sercomtel.com.br/) (telefonia móvel regional, além de outros serviços)
- [Correios Celular](https://www.correioscelular.com.br/sobre-e-faq/)
- [NuCel](https://nubank.com.br/nu/nucel)
- [Inter Cel](https://inter.co/intercel)
- [Ligga](https://liggavc.com.br/) (internet fixa)
- [Ampernet](https://site.ampernet.com.br/site/central) (internet fixa)

Claro, TIM e Vivo têm atuação móvel no Paraná; Sercomtel informa operação celular em Londrina, seus distritos e Tamarana. Correios Celular, NuCel e Inter Cel são ofertas móveis com cobertura nacional ou via redes parceiras, sujeita à disponibilidade local. Não se presume que todas tenham rede própria. Oi Móvel não é incluída como operadora ativa independente, pois seus acessos foram incorporados por Claro, TIM e Vivo ([Anatel](https://www.gov.br/anatel/pt-br/assuntos/noticias/anatel-estabelece-novos-valores-de-referencia-para-roaming)).

</details>

<details>
<summary><img src="assets/icons/mercados-atacarejo.svg" width="20" height="20" alt="" /> <strong>Mercados e atacarejo</strong> · 10 marcas</summary>

- [Super Muffato](https://www.supermuffato.com.br/)
- [Max Atacadista](https://www.maxatacadista.com.br/)
- [Condor](https://www.condor.com.br/)
- [Festval](https://www.superfestval.com.br/)
- [Jacomar](https://www.jacomar.com.br/)
- [Amigão Supermercados](https://www.amigao.com/)
- [Tozetto](https://www.tozetto.com.br/historia)
- [Rio Verde Supermercados](https://www.rederioverde.com.br/)
- [Agricer](https://www.agricer.com.br/)
- [Ítalo Supermercados](https://loja.superitalo.com.br/)

</details>

<details>
<summary><img src="assets/icons/farmacias.svg" width="20" height="20" alt="" /> <strong>Farmácias</strong> · 5 marcas</summary>

- [Nissei](https://www.farmaciasnissei.com.br/)
- [Morifarma](https://www.morifarma.com.br/)
- [CallFarma](https://www.callfarma.com.br/)
- [Farmácias Vale Verde](https://farmaciasvaleverde.com.br/)
- [Farmácias Unipreço](https://www.farmaciasunipreco.com.br/)

</details>

<details>
<summary><img src="assets/icons/saude.svg" width="20" height="20" alt="" /> <strong>Saúde</strong> · 7 marcas</summary>

- [Unimed Curitiba](https://www.unimedcuritiba.com.br/unimed-curitiba)
- [Nossa Saúde](https://www.nossasaude.com.br/)
- [Paraná Clínicas](https://www.paranaclinicas.com.br/)
- [Frischmann Aisengart](https://labfa.com.br/)
- [Hospital Pequeno Príncipe](https://pequenoprincipe.org.br/)
- [Hospital São Marcelino Champagnat](https://hospitalmarcelino.com.br/)
- [Hospital Santa Cruz](https://www.rededorsaoluiz.com.br/hospital/santa-cruz/o-hospital/sobre/)

</details>

<details>
<summary><img src="assets/icons/comercio-beleza-casa.svg" width="20" height="20" alt="" /> <strong>Comércio, beleza e casa</strong> · 9 marcas</summary>

- [O Boticário](https://www.boticario.com.br/)
- [Eudora](https://www.eudora.com.br/)
- [Quem disse, Berenice?](https://www.quemdisseberenice.com.br/)
- [Gazin](https://www.gazin.com.br/)
- [Lojas MM](https://www.lojasmm.com/portateis/d)
- [Daju](https://www.daju.com.br/)
- [Balaroti](https://www.balaroti.com.br/sobre-a-balaroti)
- [Nichele](https://www.nichele.com.br/institucional/sobre)
- [MadeiraMadeira](https://www.madeiramadeira.com.br/)

</details>

<details>
<summary><img src="assets/icons/transporte-pedagio.svg" width="20" height="20" alt="" /> <strong>Transporte e pedágio</strong> · 6 marcas</summary>

- [URBS](https://www.urbs.curitiba.pr.gov.br/portal/)
- [Viação Garcia](https://www.viacaogarcia.com.br/)
- [EPR Litoral Pioneiro](https://eprlpioneiro.com.br/)
- [Princesa dos Campos](https://www.princesadoscampos.com.br/passagem-de-onibus)
- [Viação Graciosa](https://www.viacaograciosa.com.br/)
- [Expresso Nordeste](https://www.expnordeste.com.br/)

</details>

<details>
<summary><img src="assets/icons/alimentacao.svg" width="20" height="20" alt="" /> <strong>Alimentação</strong> · 8 marcas</summary>

- [Madero](https://www.restaurantemadero.com.br/pt)
- [Jeronimo Burger](https://www.jeronimoburger.com.br/home)
- [Baggio Pizzeria](https://pizzariabaggio.com.br/)
- [McDonald’s](https://www.mcdonalds.com.br/)
- [Burger King](https://www.burgerking.com.br/)
- [Subway](https://www.subway.com/pt-br)
- [KFC](https://kfcbrasil.com.br/)
- [Pizza Hut](https://www.pizzahut.com.br/)

As cinco redes têm presença regional confirmada por páginas institucionais das marcas ou dos shoppings de Curitiba; as imagens são referências visuais publicadas nessas fontes, não garantia de versão oficial vigente nem direito de redistribuição. Consulte a fonte de cada registro.

</details>

<details>
<summary><img src="assets/icons/financas-cooperativas.svg" width="20" height="20" alt="" /> <strong>Finanças e cooperativas</strong> · 23 marcas</summary>

- [Cresol](https://cresol.com.br/)
- [Sisprime do Brasil](https://www.sisprimedobrasil.com.br/a-sisprime/)
- [Banco Bari](https://bancobari.com.br/)
- [Uniprime](https://www.uniprime.com.br/)

- [Bradesco](https://banco.bradesco/)
- [C6 Bank](https://www.c6bank.com.br/)
- [Itaú](https://www.itau.com.br/)
- [BTG Pactual](https://www.btgpactual.com/)
- [Banco PAN](https://www.bancopan.com.br/)
- [PicPay](https://picpay.com/pt-br/pf)
- [Mercado Pago](https://www.mercadopago.com.br/)
- [Banco do Brasil](https://www.bb.com.br/)
- [Santander](https://www.santander.com.br/)
- [PagBank](https://pagbank.com.br/)
- [Banco Inter](https://inter.co/)
- [Neon](https://neon.com.br/)
- [Caixa Econômica Federal](https://www.caixa.gov.br/)
- [Nubank](https://nubank.com.br/)
- [InfinitePay](https://www.infinitepay.io/)
- [99Pay](https://99app.com/99pay/)
- [Sicoob](https://www.sicoob.com.br/)
- [Sicredi](https://www.sicredi.com.br/home/)
- [Banco Safra](https://www.safra.com.br/)

As 19 novas marcas incluem os 15 conglomerados/instituições do grupo Top 15 por número de clientes do [Banco Central, 3º trimestre de 2026](https://www3.bcb.gov.br/ranking/) (BTG Pactual e Banco PAN como marcas distintas; InfinitePay como marca da CloudWalk), além de Sicoob, Sicredi e Safra. O grupo inclui instituições de pagamento, não só bancos. A ordem da página do BC é por reclamações, não por popularidade. Veja a [metodologia do recorte](docs/bancos-brasileiros.md).

</details>

<details>
<summary><img src="assets/icons/streaming.svg" width="20" height="20" alt="" /> <strong>Streaming</strong> · 21 marcas</summary>

- [Netflix](https://www.netflix.com/br/)
- [Prime Video](https://www.primevideo.com/)
- [Disney+](https://www.disneyplus.com/pt-br)
- [HBO Max](https://www.hbomax.com/br/pt)
- [Globoplay](https://globoplay.globo.com/)
- [Apple TV](https://www.apple.com/br/apple-tv/)
- [Paramount+](https://www.paramountplus.com/br/)
- [Crunchyroll](https://www.crunchyroll.com/pt-br/)
- [YouTube Premium](https://www.youtube.com/premium)
- [YouTube Music](https://music.youtube.com/)
- [Spotify](https://www.spotify.com/br/)
- [Deezer](https://www.deezer.com/br/)
- [Amazon Music](https://music.amazon.com.br/)
- [Apple Music](https://www.apple.com/br/apple-music/)
- [TIDAL](https://tidal.com/)
- [Twitch Turbo](https://www.twitch.tv/turbo)
- [MUBI](https://mubi.com/pt/br)
- [Premiere](https://premiere.globo.com/)
- [Claro tv+](https://www.clarotvmais.com.br/)
- [SKY+](https://www.sky.com.br/skymais)
- [Telecine](https://globoplay.globo.com/telecine/)

</details>

<details>
<summary><img src="assets/icons/inteligencia-artificial.svg" width="20" height="20" alt="" /> <strong>Inteligência artificial</strong> · 31 marcas</summary>

- [ChatGPT](https://chatgpt.com/)
- [Codex](https://openai.com/pt-BR/codex/)
- [Claude](https://claude.ai/)
- [Claude Code](https://www.anthropic.com/claude-code)
- [Google Gemini](https://gemini.google.com/)
- [Google Antigravity](https://antigravity.google/)
- [GitHub Copilot](https://github.com/features/copilot)
- [Microsoft Copilot](https://copilot.microsoft.com/)
- [DeepSeek](https://chat.deepseek.com/)
- [Perplexity](https://www.perplexity.ai/)
- [Grok](https://grok.com/)
- [Mistral Le Chat](https://chat.mistral.ai/)
- [Qwen](https://chat.qwen.ai/)
- [Poe](https://poe.com/)
- [Cursor](https://cursor.com/)
- [Windsurf](https://windsurf.com/)
- [Groq](https://groq.com/)
- [Midjourney](https://www.midjourney.com/)
- [ElevenLabs](https://elevenlabs.io/)
- [Suno](https://suno.com/)
- [Udio](https://www.udio.com/)
- [Adobe Firefly](https://firefly.adobe.com/)
- [Manus](https://manus.im/)
- [Lovable](https://lovable.dev/)
- [Canva](https://www.canva.com/pt_br/)
- [Runway](https://runwayml.com/)
- [Replit](https://replit.com/)
- [Hugging Face](https://huggingface.co/)
- [NVIDIA NIM](https://build.nvidia.com/)
- [OpenRouter](https://openrouter.ai/)
- [Gemini Notebook (NotebookLM)](https://notebooklm.google.com/)

</details>

A expansão de streaming e IA contempla serviços com assinatura paga, cobrança por uso ou licença/pacote pago, ferramentas web e produtos incluídos em planos compartilhados. Consulte a [documentação e as fontes](docs/servicos-digitais.md) para critérios, ícones e limitações.

## Roadmap

- [x] Seleção editorial inicial de 50 marcas.
- [x] Expandir o catálogo com seis marcas de telefonia móvel e categoria própria de telefonia e internet.
- [x] Incluir 19 marcas financeiras nacionais e referências para integração de lançamentos.
- [x] Adicionar 21 serviços de streaming e 31 ferramentas de inteligência artificial.
- [x] Catálogo JSON e identidade visual do projeto.
- [ ] Validar CNPJs na Receita Federal, distinguindo marcas, grupos e filiais.
- [x] Confirmar acesso direto aos sites das 50 marcas iniciais, inclusive Ligga e Cresol.
- [x] Registrar as referências de marca e fontes institucionais para revisão.
- [ ] Confirmar as permissões específicas de redistribuição com os titulares.
- [ ] Incorporar apenas imagens com base jurídica adequada, sem alterações indevidas.
- [x] Criar galeria pesquisável e módulo de integração JSON.
- [ ] Preparar distribuição dos arquivos autorizados.

## Direitos de marca

Projeto independente, sem vínculo, endosso ou patrocínio das instituições listadas. Marcas pertencem aos respectivos titulares. Este repositório não concede direito de uso das marcas ou redistribuição de seus logotipos. Contribuições que adicionarem imagens devem indicar a origem e a comprovação da permissão de redistribuição. Consulte a [Lei nº 9.279/1996](https://www.planalto.gov.br/ccivil_03/leis/l9279.htm) e a [Lei nº 9.610/1998](https://www.planalto.gov.br/ccivil_03/leis/l9610.htm).

## Estatísticas de acesso e privacidade

As estatísticas da página pública são opcionais: a caixa **Permitir estatísticas de visita** vem desmarcada na primeira visita e pode ser desmarcada a qualquer momento. A preferência é salva localmente no navegador; Do Not Track e Global Privacy Control são respeitados. Com autorização, o navegador envia um único registro de visualização ao Umami Cloud (domínio e caminho público fixos, título da página, identificador público do site). O serviço estima localização a partir do IP da conexão e processa o agente de usuário; não enviamos pesquisas, parâmetros da URL, fragmentos, referências, dados de formulários, credenciais ou identificadores de pessoas. O painel de métricas é privado. O plano Hobby retém os dados por até seis meses; consulte a [política e informações de privacidade do Umami](https://umami.is/privacy-faq).

## Contribua

Conhece uma marca relevante que ainda não está na lista? Abra uma issue com nome, categoria, site e fonte verificável. Sugestões são bem-vindas!

---

<div align="center">

**Desenvolvido por [Daniel Araya](https://github.com/danielsartoreli)**  
Curitiba · Paraná · Brasil 🇧🇷

</div>

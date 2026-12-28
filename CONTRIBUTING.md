# Como contribuir com Logos Paraná

Quer melhorar o catálogo de marcas do Paraná? A contribuição mais útil é trazer uma fonte institucional verificável para uma marca ou corrigir um dado que mudou. O projeto é independente e não representa os titulares das marcas.

## Comece pela issue

- [Sugerir uma marca](https://github.com/danielsartoreli/logos-parana/issues/new?template=sugerir-marca.md): informe nome, categoria, vínculo com o Paraná e site oficial.
- [Corrigir uma referência](https://github.com/danielsartoreli/logos-parana/issues/new?template=corrigir-referencia.md): indique o registro, o problema e uma nova fonte.
- Para relatar um problema de funcionamento, informe o comportamento esperado, o observado e como reproduzir.

Antes de abrir uma nova issue, consulte as existentes para evitar duplicidade.

## Alterações no catálogo

1. Faça um fork e crie uma branch descritiva.
2. Edite `logos-parana.json` seguindo os campos explicados em [DATA.md](DATA.md). Preserve IDs existentes. Use valores nulos para informações não confirmadas.
3. Registre a origem e a data de conferência. Mantenha a categoria coerente; novas categorias precisam de justificativa.
4. Não adicione arquivos de terceiros nem defina redistribuição como autorizada sem evidência específica verificável. Apenas referências visuais HTTPS conferidas e registradas em `visual-references.json` podem ser consultadas por opção explícita do visitante; não inclua fontes com restrição de uso identificada nem copie arquivos para o repositório.
5. Execute os testes da seção abaixo. Abra um pull request com uma descrição objetiva da melhoria.

## Testar a galeria localmente

Pré-requisitos: Node.js compatível com testes nativos e um navegador Chromium para a verificação visual. Não há instalação de dependências de produção.

```sh
node scripts/validate-catalog.mjs
node --test tests/catalog.test.mjs
node tests/browser-smoke.mjs
```

Para visualizar a página, use um servidor HTTP local (por exemplo, `python -m http.server 8000`), escolha uma porta livre e abra `http://localhost:8000/`. Não abra o HTML diretamente por `file://`, pois o navegador pode bloquear a leitura do JSON.

## Direitos e privacidade

Uma imagem encontrada em um site institucional não é necessariamente liberada para download, redistribuição ou uso comercial. Indique as restrições conhecidas e, na dúvida, mantenha apenas a referência à página oficial. Não publique dados pessoais, credenciais, documentos privados ou correspondências que não possam ser divulgadas.

O catálogo não concede licença geral para marcas. Consulte [Direitos de marca](README.md#direitos-de-marca).

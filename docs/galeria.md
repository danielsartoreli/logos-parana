# Galeria pesquisável

A página `index.html` usa apenas HTML, CSS e módulos JavaScript nativos. Não há frameworks, build ou serviços de terceiros.

## Visualização local

No diretório do repositório, sirva os arquivos via HTTP (não abra via `file://`).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Em seguida, acesse `http://127.0.0.1:8000/`.

## GitHub Pages

Em **Settings → Pages → Build and deployment**, selecione **Deploy from a branch**, a branch `main` e a pasta `/ (root)`, após integrar o PR. Nenhum serviço pago ou domínio próprio é necessário. O endereço esperado é `https://danielsartoreli.github.io/logos-parana/`, sujeito à confirmação da publicação.

## Dados e logotipos

O catálogo é carregado de `logos-parana.json` e oferece busca por nome, categoria, identificador e CNPJ (quando informado), filtros de categorias e situação do logotipo, fontes oficiais e download JSON.

Para exibir um arquivo de logo, o registro precisa de `logo.redistribution: "autorizada"`, `logo.permission_source` com URL HTTP(S) de prova e `logo.local_path` relativo sob `assets/` ou `logos/` (PNG, JPEG, WebP ou SVG). A existência de um caminho ou URL pública **não constitui autorização**; mantenedores devem conferir a permissão e seus termos antes de incluir arquivos. Para outros registros, a interface usa iniciais neutras. Imagens candidatas em `logo.url` e páginas de origem em `logo.source` são links opcionais, nunca carregados como imagens nem interpretados como autorização. Links externos não concedem direitos.

## Testes

```sh
node --test tests/catalog.test.mjs
```

Os testes requerem Node.js 22.7 ou superior e verificam filtros, validação de dados, URLs e a exigência de autorização para imagens locais.

Teste opcional em um browser Chromium instalado:

```sh
node tests/browser-smoke.mjs
```

No Linux ou outro ambiente, ajuste a variável `CHROME_PATH` conforme necessário. O teste usa porta efêmera vinculada a localhost e perfil temporário isolado.

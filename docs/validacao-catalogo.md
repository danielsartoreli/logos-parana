# Validação e novas contribuições

Execute na raiz, com Node.js 22 ou superior:

```sh
node scripts/validate-catalog.mjs
node --test tests/*.test.mjs
```

A validação aceita novas marcas e categorias sem depender de contagens fixas. O ID deve ser único e usar letras ASCII minúsculas, números e hífens. O CNPJ pode permanecer `null`: quando preenchido, deve usar o formato brasileiro de 14 posições (inclusive o formato alfanumérico); a validação sintática não confirma cadastro fiscal ou dígito verificador. Use datas ISO reais e URLs HTTPS sem credenciais.

A referência a uma página ou imagem oficial não representa autorização. Enquanto pendente ou não autorizada, a marca não deve ter arquivo local. Para registrar uma autorização, inclua a fonte pública HTTPS, a nota documentando o alcance da permissão e o arquivo em `assets/brands/` com nome simples e extensão de imagem permitida. O validador exige o arquivo regular e rejeita arquivos sem registro nesse diretório, mas não substitui a revisão humana da licença nem a inspeção do conteúdo do arquivo. Não conclua que uma marca pode ser redistribuída apenas porque a validação passou.

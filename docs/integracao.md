# Integração com lançamentos financeiros

O módulo ESM não requer dependências e não consulta serviços externos. Importe o catálogo JSON e as funções de `integracao.mjs` no seu projeto.

```js
import { findBrand, findTransactionBrand, approvedLogo } from './integracao.mjs';

const catalog = await fetch('./logos-parana.json').then(r => r.json());
const brand = findTransactionBrand(catalog, 'Fatura Copel');
console.log(brand?.id); // copel
console.log(approvedLogo(brand)); // null enquanto não houver autorização
```

- `findBrand(catalog, texto)`: busca exata por nome ou ID, normalizando acentos, caixa e pontuação (comportamento anterior).
- `findTransactionBrand(catalog, texto)`: retorna uma marca única ou `null`. Reconhece nome/ID completo e aliases explícitos; aceita prefixos comuns (fatura, pagamento, Pix, débito, compra, boleto, conta, mensalidade, tarifa, recarga, cartão e assinatura), com conectivos opcionais, e mês/ano numérico ao final de descrições com esses prefixos.
- `approvedLogo(brand)`: retorna somente o caminho local quando há status explícito de autorização e fonte indicada. Identificar uma marca não autoriza a redistribuição de sua imagem.

Exemplos: `Pagamento Sanepar`, `Fatura Copel 12/2026`, `Compra Boticário`. Termos genéricos como `Muffato`, descrições livres como `Pagamento de fornecedor da Copel` e descrições que poderiam apontar para mais de uma marca não são resolvidas automaticamente. Use um ícone neutro como fallback e permita correção manual.

Os aliases são revisados e vinculados ao ID; não há correspondência aproximada nem busca de substrings. Não envie dados bancários a terceiros para identificar marcas.

Exemplos de finanças: `Cartão C6`, `Fatura Itaúcard`, `Pagamento Banco Inter`, `Pix Mercado Pago`, `Pagamento PagSeguro`. As correspondências usam aliases explícitos, e as marcas de telefonia NuCel e Inter Cel permanecem distintas.

Exemplos de assinaturas digitais: `Assinatura Netflix`, `Mensalidade Disney Plus`, `Pagamento ChatGPT Plus`, `Assinatura Claude Code`, `Fatura GitHub Copilot`. Termos genéricos como Apple, Google, Amazon, OpenAI e Copilot não identificam automaticamente um produto específico.

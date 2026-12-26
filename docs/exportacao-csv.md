# Exportação CSV

Na galeria, **Baixar catálogo CSV** baixa todas as marcas do catálogo, independentemente de filtros ativos. O arquivo é gerado no navegador a partir do JSON atual; não é necessário atualizar uma cópia separada.

- Codificação UTF-8 com BOM, separador ponto-e-vírgula e linhas CRLF, configuração usual do Excel em português brasileiro.
- Campos vazios representam valores ainda não informados. Aspas e separadores são escapados.
- Campos que poderiam ser tratados como fórmulas pelo Excel são prefixados com apóstrofo por segurança. Para os dados originais sem essa adaptação, use o JSON.
- URLs e condições de redistribuição são somente referências. Não são imagens nem autorizações.

Teste: `node --test tests/csv.test.mjs`.

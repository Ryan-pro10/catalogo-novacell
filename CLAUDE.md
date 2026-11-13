# Catálogo NovaCell (demonstração)

Catálogo online de uma loja de celulares, acessórios e eletrodomésticos. É uma demonstração para cliente, então precisa parecer profissional e pronta para uso.

Objetivo: transformar seguidores do Instagram e clientes da loja física em contatos de WhatsApp. Não há carrinho nem pagamento: toda ação abre `wa.me` com mensagem pronta.

## Arquivo

- `index.html`: HTML + CSS + JS num arquivo só. Sem framework e sem dependências além do Google Fonts.
- `produtos.csv`: lista de produtos, editada pela loja (Excel/Google Planilhas). Separador `;`, UTF-8 com BOM, preços no formato `4299,00`.
- `fotos/`: fotos dos produtos (WebP).

O CSV é lido com `fetch`, então o site precisa ser servido por HTTP (hospedagem ou servidor local). Aberto direto pelo arquivo (`file://`), a página mostra uma mensagem de erro com o botão do WhatsApp no lugar dos produtos.

## Estrutura do JavaScript (fim do arquivo)

- Fotos dos produtos ficam em `fotos/` (WebP) e são referenciadas pelo caminho no campo `imagem` (ex.: `"fotos/headset.webp"`); a pasta precisa ir junto com o HTML
- `CONFIG`: nome da loja, cidade, WhatsApp (`5544998305387`), telefone exibido, Instagram, endereço, horário, link do Maps, CNPJ, número de parcelas, mensagem padrão
- `CATEGORIAS`: `smartphones`, `fones`, `smartwatches`, `carregadores`, `capinhas`, `eletro`
- `PRODUTOS`: começa vazio e é preenchido por `carregarProdutos()` a partir do `produtos.csv`. Colunas: `nome`, `categoria`, `armazenamento`, `preco`, `precoAntigo` (opcional), `selo` (opcional), `vitrine` (`sim` = destaque do hero), `cor` (tom da ilustração), `descricao`, `imagem`
- `lerCSV()` / `lerPreco()` / `montarProdutos()`: aceitam `;` ou `,`, CSV salvo pelo Excel em Windows-1252, cabeçalho com acento e preço como `R$ 4.299,90`. Linhas com categoria ou preço inválidos são puladas com aviso no console
- `ilustracao()`: SVG de reserva por categoria quando o produto não tem foto
- `msgProduto()`: mensagem do WhatsApp do card, inclui nome, armazenamento e preço atual
- Filtro por categoria (cards + chips + rodapé) e busca sem acento em tempo real

As meta tags de SEO e Open Graph ficam fixas no `<head>` e precisam ser editadas na mão (robôs e prévias de link não executam JS).

## Regras de design

- Mobile-first (a maioria vem do Instagram pelo celular)
- Cor principal `#6D4AFF`, fundo claro, cantos arredondados
- Fontes: Poppins (títulos) e Inter (texto)
- Respeitar `prefers-reduced-motion` e manter foco visível no teclado

## Regras de código

- Não adicionar frameworks nem bibliotecas
- Código comentado em português
- Manter os dados editáveis no topo do script (`CONFIG`, `CATEGORIAS`); produtos e preços ficam só no `produtos.csv`
- Depois de mudar o JS, validar a sintaxe e testar (por HTTP) o filtro, a busca e os links do WhatsApp

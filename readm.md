# Catálogo Eletrotelli

Catálogo online da Eletrotelli ([@eletrotelli](https://instagram.com/eletrotelli)): celulares e acessórios, eletrodomésticos e eletrônicos. Aberto de segunda a sábado. É uma demonstração para cliente, então precisa parecer profissional e pronta para uso.

Objetivo: transformar seguidores do Instagram e clientes da loja física em contatos de WhatsApp. Não há carrinho nem pagamento: toda ação abre `wa.me` com mensagem pronta.

## Arquivo

- `index.html`: só o HTML (estrutura da página, meta tags e sprite de ícones SVG). Sem framework e sem dependências além do Google Fonts.
- `css/estilos.css`: todo o visual, escrito mobile-first (regras base = celular; `@media (min-width: 400/600/860/1024px)` ampliam). Efeitos de hover ficam dentro de `@media (hover: hover)`.
- `js/`: scripts clássicos com `defer`, carregados nesta ordem (compartilham variáveis globais):
  1. `config.js`: `CONFIG`, `CATEGORIAS`, `ARQUIVO_PRODUTOS`, `PRODUTOS`
  2. `utilitarios.js`: `$`, `$$`, `formatarReal`, `normalizar`, `linkWhats`, `msgProduto`, `escapar`
  3. `ilustracoes.js`: `ilustracao()` e `midia()`
  4. `produtos.js`: `lerCSV()`, `lerPreco()`, `montarProdutos()`, `carregarProdutos()`, `mostrarErroProdutos()`
  5. `app.js`: renderização, eventos, animação e inicialização
- `produtos.csv`: lista de produtos, editada pela loja (Excel/Google Planilhas). Separador `;`, UTF-8 com BOM, preços no formato `4299,00`.
- `fotos/`: fotos dos produtos (WebP).

O CSV é lido com `fetch`, então o site precisa ser servido por HTTP (hospedagem ou servidor local). Aberto direto pelo arquivo (`file://`), a página mostra uma mensagem de erro com o botão do WhatsApp no lugar dos produtos.

## Estrutura do JavaScript (pasta `js/`)

- Fotos dos produtos ficam em `fotos/` (WebP) e são referenciadas pelo caminho no campo `imagem` (ex.: `"fotos/headset.webp"`); a pasta precisa ir junto com o HTML
- `CONFIG`: nome da loja, cidade, WhatsApp (`5544991577941`), telefone exibido, Instagram, endereço, horário, link do Maps, CNPJ, número de parcelas, mensagem padrão
- `CATEGORIAS`: `smartphones`, `fones`, `smartwatches`, `carregadores`, `capinhas`, `eletro`
- `PRODUTOS`: começa vazio e é preenchido por `carregarProdutos()` a partir do `produtos.csv`. Colunas: `nome`, `categoria`, `armazenamento`, `preco`, `precoAntigo` (opcional), `selo` (opcional), `vitrine` (`sim` = destaque do hero), `cor` (tom da ilustração), `descricao`, `imagem`
- `lerCSV()` / `lerPreco()` / `montarProdutos()`: aceitam `;` ou `,`, CSV salvo pelo Excel em Windows-1252, cabeçalho com acento e preço como `R$ 4.299,90`. Linhas com categoria ou preço inválidos são puladas com aviso no console
- `ilustracao()`: SVG de reserva por categoria quando o produto não tem foto
- `msgProduto()`: mensagem do WhatsApp do card, inclui nome, armazenamento e preço atual
- Filtro por categoria (cards + chips + rodapé) e busca sem acento em tempo real

As meta tags de SEO e Open Graph ficam fixas no `<head>` e precisam ser editadas na mão (robôs e prévias de link não executam JS).

## Regras de design

- Mobile-first (a maioria vem do Instagram pelo celular). Testar em 360px e 390px: nada pode passar da largura da tela (senão o celular afasta o zoom da página toda), campos de texto com fonte de 16px ou mais (evita zoom do iPhone) e áreas de toque com pelo menos 44px
- Identidade da loja (igual ao Instagram): fundo preto `#0A0B0A`, verde da logo `#8CC63F` (neon `#A6E04E` nos brilhos) e branco. Textos em cima do verde ficam pretos
- Detalhes das artes da loja: parede de tijolos discreta, brilho verde-azulado atrás dos produtos, setas `>>>>` e títulos em caixa alta
- Logo em SVG no sprite do `index.html` (`#logo-e` = "E" de carregador, `#logo-cable` = cabo) + texto "letrotelli" em verde
- Fontes: Montserrat (títulos, pesos 700–900) e Inter (texto)
- Respeitar `prefers-reduced-motion` e manter foco visível no teclado

## Regras de código

- Não adicionar frameworks nem bibliotecas
- Código comentado em português
- Manter os dados editáveis em `js/config.js` (`CONFIG`, `CATEGORIAS`); produtos e preços ficam só no `produtos.csv`
- Depois de mudar o JS, validar a sintaxe e testar (por HTTP) o filtro, a busca e os links do WhatsApp

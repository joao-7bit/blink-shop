# BlinkShop

Marketplace demonstrativo desenvolvido com HTML, CSS e JavaScript. O projeto simula a experiência de uma loja online: catálogo, detalhes dos produtos, conta de cliente ou vendedor, carrinho e pedidos.

## Arquivos do projeto

| Arquivo ou pasta | O que faz |
| --- | --- |
| `index.html` | Ponto de entrada. Redireciona para a página principal. |
| `assets/BLINK SHOP !!!.HTML` | Estrutura da interface: cabeçalho, catálogo, formulários e telas da loja. |
| `style.css` | Cores, tipografia, cartões, formulários e adaptação para celular. |
| `script.js` | Produtos e interações: busca, conta demonstrativa, detalhes, carrinho, endereços, pedidos, avaliações e chat. |
| `imagens.js` | Liga a chave de cada produto ao caminho da imagem correspondente. |
| `catalogo-preview.html` | Página auxiliar para visualizar as imagens dos produtos. |
| `assets/blink-shop-logo.png` | Logo usada no cabeçalho, rodapé e ícone da aba. |
| `assets/produtos 1` a `assets/produtos 4` | Imagens dos produtos do catálogo. |

## Como abrir

Abra a pasta no VS Code e execute `index.html` com a extensão **Live Server**. Não é necessário instalar dependências nem executar um build.

## Como o app funciona

1. `index.html` abre a página principal dentro da pasta `assets`.
2. O HTML monta as telas e carrega `style.css`, `imagens.js` e `script.js`.
3. O JavaScript renderiza o catálogo e responde às ações do usuário.
4. Preferências e dados da demonstração são guardados no `localStorage` do navegador.

O HTML principal carrega `style.css`, `imagens.js` e `script.js`. Os arquivos soltos `.css` e `.js` que também aparecem na raiz não são usados pela página publicada.

## Recursos demonstrados

- Busca, categorias, ordenação e favoritos.
- Detalhes de produto, avaliações e especificações editáveis no painel.
- Cadastro local de cliente ou vendedor e edição demonstrativa do catálogo.
- Carrinho, endereços salvos, consulta de CEP, sugestões de endereço e pedidos.
- Rastreamento simulado, notificações e chat automático.
- Layout responsivo para computadores e celulares.

## Explicação curta para apresentação

> “O BlinkShop é um protótipo front-end de marketplace. O HTML define as telas, o CSS controla a aparência e a responsividade, e o JavaScript implementa as interações. Como o projeto não tem servidor, os dados ficam no navegador e pagamentos ou pedidos não são reais.”

## Limitações da demonstração

Este projeto é somente front-end e não possui servidor. Contas, endereços, produtos e pedidos são locais a cada navegador; não há autenticação real, publicação compartilhada entre vendedores nem processamento de pagamentos. A busca de endereço e de CEP consulta serviços externos quando utilizada.

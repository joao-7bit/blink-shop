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
- Tela inicial de login ou cadastro local de cliente ou vendedor.
- Perfil de vendedor com nome da loja, logo opcional do computador e cor secundária personalizável.
- Acesso ao painel de administração reservado ao vendedor conectado.
- Carrinho, endereços salvos, consulta de CEP, sugestões de endereço e pedidos.
- Rastreamento simulado, notificações e chat automático.
- Layout responsivo para computadores e celulares.

## Mini textos para apresentar

**Abertura:** “O BlinkShop é um protótipo de marketplace. Ele demonstra como uma loja online pode organizar produtos, contas, carrinho e pedidos.”

**HTML:** “O HTML monta as telas e os elementos que aparecem para o usuário, como catálogo, formulários e detalhes dos produtos.”

**CSS:** “O CSS define as cores, o espaçamento e a aparência dos componentes. Também adapta a interface para telas menores.”

**JavaScript:** “O JavaScript dá comportamento à página: busca e filtros de produtos, carrinho, endereços, avaliações e painel demonstrativo do vendedor.”

**Dados:** “Como o projeto não tem servidor, as informações de demonstração ficam no armazenamento local do navegador. Não há pagamento nem autenticação reais.”

**Ferramenta de apoio:** “Usei o Copilot como apoio para implementar e organizar algumas partes. O README me ajuda a explicar a função de cada arquivo e as limitações do protótipo.”

## Limitações da demonstração

Este projeto é somente front-end e não possui servidor. Contas, logotipos, cores, endereços, produtos e pedidos são locais a cada navegador; não há autenticação real, publicação compartilhada entre vendedores nem processamento de pagamentos. A busca de endereço e de CEP consulta serviços externos quando utilizada.

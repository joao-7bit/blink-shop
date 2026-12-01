# BlinkShop

Marketplace demonstrativo desenvolvido com HTML, CSS e JavaScript. O projeto simula a experiência de uma loja online: catálogo, detalhes dos produtos, conta de cliente ou vendedor, carrinho e pedidos.

## Arquivos do projeto

| Arquivo ou pasta | O que faz |
| --- | --- |
| `index.html` | Ponto de entrada. Redireciona para a página principal. |
| `BLINK SHOP !!!.HTML` | Estrutura da interface: cabeçalho, catálogo, formulários e telas da loja. |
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
- Seletor de contas no perfil: troca imediatamente entre contas já cadastradas neste navegador ou abre o acesso para adicionar outra.
- Perfil de vendedor com nome da loja, logo opcional do computador e cor secundária personalizável.
- Aba **Vender** para publicar, editar e remover produtos, reservada ao vendedor conectado.
- Catálogo separado por loja: uma conta de vendedor nova começa sem produtos e gerencia apenas os anúncios da própria loja.
- Clientes podem descobrir lojas com produtos publicados e abrir o catálogo de cada loja. O catálogo de demonstração BlinkShop permanece separado.
- Campos de marca, modelo, cor, material, tecido, condição, garantia, tamanhos e categoria com listas de seleção e opção para informar valores personalizados.
- Publicação de uma foto ou vídeo por produto; vídeos de até 30 segundos. A mídia fica salva no IndexedDB do navegador.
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

## Contas de demonstração

Os quatro perfis abaixo são exemplos fictícios para testar o seletor de contas. Não use dados pessoais ou senhas reais no repositório.

| Perfil | E-mail de teste | Tipo | Loja de teste |
| --- | --- | --- | --- |
| Vendedor 1 | vendedor1@example.com | Vendedor | Loja Demo 1 |
| Vendedor 2 | vendedor2@example.com | Vendedor | Loja Demo 2 |
| Vendedor 3 | vendedor3@example.com | Vendedor | Loja Demo 3 |
| Vendedor 4 | vendedor4@example.com | Vendedor | Loja Demo 4 |

## Limitações da demonstração

Este projeto é somente front-end e não possui servidor. Contas, lojas, logotipos, cores, endereços, produtos e pedidos são locais a cada navegador; mídias dos produtos ficam no IndexedDB local. Não há autenticação real, publicação compartilhada entre dispositivos nem processamento de pagamentos. As contas cadastradas podem ser selecionadas no perfil do navegador, mas deixam de existir ao limpar os dados locais. A busca de endereço e de CEP consulta serviços externos quando utilizada.

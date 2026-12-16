# Grupo Cabral — Controle financeiro

Sistema de controle financeiro pessoal e da empresa, em um único arquivo HTML.

## O que tem

- Tela de entrada com cadastro: nome, e-mail, senha e nome da empresa
- Separação Pessoal x Empresa, com nome da empresa editável
- Saldo do mês, Recebi / Gastei / Falta pagar, previsão e meta
- Contas fixas e parceladas, com vencimento, atrasadas e botão Pagar
- Lançamentos com busca, editar e apagar
- Resumo com gráficos
- Painel ADM do administrador, com controle de mensalidade por cliente
- Tema dia branco com azul e noite preto com dourado (sol/lua)
- Versão Auto, Computador ou Celular
- Backup: exportar e importar

## Como usar

Abra o arquivo `index.html` no navegador.

No primeiro acesso, cadastre o administrador na tela do sistema. Depois, clientes podem criar cadastro na mesma tela de entrada.

## Aviso importante

Esta é a versão em HTML solto. Usuários, lançamentos e mensalidades ficam salvos **só naquele navegador** (`localStorage`). Ela não sincroniza entre celular e computador, não tem servidor, recuperação de senha por e-mail nem cobrança integrada.

Para vender para clientes de fora com login real de cada cliente no mesmo lugar, painel ADM enxergando todos e bloqueio à distância, é preciso hospedar o sistema com servidor e banco de dados.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub, por exemplo `grupo-cabral`.
2. Envie os arquivos `index.html` e `README.md` para o repositório.
3. No repositório, abra **Settings > Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`, e salve.
5. O GitHub mostra o link publicado, normalmente `https://SEU-USUARIO.github.io/grupo-cabral/`.

Se o repositório for público, qualquer pessoa pode ver o código. Não coloque senha de administrador nem dados de clientes no código ou no repositório.

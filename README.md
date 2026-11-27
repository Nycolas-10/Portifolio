# Portfólio Web

Projeto acadêmico desenvolvido com HTML, CSS, JavaScript e Bootstrap 5. O site reúne páginas de apresentação, conteúdos das áreas do conhecimento, projetos e um formulário de contato.

### Como executar o projeto localmente

1. Baixe e extraia os arquivos do projeto.
2. Abra o Visual Studio Code.
3. Clique em Arquivo → Abrir Pasta e selecione a pasta do projeto.
4. Acesse a aba Extensões do VS Code.
5. Pesquise por Live Server e instale a extensão de Ritwick Dey.
6. Abra o arquivo index.html.
7. Clique com o botão direito e selecione Open with Live Server.
8. O site será aberto automaticamente no navegador.

O projeto será executado em um endereço local,
geralmente http://127.0.0.1:5500.

## 1. Tecnologias utilizadas

- **HTML5:** estrutura das páginas.
- **CSS3:** estilos e apresentação visual.
- **JavaScript:** validação do formulário e operações de gerenciamento das mensagens.
- **Bootstrap 5.3.3:** componentes e classes de interface.
- **LocalStorage e JSON:** cópia local das mensagens para os testes do CRUD.
- **FormSubmit:** serviço externo que encaminha os envios do formulário para o e-mail do responsável.

## 2. Ferramenta de automação (Etapa 2.2)

Na versão atual, a automação do formulário e da área administrativa é feita com **JavaScript**, utilizando o recurso **LocalStorage** do navegador. Essa escolha permite executar as operações diretamente no navegador, sem instalar um servidor ou configurar um banco de dados para o teste acadêmico.

As mensagens são convertidas para JSON com `JSON.stringify()` antes de serem armazenadas e recuperadas como objetos JavaScript com `JSON.parse()`. O código cria registros de demonstração na primeira execução, para facilitar a avaliação da área administrativa.

O formulário utiliza o **FormSubmit** para encaminhar as mensagens para `ts2nycolas25@gmail.com`. O envio é feito pelo endpoint AJAX do serviço, sem retirar o visitante da página. Após uma resposta de sucesso do serviço, uma cópia da mensagem também é registrada no LocalStorage em formato JSON para permitir os testes do CRUD na área administrativa.

**Ativação inicial:** no primeiro envio, o FormSubmit encaminha uma mensagem de confirmação para o endereço configurado. O responsável precisa abrir esse e-mail e confirmar a ativação. Até essa confirmação, o recebimento normal das mensagens ainda não estará ativo. Consulte a [documentação oficial do FormSubmit](https://formsubmit.co/documentation) e a página de [ajuda](https://formsubmit.co/help).

**Limitação:** o LocalStorage continua sendo local ao navegador e não sincroniza mensagens entre dispositivos. A área administrativa também continua sem autenticação por senha; não utilize esse painel para dados confidenciais.

## 3. Como executar o projeto

1. Extraia a pasta do projeto.
2. Abra a pasta `PortfolioWebCompleto` no Visual Studio Code ou em outro editor.
3. Execute o projeto por um servidor local, por exemplo, com a extensão **Live Server** do Visual Studio Code.
4. Abra o endereço local apresentado pelo servidor, normalmente `http://127.0.0.1:5500/` ou `http://localhost:5500/`, seguido de `index.html`.

O uso do mesmo endereço e navegador é importante porque o LocalStorage é separado por origem. A página de contato e a área administrativa devem ser abertas no mesmo navegador, perfil e endereço local para visualizar os mesmos registros.

## 4. Acesso à área administrativa

A área administrativa não aparece como opção no menu principal. Para acessá-la durante a avaliação, abra diretamente no navegador:

`http://127.0.0.1:5500/admin.html`

Se o Live Server apresentar outra porta ou endereço, mantenha esse endereço e acrescente `/admin.html`.

> **Observação de segurança:** nesta versão, a página está apenas fora do menu. Ela não possui autenticação nem controle de acesso por senha. Portanto, não deve ser utilizada para armazenar dados pessoais reais ou como painel administrativo de um site publicado.

## 5. Como testar o CRUD

O CRUD disponível na área administrativa permite testar as seguintes operações:

1. **Create (Criar):** acesse `contato.html`, preencha nome, e-mail, assunto e mensagem e clique em **Enviar**. O FormSubmit encaminhará a mensagem por e-mail; após a confirmação de sucesso do serviço, uma cópia será salva no LocalStorage.
2. **Read (Ler/Listar):** acesse `admin.html`. A lista é carregada automaticamente; também é possível clicar em **Carregar**.
3. **Update (Atualizar):** na linha da mensagem desejada, clique em **Editar**, altere os campos nas caixas de diálogo e confirme cada alteração.
4. **Delete (Excluir):** clique em **Excluir** na linha desejada e confirme a operação.

Na primeira execução, o sistema cria 20 mensagens fictícias para facilitar os testes. Elas são exemplos de demonstração, não mensagens enviadas por visitantes.

## 6. Páginas do projeto

- `index.html` — página inicial.
- `humanas.html` — Ciências Humanas.
- `natureza.html` — Ciências da Natureza.
- `matematica.html` — Matemática.
- `linguagens.html` — Linguagens.
- `ciberseguranca.html` — Cibersegurança.
- `blockchain.html` — Blockchain.
- `automacao.html` — Automação e Robótica.
- `edge.html` — Edge Computing.
- `projetos.html` — Projetos.
- `contato.html` — formulário de contato.
- `admin.html` — área administrativa para testar o gerenciamento das mensagens.

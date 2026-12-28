## Projeto *Angular Comp*

Projeto de Angular desenvolvido na sua versão 22, com a sua estrutura componentizada, baseada na construção independente dos componentes, construída com o HTML, CSS, SCSS e TS (TypeScript).

## Funcionamento *Angular Comp*

Para funcionar o projeto e ver como todo fluxo do projeto funciona, primeiramente é recomendado que você utilize o node na versão 26.15.1 e o Angular na versão 22.3, pois foi utilizada a forma de aplicação componentizada, a estrutura mais recente de estruturar e desenvolver aplicações com Angular.

Instale o NVM na sua máquina e o utilize para realizar a troca de versão do node, executando o comando:

- nvm install `versão-do-node`
- nvm use `versão-do-node`

Instale o Angular na versão recomendada usando o comando (Certifique-se de que o gerenciador de pacotes do node **npm** esteja instalado):

- `npm install -g @angular/cli`

Caso queira criar um novo componente, utilize o comando (Muito recomendado definir os componentes dentro de uma pasta):

- `npx ng g c nome-do-componente` (sem o CLI instalado)
- `ng g c nome-do-componente` (Com o CLI instalado)

Caso queira criar um novo service, utilize o comando:

- `npx ng g s nome-do-service` (Sem o CLI instalado)
- `ng g s nome-do-service` (Com o CLI instalado)

## Inicialização *Angular Comp*

Para rodar o frontend do Projeto, execute o comando no terminal:

- `cd frontend` (Entra na pasta que possui o Angular instalado)
-  `npx ng serve` (Para quem não instalou o CLI)
- `ng serve` (Para quem instalou o CLI)

Ou

- `cd frontend` (Entra na pasta que possui o Angular instalado)
- `npm start`

## Tecnologias utilizadas *Angular Comp*

- Angular
- Node
- Tailwind
- HTML
- CSS
- TypeScript
- Git
- Angular Material

## Estrutura de arquivos *Angular Comp*

```
Angular-Comp/
└── frontend/                       # Aplicação em Angular 22
    ├── public/                     # Arquivos públicos (favicon)
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   └── shared/         # Peças reutilizáveis
    │   │   │       ├── menu/       # Menu de navegação
    │   │   │       ├── menu-item/  # Cada link do menu
    │   │   │       ├── model/      # Interface Todo
    │   │   │       ├── page/       # Layout: menu + tela atual
    │   │   │       └── title/      # Título e subtítulo das telas
    │   │   ├── screens/            # Telas, uma por rota
    │   │   │   ├── counter/        # /counter: contador
    │   │   │   ├── home/           # /: página inicial
    │   │   │   └── todos/          # /todos: lista de tarefas
    │   │   ├── services/
    │   │   │   └── todos.service.ts # Dados das tarefas (localStorage)
    │   │   ├── app.config.ts       # Configuração da aplicação
    │   │   ├── app.routes.ts       # Rotas
    │   │   └── app.ts              # Componente raiz
    │   ├── index.html              # Página HTML principal
    │   ├── main.ts                 # Inicia a aplicação
    │   ├── material-theme.scss     # Tema do Angular Material
    │   └── styles.css              # Estilos globais e Tailwind
    ├── .postcssrc.json             # Ativa o Tailwind
    ├── angular.json                # Configuração do Angular CLI
    └── package.json                # Dependências e scripts
```

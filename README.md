# Blog Pessoal - Frontend

Aplicação frontend desenvolvida em **Angular** para um blog pessoal, com cadastro e login de usuários, criação de temas e postagens, integrado a uma API backend (Spring Boot).

## 🚀 Tecnologias utilizadas

- [Angular CLI](https://angular.io/) v11
- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Bootstrap](https://getbootstrap.com/) v4.5.3
- [ngx-bootstrap](https://valor-software.com/ngx-bootstrap/) v6.2.0
- [jQuery](https://jquery.com/) v3.6.0
- [Popper.js](https://popper.js.org/) v1.16.1
- [Font Awesome](https://fontawesome.com/)
- ngx-order-pipe (ordenação de listas)

## ✅ Pré-requisitos

Antes de começar, você precisa ter instalado:

- **Node.js** (recomendado: v12.11.1 ou superior)
- **NPM** (instalado junto com o Node.js)
- Uma API backend rodando em `http://localhost:8088` (necessária para login, cadastro, temas e postagens)

Verifique as instalações com:

```bash
node --version
npm --version
```

## 📦 Instalação

### 1. Instale o Angular CLI e o TypeScript globalmente

```bash
npm install -g typescript
npm install -g @angular/cli@11
```

### 2. Clone o repositório

```bash
git clone <https://github.com/EduardoTerada/frontEnd-blogPessoal/tree/version.final>
cd blogPessoal
```

### 3. Instale as dependências do projeto

```bash
npm install
```

Ou, se estiver configurando as bibliotecas manualmente:

```bash
npm i ngx-order-pipe@2.1.1
npm i ngx-bootstrap@6.2.0
npm i bootstrap@4.5.3 --save
npm i jquery@3.6.0
npm i popper.js@1.16.1 --save
```

### 4. Configure os estilos e scripts globais

No arquivo `angular.json`, garanta que as seções `styles` e `scripts` estejam configuradas assim:

```json
"styles": [
  "src/styles.css",
  "./node_modules/font-awesome/css/font-awesome.min.css",
  "./node_modules/bootstrap/dist/css/bootstrap.min.css"
],
"scripts": [
  "./node_modules/jquery/dist/jquery.js",
  "./node_modules/popper.js/dist/umd/popper.min.js",
  "./node_modules/bootstrap/dist/js/bootstrap.js"
]
```

### 5. Ajuste o `tsconfig.json`

Inclua a opção abaixo em `compilerOptions` (necessária para evitar erros de inicialização de propriedades nas classes de modelo):

```json
"strictPropertyInitialization": false
```

## ▶️ Executando o projeto

Inicie o servidor de desenvolvimento:

```bash
ng serve
```

Depois, acesse a aplicação em:

```
http://localhost:4200/
```

## 📁 Estrutura de componentes

O projeto é organizado nos seguintes componentes principais:

| Componente | Comando de criação | Responsabilidade |
|---|---|---|
| `menu` | `ng g c menu` | Barra de navegação superior |
| `rodape` | `ng g c rodape` | Rodapé com redes sociais |
| `cadastrar` | `ng g c cadastrar` | Tela de cadastro de usuário |
| `entrar` | `ng g c entrar` | Tela de login |
| `inicio` | `ng g c inicio` | Página inicial com postagens |
| `tema` | `ng g c tema` | Listagem e cadastro de temas |
| `edit/tema-edit` | `ng g c edit/tema-edit` | Edição de tema |
| `delete/tema-delete` | `ng g c delete/tema-delete` | Exclusão de tema |
| `edit/postagem-edit` | `ng g c edit/postagem-edit` | Edição de postagem |
| `delete/postagem-delete` | `ng g c delete/postagem-delete` | Exclusão de postagem |
| `edit/user-edit` | `ng g c edit/user-edit` | Edição de usuário |
| `alertas` | `ng g c alertas` | Modal de alertas (sucesso/erro) |

### Services

| Service | Comando de criação | Responsabilidade |
|---|---|---|
| `auth.service` | `ng g s service/auth` | Login e cadastro de usuário |
| `tema.service` | `ng g s service/tema` | CRUD de temas |
| `postagem.service` | `ng g s service/postagem` | CRUD de postagens |
| `alertas.service` | `ng g s service/alertas` | Exibição de alertas via modal |

### Models

Os modelos ficam na pasta `src/app/model`:

- `User.ts`
- `UserLogin.ts`
- `Tema.ts`
- `Postagem.ts`

## 🔐 Autenticação

O token de autenticação é armazenado em `src/environments/environment.prod.ts` e enviado no header `Authorization` das requisições HTTP para a API. O prefixo `Bearer` é adicionado automaticamente ao token recebido no login.

## 🔔 Alertas (modal)

O projeto utiliza o `ngx-bootstrap` para exibir alertas via modal. Para isso, é necessário registrar o módulo no `app.module.ts`:

```typescript
import { ModalModule } from 'ngx-bootstrap/modal';

@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ModalModule.forRoot()
  ],
  // ...
})
export class AppModule { }
```

## 🌐 Rotas da aplicação

| Caminho | Componente |
|---|---|
| `/entrar` | EntrarComponent |
| `/cadastrar` | CadastrarComponent |
| `/inicio` | InicioComponent |
| `/tema` | TemaComponent |
| `/tema-edit/:id` | TemaEditComponent |
| `/tema-delete/:id` | TemaDeleteComponent |

## 📄 Licença

Projeto acadêmico desenvolvido para fins de estudo (SENAI Ipiranga - Automobilística).

# Lista de Tarefas com React

## Sobre o projeto
Esse projeto foi feito com React para praticar a criação de uma lista de tarefas simples.

A ideia é permitir que o usuário adicione tarefas e também consiga remover elas da lista.

---

## Tecnologias usadas
- React
- Vite
- JavaScript
- CSS
- Bootstrap

---

## Como rodar o projeto

Primeiro precisa ter o Node.js instalado.

Depois, no terminal:

npm create vite@latest minha-todo -- --template react  
cd minha-todo  
npm install  
npm run dev  

Depois disso, abre no navegador:
http://localhost:5173

---

## O que foi utilizado

React foi usado para montar a interface da aplicação.

JSX foi utilizado para escrever o layout de forma parecida com HTML dentro do JavaScript.

Os componentes são funções que retornam o que aparece na tela.

Também foi utilizado o useState, que serve para guardar e atualizar os dados da aplicação.

Exemplo:
const [tarefas, setTarefas] = useState([]);

Para adicionar tarefas foi usado:
setTarefas([...tarefas, input]);

Para remover:
tarefas.filter((_, index) => index !== indexRemover);

---

## Funcionalidades
- Adicionar tarefas
- Remover tarefas
- Atualização da lista em tempo real

---

## Links

Repositório: (colocar link do GitHub aqui)  
Deploy: (colocar link do Vercel aqui)
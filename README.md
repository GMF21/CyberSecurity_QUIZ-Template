# Quiz Interativo - Template

Este é um **template de quiz interativo** em HTML, CSS e JavaScript, pronto para criar diversos quizzes com o mesmo estilo visual.  
Atualmente, o template está preparado para **quiz de Cybersegurança**, mas pode ser facilmente adaptado para qualquer tema alterando apenas o arquivo JSON das perguntas.

---

## 📂 Estrutura do Projeto


quiz-app/
├── index.html # Página principal do quiz
├── css/
│ └── style.css # Estilos do quiz
├── js/
│ ├── api.js # Função para carregar perguntas do JSON
│ ├── quiz.js # Lógica principal do quiz
│ └── main.js # Inicialização do quiz e eventos dos botões
├── questions/
│ └── questions.json # Arquivo com perguntas do quiz (pode criar outros)
├── assets/ # Imagens ou outros recursos
└── README.md # Este arquivo de documentação


---

## ⚡ Como Usar

1. Clone ou faça download do projeto.
2. Abra a pasta do projeto no **VS Code**.
3. Instale a extensão **Live Server** (se ainda não tiver).
4. Clique em **Go Live** no canto inferior direito.
5. O quiz abrirá no navegador e estará pronto para uso.

---

## 📝 Adicionando ou Alterando Perguntas

O quiz lê as perguntas de um arquivo JSON localizado em `questions/questions.json`.  

O formato deve ser:

```json
[
  {
    "question": "Qual é a capital de Portugal?",
    "options": ["Lisboa", "Porto", "Coimbra", "Faro", "Braga"],
    "answer": "Lisboa"
  },
  {
    "question": "Quem é conhecido como o pai da computação?",
    "options": ["Alan Turing", "Steve Jobs", "Bill Gates", "Tim Berners-Lee", "Ada Lovelace"],
    "answer": "Alan Turing"
  }
]
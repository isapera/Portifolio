# 🛒 Minhas Compras

Aplicação web desenvolvidanpara auxiliar na organização do dia a dia, permitindo gerenciar o estoque da **Despensa**, planejar a **Lista de Compras** e confirmar os itens **Comprados** com acompanhamento de validade e duração estimada.

> 🎓 **Projeto Acadêmico em Grupo:** Desenvolvido de forma colaborativa durante o curso da faculdade(SENAC), unindo organização prática, interface mobile e persistência de dados local no navegador.

---

## ✨ Funcionalidades

* **Tela Inicial:** Navegação centralizada entre *Despensa*, *Lista de Compras* e *Comprados*, com alternância entre **modo claro e modo noturno** salva automaticamente.
* **Despensa:**
  * Busca de produtos em tempo real (`search-engine.js`).
  * Filtros por status (*Todos*, *Em estoque*, *Finalizando* e *Em falta*) e ordenação por prioridade.
  * Cálculo dinâmico da duração estimada e alertas visuais para produtos próximos do vencimento ou vencidos.
  * Ações rápidas para enviar um produto direto para a *Lista de Compras* ou mover para *Comprados*.
* **Lista de Compras:**
  * Sincronização automática com a data atual e adição de novos itens.
  * Categorias expansíveis/recolhíveis (*Alimentos*, *Higiene* e *Limpeza*) com marcação de itens comprados.
* **Comprados:**
  * Registro da data da compra, unidade, quantidade, duração estimada e prazo de validade.
  * Opção de devolver o item para a lista caso tenha sido marcado por engano ou enviar direto para a despensa.
* **Persistência Local:** Dados salvos no `localStorage` do navegador.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação das telas, modais e moldura interativa.
* **CSS3:** Estilização visual, layout responsivo e tema noturno.
* **JavaScript (ES6+):** Lógica da aplicação, cálculos de datas/status, manipulação do `localStorage` e motor de busca.
* **Google Fonts:** Tipografia com a fonte *Itim*.

---

## 📁 Estrutura de Pastas

```text
/
├── css/
│   └── style.css          # Estilos da interface, componentes e modo noturno.
├── js/
│   ├── script.js          # Lógica principal, telas, despensa, lista e compras.
│   └── search-engine.js   # Lógica de busca e ordenação de produtos.
├── imagens/               # Ícones, ilustrações e imagens dos produtos.
└── index.html             # Estrutura principal da aplicação.

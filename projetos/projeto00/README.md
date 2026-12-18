# CatCare
![Em Construção](https://img.shields.io/badge/Status-Em%20Constru%C3%A7%C3%A3o-yellow?style=flat-square)
>Este projeto ainda está em desenvolvimento e pode receber ajustes de layout, validações e estrutura.

Aplicação web de acompanhamento de peso felino construída com FastAPI, SQLAlchemy e Jinja2 para registrar gatos, consultar histórico de atualizações, editar dados e remover registros.

## Estrutura do projeto

- `database.py`
- `main.py`
- `models.py`
- `templates/index.html`

## Como acessar o projeto

1. Acesse o repositório no GitHub.
2. Navegue até a pasta `projetos/projeto00`.
3. Baixe ou copie os arquivos listados na seção de estrutura mantendo a pasta `templates/index.html`.

## Como testar na sua máquina

1. Abra o terminal na pasta do projeto.
2. Crie e ative um ambiente virtual (opcional):
   - Windows:
     ```bash
     python -m venv venv
     venv\Scripts\activate
     ```
   - Linux/macOS:
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```
3. Instale as dependências:
   ```bash
   pip install fastapi uvicorn sqlalchemy jinja2 python-multipart

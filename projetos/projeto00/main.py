from fastapi import FastAPI, Depends, Form, Request, status
from fastapi.responses import RedirectResponse
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session
from datetime import datetime

import models
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="CatCare API")
templates = Jinja2Templates(directory="templates")

def calcular_faixa_etaria(idade: int) -> str:
    if idade <= 1:
        return "Bebê"
    elif 2 <= idade <= 6:
        return "Adulto"
    elif 7 <= idade <= 10:
        return "Adulto Maduro"
    else:
        return "Idoso"

def calcular_status_peso(peso: float, raca: str):
    raca_norm = raca.strip().lower() if raca else ""
    if "maine coon" in raca_norm:
        if peso < 7.0:
            return "Abaixo do peso", "badge-warning"
        elif 7.0 <= peso <= 11.0:
            return "Peso ideal", "badge-success"
        else:
            return "Sobrepeso", "badge-alert"
    else:
        if peso < 3.0:
            return "Abaixo do peso", "badge-warning"
        elif 3.0 <= peso <= 4.0:
            return "Peso ideal", "badge-success"
        else:
            return "Sobrepeso", "badge-alert"

@app.get("/")
def home(request: Request, db: Session = Depends(get_db)):
    gatos_db = db.query(models.GatoModel).all()
    lista_para_o_html = []
    
    for g in gatos_db:
        status_texto, classe_css = calcular_status_peso(g.peso_kg, g.raca)
        faixa_etaria = calcular_faixa_etaria(g.idade_anos)
        
        historico_formatado = []
        for h in sorted(g.historico, key=lambda x: x.data_registo, reverse=True):
            h_status, h_classe = calcular_status_peso(h.peso_kg, g.raca)
            h_faixa = calcular_faixa_etaria(h.idade_anos)
            historico_formatado.append({
                "peso": h.peso_kg,
                "idade": h.idade_anos,
                "faixa": h_faixa,
                "status": h_status,
                "classe": h_classe,
                "data": h.data_registo.strftime("%d/%m/%Y às %H:%M")
            })

        lista_para_o_html.append({
            "id": g.id,
            "nome": g.nome,
            "idade": g.idade_anos,
            "peso": g.peso_kg,
            "raca": g.raca,
            "faixa_etaria": faixa_etaria,
            "data": g.data_registo.strftime("%d/%m/%Y às %H:%M") if g.data_registo else "-",
            "status": status_texto,
            "classe": classe_css,
            "historico": historico_formatado
        })
        
    return templates.TemplateResponse(request, "index.html", {
        "gatos": lista_para_o_html
    })

@app.post("/adicionar")
def adicionar(
    nome: str = Form(...),
    peso: float = Form(...),
    idade: int = Form(0),
    raca: str = Form("SRD"),
    db: Session = Depends(get_db)
):
    agora = datetime.now()
    novo_gato = models.GatoModel(
        nome=nome,
        peso_kg=peso,
        idade_anos=idade,
        raca=raca,
        data_registo=agora
    )
    db.add(novo_gato)
    db.commit()
    db.refresh(novo_gato)

    novo_historico = models.HistoricoModel(
        gato_id=novo_gato.id,
        peso_kg=peso,
        idade_anos=idade,
        data_registo=agora
    )
    db.add(novo_historico)
    db.commit()

    return RedirectResponse(url="/", status_code=status.HTTP_303_SEE_OTHER)

@app.post("/editar/{gato_id}")
def editar(
    gato_id: int,
    nome: str = Form(...),
    peso: float = Form(...),
    idade: int = Form(0),
    raca: str = Form(...),
    db: Session = Depends(get_db)
):
    gato = db.query(models.GatoModel).filter(models.GatoModel.id == gato_id).first()
    if gato:
        gato.nome = nome
        gato.peso_kg = peso
        gato.idade_anos = idade
        gato.raca = raca
        gato.data_registo = datetime.now()
        db.commit()

        novo_historico = models.HistoricoModel(
            gato_id=gato.id,
            peso_kg=peso,
            idade_anos=idade,
            data_registo=datetime.now()
        )
        db.add(novo_historico)
        db.commit()

    return RedirectResponse(url="/", status_code=status.HTTP_303_SEE_OTHER)

@app.post("/deletar/{gato_id}")
def deletar(gato_id: int, db: Session = Depends(get_db)):
    gato = db.query(models.GatoModel).filter(models.GatoModel.id == gato_id).first()
    if gato:
        db.delete(gato)
        db.commit()
    return RedirectResponse(url="/", status_code=status.HTTP_303_SEE_OTHER)
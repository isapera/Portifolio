from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class GatoModel(Base):
    __tablename__ = "gatos"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, nullable=False)
    idade_anos = Column(Integer, default=0)
    peso_kg = Column(Float, nullable=False)
    raca = Column(String, default="SRD")
    data_registo = Column(DateTime, default=datetime.now)
    
    historico = relationship("HistoricoModel", back_populates="gato", cascade="all, delete-orphan")

class HistoricoModel(Base):
    __tablename__ = "historico_gatos"

    id = Column(Integer, primary_key=True, index=True)
    gato_id = Column(Integer, ForeignKey("gatos.id"))
    peso_kg = Column(Float, nullable=False)
    idade_anos = Column(Integer, nullable=False)
    data_registo = Column(DateTime, default=datetime.now)

    gato = relationship("GatoModel", back_populates="historico")
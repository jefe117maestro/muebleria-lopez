from datetime import datetime
from sqlalchemy import Column, Float, Integer, String, DateTime, Boolean, create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Base para los modelos
Base = declarative_base()


class Prediccion(Base):
    """Almacena las predicciones realizadas"""
    __tablename__ = "predicciones"

    id = Column(Integer, primary_key=True)
    fecha_prediccion = Column(DateTime, default=datetime.utcnow, nullable=False)
    valor_predicho = Column(Float, nullable=False)
    valor_actual = Column(Float, nullable=True)
    error = Column(Float, nullable=True)
    es_correcto = Column(Boolean, default=None)
    datos_entrada = Column(String, nullable=True)  # JSON serializado
    modelo_version = Column(String, default="1.0")

    def __repr__(self):
        return f"<Prediccion(id={self.id}, valor={self.valor_predicho}, fecha={self.fecha_prediccion})>"


class ModeloEntrenamiento(Base):
    """Historial de entrenamientos del modelo"""
    __tablename__ = "entrenamientos"

    id = Column(Integer, primary_key=True)
    fecha_entrenamiento = Column(DateTime, default=datetime.utcnow, nullable=False)
    version = Column(String, nullable=False)
    accuracy = Column(Float, nullable=False)
    mse = Column(Float, nullable=False)
    rmse = Column(Float, nullable=False)
    r2_score = Column(Float, nullable=False)
    cantidad_muestras = Column(Integer, nullable=False)
    archivo_modelo = Column(String, nullable=True)

    def __repr__(self):
        return f"<ModeloEntrenamiento(version={self.version}, accuracy={self.accuracy}, fecha={self.fecha_entrenamiento})>"


class ConfiguracionSistema(Base):
    """Configuración del sistema"""
    __tablename__ = "configuracion"

    id = Column(Integer, primary_key=True)
    clave = Column(String, unique=True, nullable=False)
    valor = Column(String, nullable=False)
    fecha_actualizacion = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<ConfiguracionSistema(clave={self.clave}, valor={self.valor})>"


# Configuración de la BD
DATABASE_URL = "sqlite:///./muebleria_lopez.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    """Dependencia para obtener sesión de BD"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db():
    """Inicializa la base de datos"""
    Base.metadata.create_all(bind=engine)
    print("Base de datos inicializada correctamente")

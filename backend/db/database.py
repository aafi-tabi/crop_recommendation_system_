import os

from sqlalchemy import create_engine
from sqlalchemy.engine import URL
from sqlalchemy.orm import sessionmaker, declarative_base

database_url = os.getenv("DATABASE_URL")

if database_url:
    # Online (Vercel): Neon PostgreSQL
    database_url = database_url.replace("postgresql://", "postgresql+psycopg2://", 1)
    engine = create_engine(database_url, pool_pre_ping=True)
else:
    # Your laptop: SQL Server
    connection_url = URL.create(
        "mssql+pyodbc",
        host="localhost",
        database="db_CropRecommendation",
        query={
            "driver": "ODBC Driver 18 for SQL Server",
            "Trusted_Connection": "yes",
            "TrustServerCertificate": "yes",
        },
    )
    engine = create_engine(connection_url)

session_local = sessionmaker(bind=engine, autoflush=False)

Base = declarative_base()  # create a base class


def get_db():
    db = session_local()
    try:
        yield db
    finally:
        db.close()

from sqlalchemy import text

from app.db.database import engine


def test_connection():
    with engine.connect() as connection:
        result = connection.execute(text("SELECT 1"))
        print("Database connected successfully!")
        print(result.scalar())


test_connection()
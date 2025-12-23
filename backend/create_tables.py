"""
Utility: create DB tables and show existing tables.
Run from backend folder: python create_tables.py
"""
import os
from sqlalchemy import inspect
from app.database import engine, init_db


def main():
    print('Using DATABASE_URL:', os.getenv('DATABASE_URL'))
    print('Creating tables (if not present)...')
    init_db()
    inspector = inspect(engine)
    tables = inspector.get_table_names()
    if not tables:
        print('No tables found in the connected database.')
    else:
        print('Tables present:')
        for t in tables:
            print(' -', t)


if __name__ == '__main__':
    main()

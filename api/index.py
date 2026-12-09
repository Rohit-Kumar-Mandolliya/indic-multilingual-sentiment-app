import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))

import database.db_setup as db_setup

db_setup.DB_PATH = "/tmp/history.db"

from app import app

app.secret_key = os.environ.get("SECRET_KEY", app.secret_key)

db_setup.init_db()
from flask import Flask
from flask_cors import CORS
from app.config import Config
from app.models.product_model import db, Product
from app.models.category_product_models import Category, ProductItem
from app.routes.product_routes import product_bp
from app.routes.product_db_routes import product_db_bp
from app.routes.advanced_routes import advanced_bp
from app.routes.mongo_log_routes import mongo_bp # [BARU Pertemuan 9]
from app.routes.validation_routes import val_bp # [BARU Pertemuan 10]
from app.utils.error_handlers import register_error_handlers # [BARU Pertemuan 10]

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    CORS(app) # Mengizinkan request HTTP lintas-port dari Frontend Live Server

    # Inisialisasi SQLAlchemy (MySQL)
    db.init_app(app)

    # Registrasi seluruh Blueprint (Pertemuan 4, 6, 7, 9 dan 10)
    app.register_blueprint(product_bp)
    app.register_blueprint(product_db_bp)
    app.register_blueprint(advanced_bp)
    app.register_blueprint(mongo_bp) # Mengaktifkan prefix /api/v1/logs
    app.register_blueprint(val_bp)


    # Aktifkan Global Error Handlers (400, 404, 405, 500) secara terpusat
    register_error_handlers(app)
    
    with app.app_context():
        db.create_all() # Membuat tabel MySQL; MongoDB otomatis membuat koleksi saat insert
    return app
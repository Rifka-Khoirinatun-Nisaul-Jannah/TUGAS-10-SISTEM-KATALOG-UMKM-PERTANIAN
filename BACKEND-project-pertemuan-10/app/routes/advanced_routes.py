from flask import Blueprint, request, jsonify
from sqlalchemy.exc import SQLAlchemyError
from app.models.category_product_models import db, Category, ProductItem

advanced_bp = Blueprint('advanced_api', __name__, url_prefix='/api/v1/advanced/products')

# 1. READ: Paginasi dan Pencarian Dinamis (Filtering)
@advanced_bp.route('', methods=['GET'])
def get_paginated_products():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 5, type=int)
    search = request.args.get('search', '', type=str)

    query = ProductItem.query
    if search:
        query = query.filter(ProductItem.name.ilike(f"%{search}%"))

    pagination = query.paginate(page=page, per_page=per_page, error_out=False)

    return jsonify({
        "status": "success",
        "data": [item.to_dict() for item in pagination.items],
        "pagination": {
            "current_page": pagination.page,
            "per_page": pagination.per_page,
            "total_pages": pagination.pages,
            "total_items": pagination.total
        }
    }), 200

# 2. CREATE: Transaksi Atomik Multi-Tabel (Kategori + Produk)
@advanced_bp.route('/transaction-demo', methods=['POST'])
def create_product_with_category_transaction():
    data = request.get_json() if request.is_json else None
    if not data or not data.get("category_name") or not data.get("product_name") or data.get("price") is None:
        return jsonify({"status": "fail", "message": "category_name, product_name, dan price wajib diisi"}), 400

    try:
        cat = Category.query.filter_by(name=data["category_name"]).first()
        if not cat:
            cat = Category(name=data["category_name"])
            db.session.add(cat)
            db.session.flush() # Memperoleh cat.id sebelum commit akhir

        prod = ProductItem(
            name=data["product_name"],
            price=float(data["price"]),
            category_id=cat.id
        )
        db.session.add(prod)
        db.session.commit()
        return jsonify({
            "status": "success",
            "message": "Transaksi berhasil disimpan",
            "data": prod.to_dict()
        }), 201
    except (SQLAlchemyError, ValueError, TypeError) as e:
        db.session.rollback()
        return jsonify({"status": "error", "message": f"Transaksi dibatalkan: {str(e)}"}), 500


# 3. UPDATE: Perbarui Produk Berdasarkan ID
@advanced_bp.route('/<int:product_id>', methods=['PUT'])
def update_product_item(product_id):
    prod = ProductItem.query.get(product_id)

    if not prod:
        return jsonify({
            "status": "fail",
            "message": "Produk tidak ditemukan"
        }), 404

    data = request.get_json()

    if not data:
        return jsonify({
            "status": "fail",
            "message": "Data produk wajib diisi"
        }), 400

    try:
        prod.name = data.get("name", prod.name)
        prod.price = float(data.get("price", prod.price))

        category_name = data.get("category_name")

        if category_name:
            cat = Category.query.filter_by(name=category_name).first()

            if not cat:
                cat = Category(name=category_name)
                db.session.add(cat)
                db.session.flush()

            prod.category_id = cat.id

        db.session.commit()

        return jsonify({
            "status": "success",
            "message": "Produk berhasil diperbarui",
            "data": prod.to_dict()
        }), 200

    except (SQLAlchemyError, ValueError, TypeError) as e:
        db.session.rollback()
        return jsonify({
            "status": "error",
            "message": f"Gagal memperbarui produk: {str(e)}"
        }), 500

# 4. DELETE: Hapus Produk Berdasarkan ID
@advanced_bp.route('/<int:product_id>', methods=['DELETE'])
def delete_product_item(product_id):
    prod = ProductItem.query.get(product_id)

    if not prod:
        return jsonify({
            "status": "fail",
            "message": "Produk tidak ditemukan"
        }), 404

    try:
        db.session.delete(prod)
        db.session.commit()

        return jsonify({
            "status": "success",
            "message": "Produk berhasil dihapus"
        }), 200

    except SQLAlchemyError as e:
        db.session.rollback()
        return jsonify({
            "status": "error",
            "message": f"Gagal menghapus produk: {str(e)}"
        }), 500

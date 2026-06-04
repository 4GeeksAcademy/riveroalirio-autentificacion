from flask import request, jsonify, Blueprint
from api.models import db, User
from flask_cors import CORS
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity

api = Blueprint('api', __name__)
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():
    return jsonify({
        "message": "Hello! I'm a message that came from the backend"
    }), 200


@api.route('/signup', methods=['POST'])
def signup():
    body = request.get_json(silent=True)

    if body is None:
        return jsonify({"msg": "El cuerpo de la solicitud está vacío"}), 400
    if "email" not in body:
        return jsonify({"msg": "El email es requerido"}), 400
    if "password" not in body:
        return jsonify({"msg": "La contraseña es requerida"}), 400
    if "fullname" not in body:
        return jsonify({"msg": "El nombre completo es requerido"}), 400

    user = User.query.filter_by(email=body["email"]).first()
    if user is not None:
        return jsonify({"msg": "El email ya está registrado"}), 400

    new_user = User()
    new_user.email = body["email"]
    new_user.password = body["password"]
    new_user.full_name = body["fullname"]   # ← body recibe "fullname", modelo usa full_name
    new_user.avatar_url = body.get("avatar_url", "https://i.pravatar.cc/150")
    new_user.is_active = True

    db.session.add(new_user)
    db.session.commit()

    return jsonify({
        "msg": "Usuario creado exitosamente",
        "user": new_user.serialize()
    }), 201


@api.route('/login', methods=['POST'])
def login():
    body = request.get_json(silent=True)

    if body is None:
        return jsonify({"msg": "El cuerpo de la solicitud está vacío"}), 400
    if "email" not in body:
        return jsonify({"msg": "El email es requerido"}), 400
    if "password" not in body:
        return jsonify({"msg": "La contraseña es requerida"}), 400

    user = User.query.filter_by(email=body["email"]).first()
    if user is None:
        return jsonify({"msg": "El email no existe"}), 401
    if user.password != body["password"]:
        return jsonify({"msg": "Contraseña incorrecta"}), 401

    access_token = create_access_token(identity=str(user.id))

    return jsonify({
        "token": access_token,
        "user": user.serialize()
    }), 200


@api.route('/private', methods=['GET'])
@jwt_required()
def private():
    current_user_id = get_jwt_identity()
    user = User.query.get(int(current_user_id))

    if user is None:
        return jsonify({"msg": "Usuario no encontrado"}), 404

    return jsonify({
        "msg": "Acceso permitido",
        "user": user.serialize()
    }), 200
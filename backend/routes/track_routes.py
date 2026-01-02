import os
from flask_jwt_extended import jwt_required, get_jwt
from flask import request
from werkzeug.utils import secure_filename
from flask import send_file
from flask import Blueprint, request, jsonify
from extensions import db
from models import Track

track_bp = Blueprint("tracks", __name__, url_prefix="/tracks")

@track_bp.route("/", methods=["POST"])
@jwt_required()
def add_track():
    current_user=get_jwt_identity()
    if current_user["role"] != "admin":
        return jsonify({"message": "Admin access required"}), 403

    
    data = request.get_json()
    track = Track()
    title = data.get["title"]
    artist = data.get["artist"]
    audio_url = data.get["audio_url"]

    
    # 🔴 validation
    if not title or not artist or not audio_url:
        return {"message": "All fields are required"}, 400

    # 🔴 duplicate check
    existing_track = Track.query.filter_by(
        title=title,
        artist=artist,
        audio_url=audio_url
    ).first()

    if existing_track:
        return {"message": "Song already exists"}, 409

    # ✅ add new song
    new_track = Track(
        title=title,
        artist=artist,
        audio_url=audio_url
    )
    
    db.session.add(new_track)
    db.session.commit()

    return jsonify({"message": "Track added successfully"}), 201


@track_bp.route("/", methods=["GET"])
def get_tracks():
    tracks = Track.query.all()

    result = []
    for t in tracks:
        result.append({
            "id": t.id,
            "title": t.title,
            "artist": t.artist,
            "audio_url": t.audio_url
        })

    return jsonify(result), 200

@track_bp.route("/stream/<int:track_id>", methods=["GET"])
def stream_track(track_id):
    track = Track.query.get(track_id)

    if not track:
        return {"error": "Track not found"}, 404

    file_path = os.path.join("uploads", track.audio_url)

    if not os.path.exists(file_path):
        return {"error": "Audio file not found"}, 404

    return send_file(file_path, mimetype="audio/mpeg", as_attachment=False)

UPLOAD_FOLDER = "uploads"
ALLOWED_EXTENSIONS = {"mp3"}

def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


@track_bp.route("/upload", methods=["POST"])
def upload_song():
    title = request.form.get("title")
    artist = request.form.get("artist")
    file = request.files.get("file")

    if not title or not artist or not file:
        return {"message": "All fields are required"}, 400

    if not allowed_file(file.filename):
        return {"message": "Only mp3 files allowed"}, 400

    filename = secure_filename(file.filename)
    file_path = os.path.join(UPLOAD_FOLDER, filename)
    file.save(file_path)

    # 🔴 prevent duplicate
    existing = Track.query.filter_by(
        title=title,
        artist=artist,
        audio_url=filename
    ).first()

    if existing:
        return {"message": "Song already exists"}, 409

    new_track = Track(
        title=title,
        artist=artist,
        audio_url=filename
    )

    db.session.add(new_track)
    db.session.commit()

    return {"message": "Song uploaded successfully"}, 201

@track_bp.route("/<int:id>", methods=["DELETE"])
@jwt_required()
def delete_track(id):
    claims = get_jwt()

    if claims.get("role") != "admin":
        return {"message": "Admin access required"}, 403

    track = Track.query.get(id)
    if not track:
        return {"message": "Track not found"}, 404

    db.session.delete(track)
    db.session.commit()

    return {"message": "Track deleted"}, 200




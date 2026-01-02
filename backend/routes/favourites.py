from flask import Blueprint
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models import Track

favourite_bp = Blueprint("favourites", __name__, url_prefix="/favourites")

# ---------------- ADD TO FAVOURITES ----------------
@favourite_bp.route("/<int:track_id>", methods=["POST"])
@jwt_required()
def add_favourite(track_id):
    user = get_jwt_identity()

    db.session.execute(
        "INSERT INTO favourites (user_id, track_id) VALUES (:u, :t)",
        {"u": user["id"], "t": track_id}
    )
    db.session.commit()

    return {"message": "Added to favourites"}, 201


# ---------------- GET FAVOURITES ----------------
@favourite_bp.route("/", methods=["GET"])
@jwt_required()
def get_favourites():
    user = get_jwt_identity()

    result = db.session.execute(
        """
        SELECT tracks.id, tracks.title, tracks.artist, tracks.audio_url
        FROM favourites
        JOIN tracks ON favourites.track_id = tracks.id
        WHERE favourites.user_id = :uid
        """,
        {"uid": user["id"]}
    )

    songs = []
    for row in result:
        songs.append({
            "id": row.id,
            "title": row.title,
            "artist": row.artist,
            "audio_url": row.audio_url
        })

    return songs, 200

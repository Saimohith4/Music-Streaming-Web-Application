from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from extensions import db


app = Flask(__name__)
CORS(app)

app.config["SECRET_KEY"] = "super-secret-key"
app.config["JWT_SECRET_KEY"] = "jwt-secret-key"
app.config["SQLALCHEMY_DATABASE_URI"] = "postgresql://postgres:Saimohith1234@localhost:5432/music_streaming"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

# initialize db with app
db.init_app(app)

jwt = JWTManager(app)

# import routes AFTER app & db are ready
from routes.auth_routes import auth_bp
app.register_blueprint(auth_bp)

from routes.track_routes import track_bp
app.register_blueprint(track_bp)

from routes.favourites import favourite_bp
app.register_blueprint(favourite_bp)





@app.route("/")
def home():
    return {"message": "Music Streaming API running"}

if __name__ == "__main__":
    app.run(debug=True)

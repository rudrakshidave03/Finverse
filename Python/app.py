from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient

app = Flask(__name__)
CORS(app)

# Connect to MongoDB (local or Atlas)
client = MongoClient("mongodb://localhost:27017/")
db = client["finverse"]
questions = db["questions"]

# ================================
# GET all questions
# ================================
@app.route("/api/questions", methods=["GET"])
def get_questions():
    data = list(questions.find({}, {"_id": 0}))
    return jsonify(data)

# ================================
# ADD new question
# ================================
@app.route("/api/questions", methods=["POST"])
def add_question():
    q = request.json
    questions.insert_one(q)
    return jsonify({"message": "Question added!"}), 201

# ================================
# UPDATE existing question
# ================================
@app.route("/api/questions", methods=["PUT"])
def update_question():
    q = request.json
    questions.update_one({"id": q["id"]}, {"$set": q})
    return jsonify({"message": "Question updated!"})

# ================================
# DELETE question
# ================================
@app.route("/api/questions/<id>", methods=["DELETE"])
def delete_question(id):
    questions.delete_one({"id": id})
    return jsonify({"message": "Question deleted!"})

if __name__ == "__main__":
    app.run(debug=True, port=5000)

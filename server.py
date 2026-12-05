from flask import Flask, render_template, request, jsonify
from EmotionalDetection.emotion_detection import emotion_detector

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/emotionDetector", methods=["GET"])
def emotion_detector_route():

    text = request.args.get("textToAnalyze", "")

    if not text.strip():
        return jsonify({"error": "Please enter some text"}), 400

    try:
        result = emotion_detector(text)
        return jsonify(result)

    except Exception as e:
        app.logger.exception("Emotion detection failed")
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
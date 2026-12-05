from transformers import pipeline

print("Loading emotion detection model...")

emotion_classifier = pipeline(
    "text-classification",
    model="j-hartmann/emotion-english-distilroberta-base",
    top_k=None
)

print("Emotion model ready!")


def emotion_detector(text):

    results = emotion_classifier(text)

    emotions = {}

    for item in results[0]:
        emotions[item["label"]] = round(
            item["score"], 4
        )

    dominant_emotion = max(
        emotions,
        key=emotions.get
    )

    emotions["dominant_emotion"] = dominant_emotion

    return emotions
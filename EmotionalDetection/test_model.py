from transformers import pipeline

print("Loading emotion detection model...")

emotion_classifier = pipeline(
    "text-classification",
    model="j-hartmann/emotion-english-distilroberta-base",
    top_k=None
)

print("Model loaded successfully!")

text = "I am extremely happy today because I got my dream job!"

results = emotion_classifier(text)

print("\nEmotion predictions:")

for emotion in results[0]:
    print(
        emotion["label"],
        ":",
        round(emotion["score"] * 100, 2),
        "%"
    )
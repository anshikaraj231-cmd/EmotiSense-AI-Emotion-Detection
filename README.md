# Repository for final project
# 🧠 EmotiSense – AI-Powered Emotion Detection

EmotiSense is an AI-powered web application that analyzes text and identifies the emotions expressed in it.

Users can enter a sentence and receive the dominant emotion along with confidence scores for seven emotion categories.

## ✨ Features

## 📸 Application Preview

![EmotiSense Demo](static/image/emotisense-demo.png)

- AI-powered emotion detection
- Detects seven emotions:
  - Joy
  - Sadness
  - Anger
  - Fear
  - Surprise
  - Disgust
  - Neutral
- Displays confidence scores for each emotion
- Interactive and responsive user interface
- Clear input and loading indicator

## 🛠️ Technologies Used

- Python
- Flask
- HTML
- CSS
- JavaScript
- Bootstrap
- PyTorch
- Hugging Face Transformers

## 🤖 AI Model

This project uses the `j-hartmann/emotion-english-distilroberta-base` model for text emotion classification.

## 📁 Project Structure

```text
oaqjp-final-project-emb-ai/
├── EmotionalDetection/
│   ├── emotion_detection.py
│   └── test_model.py
├── static/
│   ├── mywebscript.js
│   └── style.css
├── templates/
│   └── index.html
├── server.py
├── requirements.txt
├── README.md
└── LICENSE
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Enter the project folder

```bash
cd oaqjp-final-project-emb-ai
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the virtual environment

Mac/Linux:

```bash
source .venv/bin/activate
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the application

```bash
python server.py
```

### 7. Open in your browser

Visit:

http://127.0.0.1:5000

The first run downloads the AI model, so it may take some time.

## 🎯 Project Goal

The goal of EmotiSense is to demonstrate how artificial intelligence and web development can be combined to build an interactive emotion detection application.

## 👩‍💻 Developer

Developed as a B.Tech Computer Science and Engineering portfolio project.

## 🙏 Acknowledgements

This project builds upon the IBM Skills Network starter repository and uses the Hugging Face emotion classification model. Please refer to the original repository and model card for their respective licensing and attribution terms.
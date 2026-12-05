
async function RunSentimentAnalysis() {

    const text = document.getElementById("textToAnalyze").value.trim();
    const resultDiv = document.getElementById("system_response");
    const loading = document.getElementById("loading");
    const analyzeBtn = document.getElementById("analyzeBtn");

    if (!text) {
        resultDiv.innerHTML =
            '<p class="error-message">Please enter some text!</p>';
        return;
    }

    // Show loading animation
    loading.style.display = "block";
    analyzeBtn.disabled = true;
    resultDiv.innerHTML = "";

    try {

        const response = await fetch(
            "/emotionDetector?textToAnalyze=" + encodeURIComponent(text)
        );

        const result = await response.json();

        if (!response.ok || result.error) {
            throw new Error(result.error || "Something went wrong");
        }

        const emotions = [
            { name: "anger", emoji: "😡" },
            { name: "disgust", emoji: "🤢" },
            { name: "fear", emoji: "😨" },
            { name: "joy", emoji: "😊" },
            { name: "neutral", emoji: "😐" },
            { name: "sadness", emoji: "😢" },
            { name: "surprise", emoji: "😮" }
        ];

        const dominant = result.dominant_emotion;

        let html = `
            <div class="dominant-card">
                <h3>Dominant Emotion</h3>
                <h1>
                    ${emotions.find(e => e.name === dominant)?.emoji || "✨"}
                    ${dominant.toUpperCase()}
                </h1>
                <p>Your text expresses this emotion most strongly.</p>
            </div>

            <h3 class="mt-4 mb-3">Emotion Breakdown</h3>
            <div class="emotion-grid">
        `;

        emotions.forEach(emotion => {

            const score = result[emotion.name] || 0;
            const percentage = (score * 100).toFixed(2);

            html += `
                <div class="emotion-card">
                    <h4>${emotion.emoji} ${emotion.name}</h4>
                    <h3>${percentage}%</h3>

                    <div class="progress">
                        <div class="progress-bar"
                            style="width: ${percentage}%">
                        </div>
                    </div>
                </div>
            `;
        });

        html += "</div>";

        resultDiv.innerHTML = html;

    } catch (error) {

        resultDiv.innerHTML = `
            <p class="error-message">
                ${error.message}
            </p>
        `;

    } finally {

        // Hide loading animation
        loading.style.display = "none";
        analyzeBtn.disabled = false;
    }
}


// Clear input and results
function clearAnalysis() {

    document.getElementById("textToAnalyze").value = "";

    document.getElementById("system_response").innerHTML = "";

    document.getElementById("loading").style.display = "none";

    document.getElementById("analyzeBtn").disabled = false;
}

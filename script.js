let moodData = JSON.parse(localStorage.getItem("moods")) || [];

document.getElementById("saveBtn").addEventListener("click", () => {
    const mood = document.getElementById("moodSelect").value;
    const note = document.getElementById("note").value;

    const entry = {
        mood,
        note,
        date: new Date().toLocaleDateString()
    };

    moodData.push(entry);
    localStorage.setItem("moods", JSON.stringify(moodData));

    renderHistory();
    renderChart();
});

function renderHistory() {
    const list = document.getElementById("historyList");
    list.innerHTML = "";

    moodData.forEach(entry => {
        const li = document.createElement("li");
        li.textContent = `${entry.date}: ${entry.mood} — ${entry.note}`;
        list.appendChild(li);
    });
}

function renderChart() {
    const ctx = document.getElementById("moodChart");
    new Chart(ctx, {
        type: "line",
        data: {
            labels: moodData.map(e => e.date),
            datasets: [{
                label: "Mood Over Time",
                data: moodData.map(e => e.mood.length),
            }]
        }
    });
}

renderHistory();
renderChart();

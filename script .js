const habitInput = document.getElementById("habitInput");
const addHabitBtn = document.getElementById("addHabitBtn");
const habitList = document.getElementById("habitList");
const aiSuggestion = document.getElementById("aiSuggestion");
const toggleDarkModeBtn = document.getElementById("toggleDarkMode");

let habits = JSON.parse(localStorage.getItem("habits")) || [];

addHabitBtn.addEventListener("click", () => {
    const habit = habitInput.value.trim();
    if(habit) {
        habits.push({ name: habit, completed: false, streak: 0 });
        habitInput.value = "";
        saveAndRender();
    }
});

toggleDarkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.querySelector('.container').classList.toggle("dark");
});

function renderHabits() {
    habitList.innerHTML = "";
    habits.forEach((habit, index) => {
        const li = document.createElement("li");
        li.textContent = `${habit.name} ${habit.completed ? "✅" : ""} (Streak: ${habit.streak})`;
        if(habit.completed) li.classList.add("done");

        const doneBtn = document.createElement("button");
        doneBtn.textContent = habit.completed ? "Undo" : "Done";
        doneBtn.addEventListener("click", () => {
            habit.completed = !habit.completed;
            habit.streak = habit.completed ? habit.streak + 1 : Math.max(habit.streak - 1, 0);
            saveAndRender();
        });

        li.appendChild(doneBtn);
        habitList.appendChild(li);
    });
}

function saveAndRender() {
    localStorage.setItem("habits", JSON.stringify(habits));
    renderHabits();
    updateDashboard();
    updateAISuggestion();
}

function updateAISuggestion() {
    if(habits.length === 0){
        aiSuggestion.textContent = "Add a habit to get tips here!";
        return;
    }
    const pending = habits.filter(h => !h.completed);
    const habitForTip = pending.length > 0 ? pending[0].name : habits[0].name;
    aiSuggestion.textContent = `Try completing "${habitForTip}" in the morning for best results! 💪`;
}

const ctx = document.getElementById('progressChart').getContext('2d');
const progressChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: habits.map(h => h.name),
        datasets: [{ label: 'Streaks', data: habits.map(h => h.streak), backgroundColor: '#4CAF50' }]
    },
    options: { responsive: true, scales: { y: { beginAtZero: true } } }
});

function updateDashboard() {
    progressChart.data.labels = habits.map(h => h.name);
    progressChart.data.datasets[0].data = habits.map(h => h.streak);
    progressChart.update();
}

saveAndRender();
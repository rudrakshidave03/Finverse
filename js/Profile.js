// Example mission results data
const missionResults = [
  { mission: "Mission 1: Investment Basics", status: "Completed (4/4 levels)" },
  { mission: "Mission 2: Taxation", status: "In Progress (2/4 levels)" },
  { mission: "Mission 3: Savings", status: "Locked" },
  { mission: "Mission 4: Personal Finance", status: "Locked" },
  { mission: "Mission 5: Advanced Investing", status: "Locked" }
];

let missionsCompleted = 1;
let levelsCleared = 6;
let xp = 300;

// Populate mission results
const resultsList = document.getElementById("mission-results");
missionResults.forEach(result => {
  const li = document.createElement("li");
  li.textContent = `${result.mission} - ${result.status}`;
  resultsList.appendChild(li);
});

// Update stats
document.getElementById("missions-completed").innerText = `Missions Completed: ${missionsCompleted}/5`;
document.getElementById("levels-cleared").innerText = `Levels Cleared: ${levelsCleared}/20`;
document.getElementById("xp").innerText = `XP: ${xp}`;

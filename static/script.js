const phases = ["red", "green", "yellow"];
const labels = {
  red: { status: "STOP", text: "Vehicles must stop" },
  green: { status: "GO", text: "Vehicles may proceed" },
  yellow: { status: "CAUTION", text: "Prepare to stop" }
};

let durations = { red: 10, yellow: 3, green: 8 };
let phaseIndex = 0;
let remaining = durations.red;
let running = true;
let timer = null;

const $ = (id) => document.getElementById(id);

function render() {
  const phase = phases[phaseIndex];
  $("scene").dataset.phase = phase;
  $("scene").classList.toggle("paused", !running);
  $("scene").style.setProperty("--pedestrian-duration", `${Math.max(0.25, durations.red * 0.75)}s`);
  $("scene").style.setProperty("--car-duration", `${Math.max(0.25, durations.green * 0.75)}s`);
  ["red", "yellow", "green"].forEach(color => {
    $(`${color}Lamp`).classList.toggle("active", color === phase);
  });

  $("countdown").innerHTML = `${remaining}<span>s</span>`;
  $("phaseText").textContent = labels[phase].text;
  $("statusChip").textContent = labels[phase].status;
  $("statusChip").className = "status-chip" + (phase === "green" ? " go" : phase === "yellow" ? " caution" : "");
  $("progressBar").style.width = `${(remaining / durations[phase]) * 100}%`;
  $("progressBar").style.background = `var(--${phase})`;
  $("startPauseBtn").innerHTML = running ? "Ⅱ &nbsp; Pause" : "▶ &nbsp; Resume";
}

function tick() {
  if (!running) return;
  if (remaining > 1) {
    remaining -= 1;
  } else {
    phaseIndex = (phaseIndex + 1) % phases.length;
    remaining = durations[phases[phaseIndex]];
  }
  render();
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(tick, 1000);
}

function reset() {
  phaseIndex = 0;
  remaining = durations.red;
  running = true;
  render();
  startTimer();
}

$("startPauseBtn").addEventListener("click", () => {
  running = !running;
  render();
});

$("resetBtn").addEventListener("click", reset);

async function loadConfig() {
  try {
    const response = await fetch("/api/config");
    if (!response.ok) throw new Error("Could not load settings");
    durations = await response.json();
    updateSettingInputs();
    reset();
  } catch (error) {
    $("message").textContent = "Using default timer settings.";
    render();
    startTimer();
  }
}

function updateSettingInputs() {
  ["red", "yellow", "green"].forEach(color => {
    $(`${color}Duration`).value = durations[color];
    $(`${color}Label`).textContent = `${durations[color]}s`;
  });
}

$("saveBtn").addEventListener("click", async () => {
  const newDurations = {};
  for (const color of ["red", "yellow", "green"]) {
    const value = Number($(`${color}Duration`).value);
    if (!Number.isInteger(value) || value < 1 || value > 120) {
      $("message").textContent = "Enter a whole number from 1 to 120 for each light.";
      return;
    }
    newDurations[color] = value;
  }

  try {
    const response = await fetch("/api/config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newDurations)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not save settings.");
    durations = result;
    updateSettingInputs();
    $("message").textContent = "Settings applied successfully!";
    reset();
  } catch (error) {
    $("message").textContent = error.message;
  }
});

loadConfig();

# SignalFlow Traffic Light Simulator

A responsive traffic light simulator built with HTML, CSS, JavaScript, and Python (Flask).

## Features
- Automatic Red → Green → Yellow → Red signal cycle
- Live one-second countdown
- Pause, resume, and reset controls
- Customizable duration for each light (1–120 seconds)
- Python Flask API for loading and saving timer settings
- Responsive layout for desktop and mobile

## Run locally

1. Install Python 3.9 or newer.
2. Open a terminal in this project folder.
3. (Recommended) Create and activate a virtual environment:
   - Windows: `py -m venv .venv`
   - Windows PowerShell: `.venv\\Scripts\\Activate.ps1`
4. Install dependencies:
   `pip install -r requirements.txt`
5. Start the website:
   `python app.py`
6. Open `http://127.0.0.1:5000` in your browser.

The default durations are Red = 10 seconds, Green = 8 seconds, and Yellow = 3 seconds.
# Traffic-Light

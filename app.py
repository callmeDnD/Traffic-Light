from flask import Flask, jsonify, render_template, request

app = Flask(__name__)

# Default traffic-light timings (seconds)
DEFAULT_CONFIG = {
    "red": 10,
    "yellow": 3,
    "green": 8
}

@app.get("/")
def home():
    return render_template("index.html")

@app.get("/api/config")
def get_config():
    return jsonify(DEFAULT_CONFIG)

@app.post("/api/config")
def update_config():
    data = request.get_json(silent=True) or {}
    updated = {}
    for color in ("red", "yellow", "green"):
        try:
            value = int(data.get(color, DEFAULT_CONFIG[color]))
        except (TypeError, ValueError):
            return jsonify({"error": f"{color} duration must be a whole number."}), 400
        if not 1 <= value <= 120:
            return jsonify({"error": f"{color} duration must be between 1 and 120 seconds."}), 400
        updated[color] = value
    DEFAULT_CONFIG.update(updated)
    return jsonify(DEFAULT_CONFIG)

@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "Traffic Light Simulator"})

if __name__ == "__main__":
    app.run(debug=True)

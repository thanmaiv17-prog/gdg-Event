# EcoRoute Enterprise — Spatial Logistics & Carbon Routing Engine

EcoRoute is an enterprise-grade dispatch and logistics application that uses Google Gemini Multimodal AI to analyze truck cargo snapshots, optimize package delivery sequence, and compute carbon-optimal routing trajectories.

The application computes LIFO (Last In, First Out) loading arrangements directly matching the route stops order, visualizes loading plans via 2D blueprints, geocodes stop sequences, and outputs interactive dark-themed tracking coordinates.

## 🚀 Features

- **Spatial Load Analysis**: Processes images of the vehicle's cargo hold and extracts parcel items using Gemini Multimodal AI.
- **Dynamic LIFO Queue**: Computes LIFO cargo loading sequences mapping directly to delivery drop priorities.
- **Interactive Routing Map**: Plots stop sequences with color-coded custom markers and animated polylines on a dark Leaflet map.
- **Fleet Configurator**: Adapt calculations dynamically based on vehicle selection (Diesel Transit Van, EV Transit Van, Class 8 Rigid Box Truck).
- **Efficiency Analytics**: Displays carbon reduction statistics (kg CO2 offsets, fuel saved, tree offsets) on interactive comparison bar charts (Chart.js).
- **Robust Model Fallbacks**: Automatically cycles through fallback models (`gemini-2.0-flash`, `gemini-2.5-flash`, `gemini-1.5-flash`) to guarantee system uptime.

## 🛠️ Tech Stack

- **Frontend**: Vanilla HTML5, Tailwind CSS, Leaflet Maps, Chart.js.
- **Backend**: Node.js, Express.js, Multer.
- **AI Core**: Google Gen AI SDK (`@google/genai`).

---

## 💻 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/eco-route-agent.git
   cd eco-route-agent
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Add Google Maps Key (Optional)**:
   If you wish to change maps configurations, open `public/index.html` and replace the placeholder API key. Leaflet works out-of-the-box for rendering dark tiles without any maps billing.

5. **Start the server**:
   ```bash
   npm start
   ```

6. **Access the application**:
   Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 📂 Project Structure

```text
eco-route-agent/
├── public/
│   ├── index.html        # Enterprise Frontend Dashboard
│   └── cargo_preset.png  # Sample Cargo Hold Image
├── .env                  # Environment Credentials (Git Ignored)
├── .gitignore            # Git exclusion rules
├── package.json          # Node dependencies and start scripts
├── README.md             # Documentation
└── server.js             # Express Backend Server & API pipeline
```

---

## 🔒 Security Note

Do **not** commit your `.env` file or API keys to GitHub. A `.gitignore` file has been added to exclude it automatically from your commits.
"# EcoRoute" 
# gdg-Event
# gdg-Event
# gdg-Event

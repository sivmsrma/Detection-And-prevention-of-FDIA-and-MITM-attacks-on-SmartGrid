# Smart Grid Security System - Frontend

## 🖥️ Real-time Security Dashboard

This is the frontend dashboard for the Smart Grid Security System. Built with React, TypeScript, and Vite, it provides a premium, responsive interface for monitoring grid health, visualizing attacks, and controlling simulations.

## ⚡ Quick Start

```bash
cd frontend && npm install && npm run dev
```


## 🎨 Application Flowchart

```mermaid
graph LR
    subgraph "User Interface"
        User[User] -->|Interacts| DB[Dashboard]
        DB -->|Visualizes| Charts[Attack Visualizer]
        DB -->|Controls| Sim[Simulation Controls]
        DB -->|Notifies| Alerts[Alert Panel]
    end

    subgraph "Data Layer"
        DB -->|Subscribes| WS[WebSocket Service]
        Sim -->|POST Request| API[API Service]
        Charts -->|Updates| Store[State Management]
    end

    subgraph "Backend"
        WS <-->|Real-time Data| Server[Backend Server]
        API -->|Commands| Server
    end

    style DB fill:#8b5cf6,stroke:#fff,color:#fff
    style Charts fill:#3b82f6,stroke:#fff,color:#fff
    style Sim fill:#ef4444,stroke:#fff,color:#fff
    style Alerts fill:#f59e0b,stroke:#fff,color:#fff
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm (Node Package Manager)

### 1. Install Dependencies
```bash
# Navigate to frontend directory
cd frontend

# Install packages
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The dashboard will launch at `http://localhost:5173`.

## ✨ Key Features

- **Real-time Monitoring**: Live updates of grid voltage, current, power, and network traffic via WebSockets.
- **Attack Simulation**: Interactive buttons to trigger FDIA and MITM attacks for testing.
- **Cyberpunk UI**: Premium dark mode design with glassmorphism and animations.
- **Responsive Design**: Fully optimized for desktops, tablets, and mobile devices.
- **Instant Alerts**: Critical notifications when attacks are detected.

## 📂 Project Structure

- `src/components/`: React components
  - `Dashboard.tsx`: Main layout and logic
  - `RealTimeMonitor.tsx`: Live data display
  - `AttackVisualizer.tsx`: Chart.js visualizations
  - `SimulationControls.tsx`: Attack trigger buttons
  - `AlertPanel.tsx`: Notification system
- `src/services/`: API integration
  - `api.ts`: Axios and WebSocket configuration
- `src/styles/`: Global styles
  - `index.css`: Tailwind imports and custom theme definitions

## 🔧 Configuration

The dashboard connects to the backend at `http://localhost:8000` by default. To change this, update `src/services/api.ts` or configure the Vite proxy in `vite.config.ts`.

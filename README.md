# 🎴 FlashDeck

FlashDeck is a high-performance, portable desktop application designed for serious learners. Built with **Electron 33**, **Vite 6**, and **React 18**, it provides a seamless, local-first flashcard experience with advanced rendering capabilities (Mermaid.js, Image Occlusion).

---

## ✨ Features

- **8 Multi-dimensional Card Types**: 
  - `Basic`, `Cloze`, `MultiChoice`, `List`, `True/False`, `Type-In`.
  - **Diagrams**: Native support for **Mermaid.js** charts.
  - **Image Occlusion**: Mask parts of an image to test recognition.
- **Local-First & Portable**: 
  - Pure JSON-based deck management.
  - No database required, everything stays in your designated folders.
- **Premium UI/UX**:
  - Dark-mode first design with **Tailwind CSS v4**.
  - Smooth 3D animations with **Framer Motion**.
  - Global keyboard shortcuts for lightning-fast study sessions.
- **Persistence**: Powered by `electron-store` for user preferences and recent decks.

## 🛠️ Tech Stack

- **Framework**: Electron 33 + Vite 6
- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Engine**: Mermaid.js (Diagrams)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/flashdeck.git
   cd flashdeck
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run in development mode:
   ```bash
   npm run dev
   ```

4. Build for Production:
   ```bash
   npm run build:win  # For Windows
   ```

## 📂 Project Structure

- `src/main`: Electron main process & IPC handlers.
- `src/renderer`: React frontend components, hooks, and views.
- `src/preload`: Context bridge for secure API exposure.

## ⚖️ License

MIT License. Local architecture, 100% data ownership.

---
*FlashDeck — Mastery through automation.*

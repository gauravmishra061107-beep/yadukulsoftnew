<div align="center">
  <img
    width="1200"
    height="475"
    alt="Yadukul Dairy Banner"
    src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6"
  />
</div>

# 🧈 Yadukul Dairy Management — Local Setup & Deployment

This repo contains everything you need to run and test the handcrafted dairy management system locally.

> 🔗 [View in AI Studio](https://ai.studio/apps/temp/1)

---

## 🛠️ Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- A valid `GEMINI_API_KEY` (for voice query parsing)

---

## 🚀 Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Set your Gemini API key
echo "GEMINI_API_KEY=your-key-here" > .env.local

# 3. Start the dev server
npm run dev

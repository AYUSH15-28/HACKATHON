# SkillSetProMax
Gamified LMS || NIT Delhi 2026

# 🚀 Skill Stack — Next-Gen AI Learning Platform

An **interactive, AI-powered multilingual learning platform** that combines **gamification, real-time AI assistance, and immersive experiences** to redefine how students learn.

---

## 🌟 Overview

Skill Stack is not just another LMS — it is a **smart, adaptive, and engaging ecosystem** designed for modern learners.

It integrates:

* 🤖 AI-driven personalization
* 🎮 Gamified learning paths
* 🌍 Multilingual accessibility
* 🧠 Emotion-aware learning
* 🧪 Virtual labs & simulations

---

## 🧠 Key Features

### 🤖 AI & Personalization

* **Emotion-Responsive Learning**

  * Detects user emotions via webcam (face-api.js)
  * Adjusts learning pace dynamically

* **Offline AI Assistant**

  * Works without internet using local logic / WebLLM
  * Answers basic queries instantly

* **AI Microlearning Generator**

  * Converts long lectures into bite-sized lessons
  * Generates flashcard-style modules

---

### 🎮 Gamified Experience

* **Skill-Based Quest Map**

  * RPG-style progression system
  * Level up based on skill mastery

* **Live Trivia Arena**

  * Real-time quiz battles
  * Competitive scoring system

* **XP, Coins & Streak System**

  * Encourages consistency and engagement

---

### 🧪 Immersive Learning

* **Virtual Hands-on Labs**

  * Safe simulation-based experiments
  * Canvas-based interactive environment

---

### 🤝 Social & Collaborative

* **AI-Matched Study Groups**

  * Pairs users based on complementary skills

* **Social Annotation**

  * Add notes directly to learning content

* **User-Generated Courses**

  * Create and publish courses using AI assistance

---

### ♿ Accessibility & Inclusivity

* **Adaptive UI**

  * High contrast mode
  * Large text support

* **Multilingual Platform**

  * Supports:

    * 🇬🇧 English
    * 🇮🇳 Hindi
    * 🇪🇸 Spanish
    * 🇫🇷 French
    * 🇩🇪 German

* **Sign Language Support (Prototype)**

  * Converts text to sign-based feedback

* **Dialect Translation**

  * Supports regional language adaptation

---

### 📄 Career Tools

* **ATS Resume Scanner**

  * Upload resume
  * Get score + feedback
  * Download report

* **Live Job Portal**

  * Integrated job listings
  * Direct apply links

---

### 🏆 Extra Features

* Certificates generation
* Marketplace for rewards
* AI-powered suggestions
* Learning analytics dashboard
* Testimonials system

---

## 🛠️ Tech Stack

| Category          | Technology                                          |
| ----------------- | --------------------------------------------------- |
| Frontend          | React 19, TypeScript, Vite                          |
| UI Components     | Radix UI, TailwindCSS                              |
| Animations        | Framer Motion                                       |
| Charts            | Recharts                                            |
| Icons             | Lucide React                                        |
| APIs              | YouTube Data API v3, Google Generative AI (Gemini) |
| Internationalization | Custom i18n system (5 languages)                |
| State Management  | React Hooks + localStorage                          |
| Build Tool        | Vite with @tailwindcss/vite                         |
| Storage           | LocalStorage                                        |

---

## 📂 Project Structure

```
📦 Skill-Stack
 ┣ 📜 index.html
 ┣ 📜 README.md
 ┣ 📂 models (for face-api.js)
 ┗ 📂 assets (optional)
```

---

## ⚙️ Setup Instructions

### Prerequisites

- Node.js 18+ and npm/pnpm
- YouTube Data API key ([Get it here](https://console.cloud.google.com/))
- Google Generative AI (Gemini) API key ([Get it here](https://aistudio.google.com/app/apikey))

### Local Development

#### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/SkillSetProMax.git
cd SkillSetProMax
```

#### 2️⃣ Install Dependencies

```bash
pnpm install
```

#### 3️⃣ Configure Environment Variables

Create `.env.local` in the `skill-stack` directory:

```bash
cp skill-stack/.env.example skill-stack/.env.local
```

Edit `skill-stack/.env.local` and add your API keys:

```env
VITE_YOUTUBE_API_KEY=your_actual_youtube_api_key
VITE_GOOGLE_API_KEY=your_actual_google_api_key
PORT=3000
BASE_PATH=/
```

#### 4️⃣ Run Development Server

```bash
cd skill-stack
pnpm run dev
```

The app will be available at `http://localhost:3000`

### 🚀 Deploy to Vercel

#### Step 1: Push to GitHub

```bash
git push origin main
```

#### Step 2: Create Vercel Project

1. Visit [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repository
4. Vercel will automatically detect it's a Vite project

#### Step 3: Configure Environment Variables

In the Vercel dashboard:

1. Go to **Settings** → **Environment Variables**
2. Add the following variables:

| Variable | Value |
|----------|-------|
| `VITE_YOUTUBE_API_KEY` | Your YouTube API key |
| `VITE_GOOGLE_API_KEY` | Your Google Generative AI key |

**⚠️ Important:** These variables are automatically available during build and runtime since they use the `VITE_` prefix.

#### Step 4: Deploy

Click "Deploy" and wait for the build to complete.

### Local Build Test

To test the production build locally:

```bash
cd skill-stack
pnpm run build
pnpm run serve
```

---

## 🚀 Future Enhancements

* 🔥 Full AR/VR labs using Three.js / WebXR
* 🧠 Real-time GPT-based tutoring
* 📱 Mobile app (React Native)
* 🌐 Cloud sync & user accounts
* 🎤 Voice-based learning assistant

---

## 🏆 Use Cases

* Students & self-learners
* EdTech platforms
* Hackathons & research demos
* Skill development programs

---

## 📸 Demo Preview

> Add screenshots here (recommended for GitHub)

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create a new branch
3. Commit your changes
4. Submit a PR

---

## 📜 License

This project is open-source and available under the **MIT License**.

---

## 💡 Final Note

Skill Stack is built to showcase how **AI + Gamification + Accessibility** can transform education into an engaging and inclusive experience.

---

⭐ If you like this project, don’t forget to **star the repo!**

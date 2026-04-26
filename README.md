# MentalWellBot

An AI-powered mental health chatbot built with React and the Anthropic Claude API.

## Architecture

| Component | Description | File(s) |
|-----------|-------------|---------|
| **A. NLP** | Natural Language Processing via Anthropic Claude API | `src/utils/anthropic.js` |
| **B. ML Algorithms** | claude-sonnet-4 trained on vast datasets to recognise emotional patterns | `src/utils/anthropic.js` |
| **C. Sentiment Analysis** | Real-time sentiment scoring (0–100) per response with visual gauge | `src/utils/sentiment.js`, `src/components/SentimentBar.jsx` |
| **D. Database Integration** | Mental health resource library + crisis lines database | `src/utils/resources.js`, `src/components/ResourcesPanel.jsx` |
| **E. Continuous Learning** | Full conversation history passed per API call for in-session adaptation | `src/hooks/useChat.js` |

## Features

- 💬 **AI chat** — empathetic responses using CBT, MBSR, and DBT techniques
- 📊 **Sentiment bar** — live emotional state tracking per response
- 📚 **Resources panel** — categorised mental health resources and crisis lines
- 📈 **Insights panel** — session sentiment trend chart and statistics
- 🎯 **Topic shortcuts** — quick-access buttons for Anxiety, Depression, Stress, Sleep, Mindfulness, Grief
- 😊 **Mood tracker** — emoji-based mood selector that initiates a conversation
- 🌙 **Dark mode** — full dark mode support via CSS variables

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure your API key

```bash
cp .env.example .env
```

Open `.env` and replace `your_api_key_here` with your Anthropic API key.
Get one from: https://console.anthropic.com

### 3. Start the development server

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
```

## Project Structure

```
mentalwellbot/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ChatPanel.jsx / .module.css
│   │   ├── InsightsPanel.jsx / .module.css
│   │   ├── Message.jsx / .module.css
│   │   ├── ResourcesPanel.jsx / .module.css
│   │   ├── SentimentBar.jsx / .module.css
│   │   ├── Sidebar.jsx / .module.css
│   │   └── TypingIndicator.jsx / .module.css
│   ├── hooks/
│   │   └── useChat.js           # Core chat state + API calls
│   ├── utils/
│   │   ├── anthropic.js         # API wrapper + system prompt
│   │   ├── resources.js         # Mental health resource database
│   │   └── sentiment.js         # Sentiment parsing & classification
│   ├── App.jsx
│   ├── App.module.css
│   ├── index.js
│   └── index.css
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Important Note

MentalWellBot is **not a substitute for professional mental health care**.
In a crisis, always direct users to:
- **988 Suicide & Crisis Lifeline** — call or text 988 (US)
- **Crisis Text Line** — text HOME to 741741
- Your local emergency services

## Security

- Never commit your `.env` file (it is in `.gitignore`)
- For production, move API calls to a backend server to protect your API key
- Do not expose `REACT_APP_ANTHROPIC_API_KEY` in a public deployment

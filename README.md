# Real-Time English to Telugu Translation Chat Application

A production-style real-time chat application built to demonstrates live messaging, automatic English → Telugu translation, typing indicators, delivery status tracking, and separate sender/receiver chat panels with a clean modern UI.

## Problem Statement

Build a real-time chat system where:

* Sender types messages in English
* Receiver gets messages translated into Telugu instantly
* System should support typing indicators
* Message status should show Sent / Delivered / Read
* Both users should behave like independent real users

## My Approach

Instead of building a normal single-panel chat app, I implemented a dual-user architecture with separate sender and receiver panels.

# Project Source Code

The complete source code includes:

* Frontend (React + Tailwind CSS)
* Backend (Node.js + Express + Socket.IO)
* Translation API Integration
* Real-time messaging system
* Message delivery status handling
* Typing indicator events
* Independent sender and receiver sockets

### User 1 — Kiran 

* Sends messages in English
* Tracks delivery status
* Shows typing animation while typing

### User 2 — Yash 

* Receives translated Telugu messages
* Reads messages independently
* Has separate socket connection

## 🗂 Project Structure

```
chat-app/
├── server/
│   ├── server.js           ← Express app, Socket.IO server, translation logic
│   └── package.json
│
└── client/
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js  ← Custom fonts, animations, keyframes
    ├── postcss.config.js
    └── src/
        ├── main.jsx                    ← React entry point
        ├── App.jsx                     ← Root component
        ├── styles/
        │   └── index.css               ← CSS variables, glassmorphism, bubble styles
        ├── services/
        │   └── socket.js               ← Socket.IO client factory (forceNew: true)
        └── components/
            └── Chat/
                └── ChatWindow.jsx      ← Full UI: dual panels, messages, input, header
```

## Installation

# Clone the repository and install dependencies for both workspaces:
``` bash
git clone https://github.com/Chowduri-Shaik-Munthaj/TranslateLive/.git
cd TranslateLive/chat-app
```
# Install server dependencies:
```bash
cd server
npm install
```
# Install client dependencies:
```bash
cd ../client
npm install
```

## 🌐 Translation
Uses **MyMemory free API** — no API key needed, works out of the box.  
`GET https://api.mymemory.translated.net/get?q={text}&langpair=en|te`

## Core Implementation Logic

# 1. Independent Socket Architecture

I created two separate socket connections:

```javascript
const kiran = createSocket(); 
const yash = createSocket(); 
```

# 2. Real-Time Translation Flow

Kiran types message 
↓
Frontend emits sendMessage
↓
Backend receives message
↓
MyMemory Translation API translates EN → TE
↓
Translated message sent to Yash 
↓
Yash sees Telugu output instantly 


# 3. Message Delivery Status

Each message is assigned a unique ID and follows:

Sent → Delivered → Read

This improves user trust and gives WhatsApp-style real chat behavior.

# 4. Typing Indicator Logic

Typing events are handled using:

```javascript
typing
stopTyping
```
with timeout optimization:

```javascript
setTimeout(() => stopTyping(), 1500)
```

# 5. Auto Scroll Management

Whenever new messages arrive:

```javascript
scrollIntoView({ behavior: "smooth" })
```
This ensures users always see the latest message automatically.

## APIs and Tools Used

# Translation API - MyMemory Translation API

Used for dynamic English → Telugu translation.
* Free to use
* Fast integration
* Supports multiple languages
* Good for real-time translation projects

Example:
```javascript
https://api.mymemory.translated.net/get?q=Hello&langpair=en|te
```

## Tech Stack

# Frontend

* React.js
* Vite
* Tailwind CSS
* Socket.IO Client

# Backend

* Node.js
* Express.js
* Socket.IO Server
* Axios

# Development Tools

* VS Code
* Postman
* GitHub
* npm

## How to Run the Project

You need two terminals running simultaneously.

# Terminal 1 — Start the server:

```bash
cd server
npm start          # production: node server.js
# or
npm run dev    # development: nodemon server.js (auto-restarts on changes)    
Server starts at: http://localhost:5000
```

# Terminal 2 — Start the client:

```bash
cd client
npm run dev
Client starts at: http://localhost:5173
Open http://localhost:5173 in your browser. 
```

The left panel is Kiran (sender) and the right panel is Yash (receiver).Type a message in the input at the bottom-left and press Enter or click the send button.


# WEB101 Practical Assignment 1 - Messenger UI (React)

## 📌 Project Overview
This project is a React-based web application that recreates a messaging interface similar to Facebook Messenger. The application demonstrates component-based architecture, responsive design, and interactive UI features.

---

## 🎯 Features
- Chat interface similar to Messenger
- Send and receive messages
- Auto-reply simulation
- Typing indicator ("Typing...")
- Seen status (✓ Seen)
- Chat bubbles (left/right alignment)
- Sidebar with multiple users
- Responsive design (mobile, tablet, desktop)

---

## 🧱 Component Structure

The application is divided into reusable components:

- **App.jsx**
  - Main container managing state and layout

- **Sidebar.jsx**
  - Displays list of users (chat list)

- **ChatWindow.jsx**
  - Displays messages and handles input

- **Message.jsx**
  - Renders individual messages


---

## ⚙️ Technologies Used

- React (Vite)
- JavaScript (ES6)
- CSS (Responsive design using Flexbox)

---

## 🔄 Functionality

- Users can select different chats from the sidebar
- Messages are displayed dynamically
- Users can send messages using:
  - Button click
  - Enter key
- The system simulates a reply using `setTimeout`
- Typing indicator is displayed before receiving a reply
- Messages automatically scroll to the latest message

---

## 📱 Responsive Design

The application is responsive across:
- Desktop
- Tablet
- Mobile

Media queries are used to adjust layout:
- Sidebar hides on small screens
- Chat window expands to full width

---

## 🧠 Implementation Decisions

- Used component-based structure for reusability
- Stored chat data in a separate `data` file
- Used React hooks:
  - `useState` for state management
  - `useEffect` for side effects
  - `useRef` for auto-scrolling
- CSS is modular and organized in `chat.css`


---

## 📌 Notes

- This project simulates messaging functionality (no backend used)
- Designed to demonstrate React concepts rather than full production system

---

## 👨‍💻 Author

Student Name: Sangay Kenchap  
Student Number: 02250366

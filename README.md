# 🎯 Face Puzzle App (AI + React + Computer Vision)

## 🚀 Overview

The **Face Puzzle App** is a full-stack (frontend-first) AI-powered web application that captures a user's face using a webcam, processes it using computer vision, and converts it into an interactive puzzle.

This project demonstrates real-world engineering practices including:

* Clean architecture
* React hooks & modular design
* Client-side AI processing
* Image processing pipeline

---

## 🧠 Features

### ✅ Core Features

* 🎥 Webcam integration using browser APIs
* 📸 Capture image from live video stream
* 🧑 Face detection using MediaPipe
* 🖼️ Image processing (canvas-based)
* 🔄 Retake functionality
* ⚠️ Error handling (camera permission, no face detected)

### 🔥 Upcoming Features

* 🧩 Sliding Tile Puzzle (NxN grid)
* 🧠 Jigsaw Puzzle Mode
* ⏱️ Timer & scoring system
* 🏆 Leaderboard
* ☁️ Cloud storage (optional)

---

## 🏗️ Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* HTML5 Canvas API

### AI / Computer Vision

* MediaPipe Face Detection

### Backend (Optional Future)

* Node.js + Express

---

## 📁 Project Structure

```
src/
├── components/
│   └── WebcamCapture.jsx
├── hooks/
│   └── useCamera.js
├── services/
│   └── faceDetection.js
├── App.jsx
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/face-puzzle-app.git
cd face-puzzle-app
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Install AI dependencies

```
npm install @mediapipe/face_detection @mediapipe/camera_utils
```

### 4️⃣ Run the app

```
npm run dev
```

---

## 🎥 How It Works

1. User opens the app
2. Grants webcam permission
3. Live video stream starts
4. User clicks "Capture"
5. Image is processed using Canvas
6. Face is detected using MediaPipe
7. Bounding box of face is extracted
8. (Next) Face will be cropped and converted into a puzzle

---

## 🧠 Architecture

### 🔹 Custom Hook (`useCamera`)

* Handles webcam logic
* Manages state (image, error)
* Encapsulates capture pipeline

### 🔹 Service Layer (`faceDetection`)

* AI logic separated from UI
* Reusable detection module
* Clean abstraction

---

## ⚡ Performance Considerations

* Client-side processing (no server load)
* Efficient canvas rendering
* Minimal re-renders using hooks
* Lazy loading (future)

---

## 🔒 Security & Privacy

* No images stored without user consent
* All processing done locally in browser
* Secure handling of camera permissions

---

## 🧪 Testing

### Manual Testing

* Camera access (allowed/denied)
* Face detection success/failure
* Multiple faces scenario

### Future

* Jest (unit testing)
* React Testing Library

---

## 🚀 Deployment

Frontend can be deployed on:

* Vercel
* Netlify

---

## 📌 Future Enhancements

* Face cropping algorithm
* Puzzle generation engine
* Drag-and-drop interactions
* Multiplayer support
* AI-based image enhancement

---

## 👨‍💻 Author

**Anand Asane**
Artificial Intelligence Engineer (Student)
G.H. Raisoni College Of Engineering & Management

---

## ⭐ Contributing

Feel free to fork the repository and contribute!

---

## 📄 License

This project is licensed under the MIT License.

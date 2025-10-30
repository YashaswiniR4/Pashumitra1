🐄 PashuMitra AI AI-Powered Animal Disease Detection & Veterinary Assistance Platform

PashuMitra AI is a smart web-based application that helps farmers detect animal diseases early using AI-based image analysis and connect instantly with veterinary doctors for guidance and treatment support.

🌟 Features

✅ AI Disease Detection — Upload an image of the animal, and our trained AI model predicts possible diseases. ✅ Real-time Confidence Score — Displays prediction probability and advice. ✅ Doctor Connect — Chat or video call with verified veterinarians. ✅ History Tracking — View all past predictions and analysis results. ✅ Firebase Authentication — Secure login & signup for farmers and doctors. ✅ Cloud Storage — Images and results safely stored in Firebase Storage.

🧠 Tech Stack Category Technology Frontend React.js + Tailwind CSS Backend Firebase Cloud Functions Database Firebase Firestore Authentication Firebase Auth Hosting Firebase Hosting AI Model TensorFlow.js / Flask API (Custom trained animal disease model) ⚙️ Project Setup 1️⃣ Clone the Repository git clone https://github.com/your-username/pashumitra-ai.git cd pashumitra-ai

2️⃣ Install Dependencies npm install

3️⃣ Firebase Setup

Create a Firebase project and replace the configuration in /src/firebaseConfig.js with your own Firebase keys:

const firebaseConfig = { apiKey: "YOUR_API_KEY", authDomain: "YOUR_PROJECT_ID.firebaseapp.com", projectId: "YOUR_PROJECT_ID", storageBucket: "YOUR_PROJECT_ID.firebasestorage.app", messagingSenderId: "YOUR_SENDER_ID", appId: "YOUR_APP_ID", measurementId: "YOUR_MEASUREMENT_ID" };

4️⃣ Run the Project npm start

The app will start at http://localhost:3000

🧩 Folder Structure PashuMitraAI/ │ ├── src/ │ ├── components/ │ │ ├── Login.jsx │ │ ├── Dashboard.jsx │ │ ├── ScanPage.jsx │ │ ├── DoctorConnect.jsx │ │ └── History.jsx │ ├── firebaseConfig.js │ ├── App.jsx │ └── index.js │ ├── public/ ├── package.json └── README.md

📸 Screens Overview Screen Description Login/Register Firebase Auth-based sign-in for Farmers and Doctors Dashboard Central hub for scanning, viewing results, and doctor connect Scan Page Upload animal image → AI prediction result Doctor Connect Chat/video interface with vets History Page View and manage past predictions 🧑‍⚕️ Future Enhancements

🌍 Multi-language support (English, Hindi, Telugu)

📲 Android app integration using React Native

🧬 AI model expansion for more animal species

🔔 Push notifications for disease alerts

📚 References

Adami, D., Ojo, M. O., & Giordano, S. (2021). Design, Development and Evaluation of an Intelligent Animal Repelling System for Crop Protection Based on Embedded Edge-AI. IEEE Access.

Firebase Documentation — https://firebase.google.com/docs

TensorFlow.js — https://www.tensorflow.org/js

PashuMitra

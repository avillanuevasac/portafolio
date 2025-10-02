import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDBZ22w4qmRjFYVQogxWSQevfK9sWBYVGE",
  authDomain: "form-contact-portfolio-web.firebaseapp.com",
  projectId: "form-contact-portfolio-web",
  storageBucket: "form-contact-portfolio-web.firebasestorage.app",
  messagingSenderId: "239602014177",
  appId: "1:239602014177:web:5379ecf70a2b4ff42f24a0",
  measurementId: "G-G2NJ16RBRL",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

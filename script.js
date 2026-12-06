
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getDatabase,
  ref,
  onValue
} from
  "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBuImI4MTc8eNh1oSHpW6rajAXG0TbDcP4",
  authDomain: "direc-url.firebaseapp.com",
  databaseURL: "https://direc-url-default-rtdb.firebaseio.com/",
  projectId: "direc-url",
  storageBucket: "direc-url.firebasestorage.app",
  messagingSenderId: "965535253846",
  appId: "1:965535253846:web:af64fcbedf316bc6b142f7",
  measurementId: "G-QHR0QG4HNJ"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const message = document.getElementById("message");
const spinner = document.getElementById("spinner");
const retry = document.getElementById("retry");

let lastURL = null;
let redirected = false;

function showError(text) {
  message.textContent = text;
  spinner.style.display = "none";
  retry.style.display = "inline-block";
}

// IMPORTANT:
// This assumes your server writes to /redirect/url.
// Change this path if your server uses a different one.
const destinationRef = ref(database, "redirect/url");

onValue(
  destinationRef,
  (snapshot) => {
    const value = snapshot.val();

    if (typeof value !== "string" || !value.trim()) {
      showError("No destination URL found in Firebase.");
      return;
    }

    let destination;

    try {
      destination = new URL(value.trim());

      if (destination.protocol !== "https:") {
        throw new Error("HTTPS required");
      }
    } catch {
      showError("The destination URL is invalid.");
      return;
    }

    if (destination.href === lastURL || redirected) {
      return;
    }

    lastURL = destination.href;
    redirected = true;

    message.textContent = "Opening destination...";
    window.location.replace(destination.href);
  },
  (error) => {
    console.error("Firebase read error:", error);
    showError(
      "Cannot read Firebase. Check your database URL and security rules."
    );
  }
);
      


import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// TODO: Replace with your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

function signUp(email, password) {
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signed up
      const user = userCredential.user;
      console.log("User signed up:", user);
      // Save user data to Firestore
      setDoc(doc(db, "users", user.uid), {
        email: user.email
      }).then(() => {
        window.location.href = "home.html";
      }).catch((error) => {
        console.error("Error saving user data:", error);
        alert("Error saving user data: " + error.message);
      });
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error("Sign up error:", errorCode, errorMessage);
      alert("Error signing up: " + errorMessage);
    });
}

function logIn(email, password) {
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      // Signed in
      const user = userCredential.user;
      console.log("User logged in:", user);
      window.location.href = "home.html";
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.error("Log in error:", errorCode, errorMessage);
      alert("Error logging in: " + errorMessage);
    });
}

function saveDestination(destination) {
  const user = auth.currentUser;
  if (user) {
    setDoc(doc(db, "users", user.uid), { 
      destination: destination 
    }, { merge: true }).then(() => {
      console.log("Destination saved successfully!");
      alert("Destination saved!");
    }).catch((error) => {
      console.error("Error saving destination:", error);
      alert("Error saving destination: " + error.message);
    });
  } else {
    alert("You must be logged in to save a destination.");
  }
}

// Expose functions to global scope
window.signUp = signUp;
window.logIn = logIn;
window.saveDestination = saveDestination;

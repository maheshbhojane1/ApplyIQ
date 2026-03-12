import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  updateProfile
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAptXTbaKez8L9LnjIe3uZ5AnQECtDBnc0",
  authDomain: "applyiq-5942e.firebaseapp.com",
  projectId: "applyiq-5942e",
  storageBucket: "applyiq-5942e.firebasestorage.app",
  messagingSenderId: "498390293466",
  appId: "1:498390293466:web:e6c18b7febd5bc5b103ee3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Providers
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

// Auth functions
export const signInWithGoogle = () =>
  signInWithPopup(auth, googleProvider);

export const signInWithGithub = () =>
  signInWithPopup(auth, githubProvider);

export const signInWithEmail = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const signUpWithEmail = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

export const resetPassword = (email) =>
  sendPasswordResetEmail(auth, email);

export const logOut = () => signOut(auth);

export const updateUserProfile = (name, photoURL) =>
  updateProfile(auth.currentUser, {
    displayName: name,
    photoURL: photoURL
  });




// import { initializeApp } from "firebase/app";
// const firebaseConfig = {
//   apiKey: "AIzaSyAptXTbaKez8L9LnjIe3uZ5AnQECtDBnc0",
//   authDomain: "applyiq-5942e.firebaseapp.com",
//   projectId: "applyiq-5942e",
//   storageBucket: "applyiq-5942e.firebasestorage.app",
//   messagingSenderId: "498390293466",
//   appId: "1:498390293466:web:e6c18b7febd5bc5b103ee3"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
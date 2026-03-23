
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "authexamnotes-f56f1.firebaseapp.com",
  projectId: "authexamnotes-f56f1",
  storageBucket: "authexamnotes-f56f1.firebasestorage.app",
  messagingSenderId: "872292695136",
  appId: "1:872292695136:web:7422d081da782485d25705"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()
export {auth , provider}

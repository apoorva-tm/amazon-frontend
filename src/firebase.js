import { initializeApp } from "firebase/app";

import { getAuth, GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyBX25k9h5MEpgZdtTHxNUq8G11p4QXi83g",
  authDomain: "clone-2500e.firebaseapp.com",
projectId: "clone-2500e",
  storageBucket: "clone-2500e.firebasestorage.app",
  messagingSenderId: "737584302496",
  appId: "1:737584302496:web:f0a5603514b6d6e3537cc5"
 
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
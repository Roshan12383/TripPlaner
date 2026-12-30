// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "tripplaner-689f8.firebaseapp.com",
  projectId: "tripplaner-689f8",
  storageBucket: "tripplaner-689f8.firebasestorage.app",
  messagingSenderId: "615309195984",
  appId: "1:615309195984:web:079c54b18b16dac87a3cd5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


const auth=getAuth(app); 

const provider=new GoogleAuthProvider()

export {auth,provider} 
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBg1r0415wvH5Z4hJeMQzXOSUIhT4v5BhU",
    authDomain: "akfa-127ed.firebaseapp.com",
    projectId: "akfa-127ed",
    storageBucket: "akfa-127ed.firebasestorage.app",
    messagingSenderId: "561525442352",
    appId: "1:561525442352:web:02837de0b703b7e6fd2af5"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const firestore = getFirestore(app);

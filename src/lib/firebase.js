import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCjcuuljIXZQ9Fmax_IPYoqj2RLd-7P8ag",
  authDomain: "team-up-db88e.firebaseapp.com",
  projectId: "team-up-db88e",
  storageBucket: "team-up-db88e.firebasestorage.app",
  messagingSenderId: "411049334967",
  appId: "1:411049334967:web:62aa95b61f838bf0aa5532"
};


const app = initializeApp(firebaseConfig);


const auth = getAuth(app);
const db = getFirestore(app);

// ✅ Export them so other files can import
export { auth, db };


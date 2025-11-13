import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
apiKey: "AIzaSyBBvC0kqvD2lENjpLk7uUJSA1tPfyRfl_Q",
authDomain: "dungeons-y-dragons-magic-api.firebaseapp.com",
projectId: "dungeons-y-dragons-magic-api",
storageBucket: "dungeons-y-dragons-magic-api.firebasestorage.app",
messagingSenderId: "340007874764",
appId: "1:340007874764:web:7e409e97bc2b1826d85269"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const db = getFirestore(app); // ✅ ¡Esto es necesario!
export { auth, db };
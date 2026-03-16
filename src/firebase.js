import { initializeApp } from 'firebase/app'
import { getFirestore, collection, doc, onSnapshot, setDoc, deleteDoc } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyB10Q6l-IrFHmqfD7luEB4qBXo3LxYrl4M",
  authDomain: "mine-oppskrifter-app.firebaseapp.com",
  projectId: "mine-oppskrifter-app",
  storageBucket: "mine-oppskrifter-app.firebasestorage.app",
  messagingSenderId: "103660496381",
  appId: "1:103660496381:web:79f7e8727d73d172cfe594"
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export { db, collection, doc, onSnapshot, setDoc, deleteDoc }

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyAG6cqoJlCOPEwKAJ54wDN5W2Ua3r90bRM",
  authDomain: "campuseats-2418979.firebaseapp.com",
  projectId: "campuseats-2418979",
  storageBucket: "campuseats-2418979.firebasestorage.app",
  messagingSenderId: "928856998258",
  appId: "1:928856998258:web:a99af73dd475e9bbb7ddeb",
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

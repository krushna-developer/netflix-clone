import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword,
     getAuth,signInWithEmailAndPassword ,signOut} from "firebase/auth";

import { getFirestore, collection, addDoc } from "firebase/firestore";  
import { toast } from "react-toastify";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBrmAyLyB-udwaACI60g7YqpYMRvE4gndM",
  authDomain: "netflix-clone-b2d2c.firebaseapp.com",
  projectId: "netflix-clone-b2d2c",
  storageBucket: "netflix-clone-b2d2c.firebasestorage.app",
  messagingSenderId: "174634975571",
  appId: "1:174634975571:web:d7d3b258b56248e19561a6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


const signup=async(name,email,password)=>{
  try {
    const res= await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authprovider: "local",
      email,
    });}
  catch (error) {
    console.error("Error signing up:", error);
       toast.error(error.code.split("/")[1].split("-").join(" "));

  }
}

const login =async(email,password)=>{
    try {
        await signInWithEmailAndPassword(auth, email, password);
       
    } catch (error) {
        console.error("Error logging in:", error);
   toast.error(error.code.split("/")[1].split("-").join(" "));
    }

}


const logout = () => {
    signOut(auth);  
}

export { auth, db, signup, login, logout };
export default app;
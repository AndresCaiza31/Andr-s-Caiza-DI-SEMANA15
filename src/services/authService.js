import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth"
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebase.js";

export const registerUser = async (
  email,
  password,
  cedula,
  nombres,
  apellidos
) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  const user = userCredential.user;

  await setDoc(doc(db, "users", user.uid), {
    cedula,
    nombres,
    apellidos,
    email: user.email,
    createdAt: new Date()
  });

  return user;
};

export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = () => {
  return signOut(auth);
};

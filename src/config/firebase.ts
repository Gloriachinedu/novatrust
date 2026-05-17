import { getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { env } from "./env";

const firebaseApp =
  getApps().length === 0 ? initializeApp(env.firebase) : getApps()[0];

export const auth = getAuth(firebaseApp);
export default firebaseApp;

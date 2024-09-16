import { getDoc, doc } from "firebase/firestore";
import {
  signInWithEmailAndPassword,
  updatePassword,
  sendPasswordResetEmail,
  confirmPasswordReset,
  OAuthProvider,
  signInWithPopup,
  linkWithPopup,
  isSignInWithEmailLink,
  signInWithEmailLink,
  getAuth,
  deleteUser,
  type UserCredential,
} from "firebase/auth";
import { FirebaseAuth, FirebaseDB } from "@/firebase/config";
import type {
  LoginForm,
  LoginResponse,
  UserAuth,
} from "@/modules/auth/data/schema";
import type { User } from "@/modules/user/data/schema";

const validProviders = ["microsoft.com", "google.com"];

const FIREBASE_USER_KEY = "Users";

const signIn = async (data: LoginForm): Promise<UserAuth> => {
  const { email, password } = data;

  const response = await signInWithEmailAndPassword(
    FirebaseAuth,
    email,
    password
  );

  const { uid, displayName } = response.user;

  const profile = await getProfileByIdUser(uid);

  return {
    uid,
    name: displayName || "Desconocido",
    email: email || "Unknown",
    profile,
  };
};

const signInWithMicrosoft = async () => {
  const provider = new OAuthProvider("microsoft.com");
  let response: UserCredential | null = null;

  try {
    response = await signInWithPopup(FirebaseAuth, provider);
    const { uid, email, displayName } = response.user;

    return {
      uid,
      name: displayName || "Desconocido",
      email: email || "Unknown",
    };
  } catch (e: any) {
    if (e.code === "user/not-found") {
      response?.user && (await deleteUser(response.user));

      const error = new Error("Tu cuenta no está registrada en el sistema.");
      //@ts-expect-error code is not in the Error type
      error.code = "user/not-found";

      throw error;
    }

    /*   if (e.code === "auth/account-exists-with-different-credential") {
      const error = new Error("Ya existe una cuenta con este correo.");
      //@ts-expect-error code is not in the Error type
      error.code = "auth/account-exists-with-different-credential";
    }
 */
    throw e;
  }
};

const signInWithGoogle = async (): Promise<UserAuth> => {
  const provider = new OAuthProvider("google.com");
  let response: UserCredential | null = null;

  try {
    response = await signInWithPopup(FirebaseAuth, provider);
    const { uid, email, displayName } = response.user;

    return {
      uid,
      name: displayName || "Desconocido",
      email: email || "Unknown",
    };
  } catch (e: any) {
    if (e.code === "user/not-found") {
      response?.user && (await deleteUser(response.user));

      const error = new Error("Tu cuenta no está registrada en el sistema.");
      //@ts-expect-error code is not in the Error type
      error.code = "user/not-found";

      throw error;
    }

    /*   if (e.code === "auth/account-exists-with-different-credential") {
      const error = new Error("Ya existe una cuenta con este correo.");
      //@ts-expect-error code is not in the Error type
      error.code = "auth/account-exists-with-different-credential";
    }
 */
    throw e;
  }
};

/* const signInWithLink = async (email: string) => {
  if (!isSignInWithEmailLink(FirebaseAuth, window.location.href)) {
    throw new Error("El link no es válido.");
  }

  const response = await signInWithEmailLink(
    FirebaseAuth,
    email,
    window.location.href
  );

  const { uid } = response.user;

  const user = await getProfileByIdUser(uid);

  if (user.provider && validProviders.includes(user.provider)) {
    const provider = new OAuthProvider(user.provider);

    const currentUser = getAuth().currentUser;

    if (!currentUser) throw new Error("No user currently signed in.");

    await linkWithPopup(currentUser, provider);
  }

  return {
    status: true,
    user,
};
}; */

const getProfileByIdUser = async (id: string): Promise<User | null> => {
  const dataRef = doc(FirebaseDB, FIREBASE_USER_KEY, id);

  const docSnap = await getDoc(dataRef);

  if (!docSnap.exists()) return null;

  const user = docSnap.data() as User;

  return user;
};

const resetPassword = async (email: string) => {
  await sendPasswordResetEmail(FirebaseAuth, email);

  return "Se ha enviado un correo para restablecer tu contraseña correctamente!";
};

const changePassword = async (newPassword: string) => {
  const user = FirebaseAuth.currentUser;

  if (user) {
    await updatePassword(user, newPassword);
  } else {
    throw new Error("No user currently signed in.");
  }
};

const changePasswordReset = async (newPassword: string) => {
  const params = new URLSearchParams(window.location.search);
  const oobCode = params.get("oobCode");

  if (!oobCode) {
    throw new Error("No oobCode provided.");
  }

  await confirmPasswordReset(FirebaseAuth, oobCode, newPassword);

  return "Se ha cambiado la contraseña correctamente!";
};

const signOut = async () => {
  return await FirebaseAuth.signOut();
};

export default {
  signIn,
  signInWithMicrosoft,
  signInWithGoogle,
  /*   signInWithLink, */
  getProfileByIdUser,
  signOut,
  resetPassword,
  changePassword,
  changePasswordReset,
};

import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
  documentId,
} from "firebase/firestore";
import type {
  RegisterBusiness,
  RegisterBusinessWithoutId,
} from "../data/schema";
import { FirebaseDB } from "@/firebase/config";
import { sanitizeData } from "@/lib/sanitize-data";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import resourceService from "@/modules/resources/services/resource-service";
import { transformFirebaseData } from "@/lib/transform-firebase-data";

const FIREBASE_KEY = "RegisterBusiness";

const getAll = async (params?: FirebaseParamsQuery<RegisterBusiness>) => {
  console.log("🚀 ~ getAll ~ params:", params);
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const queryFilters: any[] = [];

    if (params?.where) {
      params.where.forEach((filter) => {
        if (filter.field === "id") {
          queryFilters.push(where(documentId(), filter.operator, filter.value));
        } else
          queryFilters.push(where(filter.field, filter.operator, filter.value));
      });
    }

    if (params?.orderBy) {
      params.orderBy.forEach((order) => {
        queryFilters.push(orderBy(order.field, order.direction));
      });
    }

    const finalQuery = query(dataRef, ...queryFilters);

    const snapshot = await getDocs(finalQuery);

    const data = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = transformFirebaseData(doc.data()) as RegisterBusiness;

        /*  const userHead = data.idUserHead
            ? await userService.getById(data.idUserHead || "")
            : undefined; */
        const resource = await resourceService.getById(data.idResource);
        console.log("🚀 ~ snapshot.docs.map ~ resource:", resource);

        return {
          ...data,
          id: doc.id,
          resource,
        } as RegisterBusiness;
      })
    );

    return data;
  } catch (e: any) {
    console.log("🚀 ~ getAll ~ e:", e);
    throw e;
  }
};

const getById = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const snapshot = await getDoc(dataRef);

  if (!snapshot.exists()) throw new Error("User not found");

  const data = transformFirebaseData(snapshot.data()) as RegisterBusiness;
  console.log("🚀 ~ getById ~ data:", data);

  const resource = await resourceService.getById(data.idResource);
  console.log("🚀 ~ getById ~ resource:", resource);

  return {
    ...data,
    id: snapshot.id,
    resource,
  } as RegisterBusiness;
};

/* const getUsersByRole = async (idRol: string) => {
    console.log("🚀 ~ getUsersByRole ~ idRol:", idRol);
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const querySnapshot = query(dataRef, where("idRol", "==", idRol));
  
    const snapshot = await getDocs(querySnapshot);
  
    const data = snapshot.docs.map((doc) => {
      const data = doc.data() as RegisterBusiness;
  
      return {
        ...data,
        id: doc.id,
      } as RegisterBusiness;
    });
    console.log("🚀 ~ data ~ data:", data);
  
    return data;
  }; */

const create = async (data: RegisterBusinessWithoutId) => {
  try {
    const document = await addDoc(
      collection(FirebaseDB, FIREBASE_KEY),
      sanitizeData(data)
    );
    return document.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

const update = async (values: Partial<RegisterBusiness>) => {
  if (!values.id) return;

  const { id, ...data } = values;
  try {
    await updateDoc(doc(FirebaseDB, FIREBASE_KEY, id), sanitizeData(data));
    return id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

const setData = async (values: RegisterBusiness) => {
  const { id = "", ...data } = values;
  try {
    await setDoc(doc(FirebaseDB, FIREBASE_KEY, id), sanitizeData(data));
    return values.id;
  } catch (e: any) {
    console.log("🚀 ~ create ~ e:", e);
    throw e;
  }
};

const remove = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
    //  await deleteDoc(docRef);
    await updateDoc(docRef, {
      status: "Eliminado",
    });
  } catch (error: any) {
    console.error("Error al eliminar:", error);
    throw new Error("No se pudo eliminar");
  }
};

export default {
  getAll,
  getById,
  create,
  update,
  setData,
  remove,
};

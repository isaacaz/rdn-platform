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
  deleteDoc,
} from "firebase/firestore";
import type { Meeting, MeetingWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase/config";
import { sanitizeData } from "@/lib/sanitize-data";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import { transformFirebaseData } from "@/lib/transform-firebase-data";

const FIREBASE_KEY = "Meetings";

const getAll = async (params?: FirebaseParamsQuery<Meeting>) => {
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

    const data = Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = transformFirebaseData(doc.data()) as Meeting;

        //const resource = await resourceService.getById(data.idResource);

        return {
          ...data,
          id: doc.id,
          //resource,
        } as Meeting;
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

  const data = transformFirebaseData(snapshot.data()) as Meeting;

  // const resource = await resourceService.getById(data.idResource);

  return {
    ...data,
    id: snapshot.id,
    // resource,
  } as Meeting;
};

const existMeetingApproveBetweenBussiness = async (
  data: MeetingWithoutId,
  reverse = false
) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const queryFilters: any[] = [];

    queryFilters.push(
      where(
        "idEmpresaObjetivo",
        "==",
        reverse ? data.idEmpresaSolicitante : data.idEmpresaObjetivo
      ),
      where(
        "idEmpresaSolicitante",
        "==",
        reverse ? data.idEmpresaObjetivo : data.idEmpresaSolicitante
      ),
      where("estado", "==", "Aceptada")
    );

    const finalQuery = query(dataRef, ...queryFilters);

    const snapshot = await getDocs(finalQuery);

    return snapshot.docs.length > 0;
  } catch (e: any) {
    console.log(
      "🚀 ~ existsMeetingEmpresaObjectivoYSolicitanteApprove ~ e:",
      e
    );
    throw e;
  }
};

const create = async (data: MeetingWithoutId) => {
  try {
    if (
      (await existMeetingApproveBetweenBussiness(data)) ||
      (await existMeetingApproveBetweenBussiness(data, true))
    ) {
      const error = new Error(
        "Ya existe una reunión aprobada entre las empresas"
      );
      //@ts-expect-error code is not in the Error type
      error.code = "meeting/exist-approve-between-bussiness";

      throw error;
    }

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

const update = async (values: Partial<Meeting>) => {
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

const setData = async (values: Meeting) => {
  const { id, ...data } = values;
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
    await deleteDoc(docRef);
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

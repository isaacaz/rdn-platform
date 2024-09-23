import { type StateCreator, create } from "zustand";
import { mountStoreDevtool } from "simple-zustand-devtools";
import { plans } from "@/modules/planes/data/data";
import { RegisterBusiness } from "@/modules/register-business/data/schema";

type State = {
  selectedPlan: string;
  currentInscription?: RegisterBusiness;
};

type Actions = {
  setSelectedPlan: (plan: string) => void;
  setCurrentInscription: (inscription?: RegisterBusiness) => void;
};

const initialStore: State = {
  selectedPlan: plans[0].slug,
  currentInscription: undefined,
};

const storeData: StateCreator<State & Actions> = (set) => ({
  ...initialStore,
  setSelectedPlan: (selectedPlan) =>
    set((state) => ({ ...state, selectedPlan })),
  setCurrentInscription: (currentInscription) =>
    set((state) => ({ ...state, currentInscription })),
});

export const useAppStore = create(storeData);

mountStoreDevtool("app-store", useAppStore);

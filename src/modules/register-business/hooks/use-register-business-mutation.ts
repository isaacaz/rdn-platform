import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  RegisterBusiness,
  RegisterBusinessWithoutId,
} from "../data/schema";
import registerBusinessService from "../services/register-business";
import { UpdateDocument } from "@/modules/shared/types/update-document";
import { getError } from "@/lib/get-error";

export const useRegisterBusinessCreate = () => {
  const client = useQueryClient();

  const registerBusinessCreateMutation = useMutation({
    mutationFn: (data: RegisterBusinessWithoutId) => {
      console.log("🚀 ~ useRegisterBusinessCreate ~ data:", data);

      return toast.promise(registerBusinessService.create(data), {
        loading: "Creando departamento...",
        error: (e) => getError(e).msg,
        success: "Departamento creada exitosamente",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["registerBusinesss"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return registerBusinessCreateMutation;
};

export const useRegisterBusinessUpdate = () => {
  const client = useQueryClient();

  const registerBusinessUpdateMutation = useMutation({
    mutationFn: (data: UpdateDocument<RegisterBusiness>) =>
      toast.promise(registerBusinessService.update(data), {
        loading: "Actualizando departamento...",
        error: (e) => getError(e).msg,
        success: "Departamento actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["registerBusinesss"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return registerBusinessUpdateMutation;
};

export const useRegisterBusinessDelete = () => {
  const client = useQueryClient();

  const registerBusinessDeleteMutation = useMutation({
    mutationFn: (id: string) =>
      toast.promise(registerBusinessService.remove(id), {
        loading: "Eliminando departamento..",
        error: (e) => getError(e).msg,
        success: "Departamento  eliminado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["registerBusinesss"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return registerBusinessDeleteMutation;
};

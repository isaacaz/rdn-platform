import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Meeting, MeetingWithoutId } from "../data/schema";
import meetingService from "../services/meeting-service";
import type { UpdateDocument } from "@/modules/shared/types/update-document";
import { getError } from "@/lib/get-error";

export const useMeetingCreate = () => {
  const client = useQueryClient();

  const meetingCreateMutation = useMutation({
    mutationFn: (data: MeetingWithoutId) =>
      toast.promise(meetingService.create(data), {
        loading: "Creando reunion...",
        error: (e) => getError(e).msg,
        success: "Anuncio creada exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["meetings"],
      });
    },
    onError: (error: any) => {
      return error;
    },
  });

  return meetingCreateMutation;
};

export const useMeetingUpdate = () => {
  const client = useQueryClient();

  const meetingUpdateMutation = useMutation({
    mutationFn: (data: UpdateDocument<Meeting>) =>
      toast.promise(meetingService.update(data), {
        loading: "Actualizando reunion...",
        error: "Error",
        success: "Anuncio actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["meetings"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return meetingUpdateMutation;
};

export const useMeetingDelete = () => {
  const client = useQueryClient();

  const meetingDeleteMutation = useMutation({
    mutationFn: (id: string) =>
      toast.promise(meetingService.remove(id), {
        loading: "Eliminando reunion..",
        error: "Error xd",
        success: "Anuncio  eliminado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["meetings"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return meetingDeleteMutation;
};

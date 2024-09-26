import { useQuery } from "@tanstack/react-query";
import meetingService from "../services/meeting-service";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import type { Meeting } from "../data/schema";
import type { ConfigQuery } from "@/modules/shared/types/config-query";

export const useMeetings = (
  params?: FirebaseParamsQuery<Meeting>,
  config?: ConfigQuery<Meeting[]>
) =>
  useQuery({
    queryKey: ["meetings", params],
    queryFn: () => meetingService.getAll(params),
    // staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useMeeting = (id: string) =>
  useQuery({
    queryKey: ["meetings", id],
    queryFn: () => meetingService.getById(id),
    //staleTime: 1000 * 60 * 60,
  });

import {
  type UndefinedInitialDataOptions,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import registerBusinessService from "../services/register-business";
import type { RegisterBusiness } from "../data/schema";
import type { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";

type Config = Omit<
  UndefinedInitialDataOptions<RegisterBusiness[]>,
  "queryKey" | "queryFn"
>;

export const useRegisterBusinesss = (
  params?: FirebaseParamsQuery<RegisterBusiness>,
  config?: Config
) => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ["registerBusinesss", params],
    queryFn: async () => {
      const data = await registerBusinessService.getAll(params);

      data.forEach((departement) => {
        queryClient.setQueryData(
          ["registerBusinesss", departement.id],
          departement
        );
      });

      return data;
    },
    staleTime: 1000 * 60 * 60,
    ...config,
  });
};

export const useRegisterBusiness = (id: string) =>
  useQuery({
    queryKey: ["registerBusinesss", id],
    queryFn: () => registerBusinessService.getById(id),
    staleTime: 1000 * 60 * 60,
  });

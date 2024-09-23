import { useAuthStore } from "@/store/use-auth-store";

export const CAN = (permission: string) => {
  const permissions = useAuthStore.getState().user.profile?.can ?? [];
  return permissions.includes(permission);
};

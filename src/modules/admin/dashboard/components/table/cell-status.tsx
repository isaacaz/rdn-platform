import type { Row } from "@tanstack/react-table";
import { Switch } from "@/components/ui/switch";
import {
  RegisterBusiness,
  registerBusinessSchema,
} from "@/modules/register-business/data/schema";
import { useRegisterBusinessUpdate } from "@/modules/register-business/hooks/use-register-business-mutation";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CellStatusProps<TData> {
  row: Row<TData>;
}

export function CellStatus<TData>({ row }: CellStatusProps<TData>) {
  const registerBusiness = registerBusinessSchema.parse(row.original);
  const departmenUpdateMutation = useRegisterBusinessUpdate();

  const onUpdateStatus = (estado: RegisterBusiness["estado"]) => {
    departmenUpdateMutation.mutate({
      id: registerBusiness.id || "",
      estado,
    });
  };

  return (
    <div className="flex">
      <Button
        variant={"ghost"}
        size={"icon"}
        onClick={() => onUpdateStatus("Aprobado")}
      >
        <Check className="text-green-400" />
      </Button>

      <Button
        variant={"ghost"}
        size={"icon"}
        onClick={() => onUpdateStatus("Rechazado")}
      >
        <X className="text-red-400" />
      </Button>
    </div>
  );
}

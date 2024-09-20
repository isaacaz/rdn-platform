import type { Row } from "@tanstack/react-table";
import { Switch } from "@/components/ui/switch";
import {
  RegisterBusiness,
  registerBusinessSchema,
} from "@/modules/register-business/data/schema";
import { useRegisterBusinessUpdate } from "@/modules/register-business/hooks/use-register-business-mutation";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast";
import { CAN } from "@/lib/utils";

const DEFAULT_MESSAGE_REJECT =
  "Lamentablemente, no hemos recibido un comprobante de pago válido para su inscripción. Por favor, verifique que el pago haya sido realizado correctamente y reenvíe el comprobante. Si necesita ayuda, no dude en contactarnos.";
const DEFAULT_MESSAGE_GRAL =
  "La información proporcionada no es válida. Por favor, revise los datos ingresados y asegúrese de que sean correctos. Si necesita asistencia, póngase en contacto con nosotros para resolver cualquier duda.";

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

  const isSubmitting = departmenUpdateMutation.isPending;

  const canApprove = CAN("APROBAR_INSCRIPCION");
  const canReject = CAN("RECHAZAR_INSCRIPCION");

  return (
    <div className="flex">
      {canApprove && (
        <Button
          variant={"ghost"}
          size={"icon"}
          onClick={() => onUpdateStatus("Aprobado")}
          disabled={isSubmitting || registerBusiness.estado === "Aprobado"}
        >
          <Check className="text-green-400" />
        </Button>
      )}

      {canReject && (
        <RejectOption
          registerBusiness={registerBusiness}
          departmenUpdateMutation={departmenUpdateMutation}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}

type RejectOptionProps = {
  registerBusiness: RegisterBusiness;
  departmenUpdateMutation: ReturnType<typeof useRegisterBusinessUpdate>;
  isSubmitting: boolean;
};

export const RejectOption: React.FC<RejectOptionProps> = ({
  registerBusiness,
  departmenUpdateMutation,
  isSubmitting,
}) => {
  const [message, setMessage] = useState(DEFAULT_MESSAGE_REJECT);
  const [open, setOpen] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (message.trim() === "") {
      toast.error("El mensaje no puede estar vacío");
      return;
    }

    await departmenUpdateMutation.mutateAsync({
      id: registerBusiness.id || "",
      estado: "Rechazado",
      motivo: message,
    });

    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant={"ghost"}
          size={"icon"}
          disabled={registerBusiness.estado === "Rechazado"}
        >
          <X className="text-red-400" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Motivo</h4>
            <p className="text-sm text-muted-foreground">
              Indica el motivo del rechazo de inscripcion
            </p>
          </div>

          <form className="space-y-4" onSubmit={onSubmit}>
            <Textarea
              onChange={(e) => setMessage(e.target.value)}
              disabled={isSubmitting}
              className="min-h-40"
            >
              {message}
            </Textarea>

            <Button disabled={isSubmitting} className="flex float-end">
              Enviar
            </Button>
          </form>
        </div>
      </PopoverContent>
    </Popover>
  );
};

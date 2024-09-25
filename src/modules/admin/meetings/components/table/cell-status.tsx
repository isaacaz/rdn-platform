import type { Row } from "@tanstack/react-table";
import { Switch } from "@/components/ui/switch";
import { Meeting, meetingSchema } from "@/modules/meetings/data/schema";
import { useMeetingUpdate } from "@/modules/meetings/hooks/use-meeting-mutations";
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
import { CAN } from "@/lib/can";

const DEFAULT_MESSAGE_REJECT =
  "Lamentablemente, no podemos aprobar su solicitud de reunión en este momento debido a la falta de disponibilidad por parte de la otra empresa. Agradecemos su interés y le invitamos a intentar programar la reunión en otra ocasión. Si necesita asistencia, no dude en ponerse en contacto con nosotros.";

interface CellStatusProps<TData> {
  row: Row<TData>;
}

export function CellStatus<TData>({ row }: CellStatusProps<TData>) {
  const meeting = meetingSchema.parse(row.original);
  const departmenUpdateMutation = useMeetingUpdate();

  const onUpdateStatus = (estado: Meeting["estado"]) => {
    departmenUpdateMutation.mutate({
      id: meeting.id || "",
      estado,
    });
  };

  const isSubmitting = departmenUpdateMutation.isPending;

  /*  const canApprove = CAN("APROBAR_INSCRIPCION");
  const canReject = CAN("RECHAZAR_INSCRIPCION"); */

  return (
    <div className="flex">
      <Button
        variant={"ghost"}
        size={"icon"}
        onClick={() => onUpdateStatus("Aceptada")}
        disabled={
          isSubmitting ||
          meeting.estado === "Aceptada" ||
          meeting.estado === "Cancelada"
        }
      >
        <Check className="text-green-400" />
      </Button>

      <RejectOption
        meeting={meeting}
        departmenUpdateMutation={departmenUpdateMutation}
        isSubmitting={isSubmitting}
      />
      {/*   {canApprove && (
        <Button
          variant={"ghost"}
          size={"icon"}
          onClick={() => onUpdateStatus("Aprobado")}
          disabled={isSubmitting || meeting.estado === "Aprobado"}
        >
          <Check className="text-green-400" />
        </Button>
      )}

      {canReject && (
        <RejectOption
          meeting={meeting}
          departmenUpdateMutation={departmenUpdateMutation}
          isSubmitting={isSubmitting}
        />
      )} */}
    </div>
  );
}

type RejectOptionProps = {
  meeting: Meeting;
  departmenUpdateMutation: ReturnType<typeof useMeetingUpdate>;
  isSubmitting: boolean;
};

export const RejectOption: React.FC<RejectOptionProps> = ({
  meeting,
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
      id: meeting.id || "",
      estado: "Rechazada",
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
          disabled={
            meeting.estado === "Rechazada" || meeting.estado === "Cancelada"
          }
        >
          <X className="text-red-400" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Motivo</h4>
            <p className="text-sm text-muted-foreground">
              Indica el motivo del rechazo de la reunion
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

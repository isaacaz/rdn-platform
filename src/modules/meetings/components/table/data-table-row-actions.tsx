import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { Row } from "@tanstack/react-table";

import { Link } from "react-router-dom";
import { confirm } from "@/modules/shared/components/confirm";
import { meetingSchema } from "@/modules/meetings/data/schema";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit, Ellipsis, X } from "lucide-react";
import {
  useMeetingDelete,
  useMeetingUpdate,
} from "@/modules/meetings/hooks/use-meeting-mutations";
import { useAppStore } from "@/store/use-app-store";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const meeting = meetingSchema.parse(row.original);

  const { currentInscription } = useAppStore();

  const isEditable = !["Aceptada", "Eliminada"].includes(meeting.estado);

  const updateMeetingMutation = useMeetingUpdate();

  return (
    <>
      {currentInscription?.id === meeting.idEmpresaSolicitante && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Ellipsis className="size-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel>Opciones</DropdownMenuLabel>
            <DropdownMenuLabel className="text-xs font-normal">
              Puedes editar o cancelar la reunión mientras no este aprobada.
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {isEditable && (
                <Link to={`/reuniones/edit/${meeting.id}`}>
                  <DropdownMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    <span>Editar</span>
                  </DropdownMenuItem>
                </Link>
              )}

              {isEditable && (
                <DropdownMenuItem
                  onClick={async () => {
                    if (
                      await confirm({
                        title: "Eliminar reunión",
                        description: "¿Estás seguro de eliminar esta reunión?",
                      })
                    ) {
                      updateMeetingMutation.mutate({
                        id: meeting.id,
                        estado: "Eliminada",
                      });
                    }
                  }}
                >
                  <X className="mr-2 h-4 w-4" />
                  <span>Eliminar</span>
                </DropdownMenuItem>
              )}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )}

      {/* <Credenza>
        <CredenzaTrigger>
          <Eye />
        </CredenzaTrigger>
        <CredenzaContent className="max-w-3xl">
          <CredenzaHeader>
            <CredenzaTitle>Informacion</CredenzaTitle>
          </CredenzaHeader>
          <CredenzaBody className="h-[85vh] overflow-y-auto">awd</CredenzaBody>
        </CredenzaContent>
      </Credenza> */}
    </>
  );
}

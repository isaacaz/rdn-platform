import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { Row } from "@tanstack/react-table";

import { Link } from "react-router-dom";
import { confirm } from "@/modules/shared/components/confirm";
import { meetingSchema } from "@/modules/meetings/data/schema";

import {
  Credenza,
  CredenzaBody,
  CredenzaClose,
  CredenzaContent,
  CredenzaDescription,
  CredenzaFooter,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaTrigger,
} from "@/components/ui/credenza";
/* import { CardBusiness } from "@/modules/meetings/components/card-business"; */
import { Eye } from "lucide-react";
import { useMeetingDelete } from "@/modules/meetings/hooks/use-meeting-mutations";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const meeting = meetingSchema.parse(row.original);

  const meetingDeleteMutation = useMeetingDelete();

  const onDelete = async () => {
    if (
      await confirm({
        description: "¿Estás seguro de eliminar el registro?",
      })
    ) {
      await meetingDeleteMutation.mutateAsync(meeting.id || "");
    }
  };

  return (
    <>
      <Credenza>
        <CredenzaTrigger>
          <Eye />
        </CredenzaTrigger>
        <CredenzaContent className="max-w-3xl">
          <CredenzaHeader>
            <CredenzaTitle>Informacion</CredenzaTitle>
          </CredenzaHeader>
          <CredenzaBody className="h-[85vh] overflow-y-auto">awd</CredenzaBody>
        </CredenzaContent>
      </Credenza>
    </>
  );
}

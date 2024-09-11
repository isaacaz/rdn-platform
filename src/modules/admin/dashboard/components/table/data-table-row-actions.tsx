import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import type { Row } from "@tanstack/react-table";

import { Link } from "react-router-dom";
import { confirm } from "@/modules/shared/components/confirm";
import { registerBusinessSchema } from "@/modules/register-business/data/schema";
import { useRegisterBusinessDelete } from "../../../../register-business/hooks/use-register-business-mutation";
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
import { CardBusiness } from "@/modules/register-business/components/card-business";
import { Eye } from "lucide-react";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}

export function DataTableRowActions<TData>({
  row,
}: DataTableRowActionsProps<TData>) {
  const registerBusiness = registerBusinessSchema.parse(row.original);

  const registerBusinessDeleteMutation = useRegisterBusinessDelete();

  const onDelete = async () => {
    if (
      await confirm({
        description: `¿Estás seguro de eliminar el registro ${registerBusiness.nombreEmpresa}?`,
      })
    ) {
      await registerBusinessDeleteMutation.mutateAsync(
        registerBusiness.id || ""
      );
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
          <CredenzaBody className="h-[85vh] overflow-y-auto">
            <CardBusiness register={registerBusiness} />
          </CredenzaBody>
        </CredenzaContent>
      </Credenza>
    </>
  );
}

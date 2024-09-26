import { ColumnDef } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "./data-table-column-header";
import { DataTableRowActions } from "./data-table-row-actions";
import { Meeting } from "../../data/schema";
import CopyId from "@/modules/shared/components/copy-id";
import { CellStatus } from "./cell-status";
import { RegisterBusiness } from "@/modules/register-business/data/schema";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { variantStatus } from "../../data/variant-status";
import { MessageCircle } from "lucide-react";
import { useAppStore } from "@/store/use-app-store";

export const columns: ColumnDef<Meeting>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-[2px]"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-[2px]"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "id",
    header: ({ column }) => <DataTableColumnHeader column={column} title="#" />,
    cell: ({ row }) => <CopyId row={row} />,
  },
  {
    accessorKey: "idEmpresaObjetivo",
    header: () => null,
    cell: () => null,
  },
  {
    accessorKey: "empresaSolicitante",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Solicitante" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("empresaSolicitante") || "N/A"}
        </span>
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "empresaObjetivo",
    // accessorFn: (row) => (row?.userHead ? row.userHead.name : "Sin Jefe"),
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Objetivo" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("empresaObjetivo") || "N/A"}
        </span>
      </div>
    ),
  },
  /*  {
    accessorKey: "nombreParticipante",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Participante" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("nombreParticipante") || "N/A"}
        </span>
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  }, */
  /*   {
    accessorKey: "cargoParticipante",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Cargo" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("cargoParticipante") || "N/A"}
        </span>
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  }, */
  {
    accessorKey: "fecha",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Fecha" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {/* @ts-ignore */}
          {format(row.getValue("fecha"), "PP - HH:mm a", {
            locale: es,
          }) || "N/A"}
        </span>
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "estado",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Estado" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        {/* @ts-ignore */}
        <Badge variant={variantStatus[row.getValue("estado") || "Pendiente"]}>
          {row.getValue("estado") || "N/A"}
        </Badge>
      </div>
    ),
  },

  {
    accessorKey: "motivo",
    header: () => null,
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        {!!row.getValue("motivo") &&
          !["Pendiente", "Aceptada"].includes(row.getValue("estado")) && (
            <Tooltip>
              <TooltipTrigger>
                <MessageCircle className="animate-pulse" />
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                {row.getValue("motivo") || "N/A"}
              </TooltipContent>
            </Tooltip>
          )}
      </div>
    ),
  },
  {
    id: "status-update",
    header: ({ column }) => <DataTableColumnHeader column={column} title="" />,
    cell: ({ row }) => (
      <>
        {row.getValue("idEmpresaObjetivo") ===
          useAppStore.getState().currentInscription?.id && (
          <CellStatus row={row} />
        )}
      </>
    ),
    enableSorting: false,
  },

  {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
];

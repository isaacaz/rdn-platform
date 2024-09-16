import { ColumnDef } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "./data-table-column-header";
import { DataTableRowActions } from "./data-table-row-actions";
import { Department } from "../../data/schema";
import CopyId from "@/modules/shared/components/copy-id";
import { CellStatus } from "./cell-status";
import { RegisterBusiness } from "@/modules/register-business/data/schema";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const variantStatus = {
  Aprobado: "success",
  Rechazado: "destructive",
  Pendiente: "warning",
};

export const columns: ColumnDef<RegisterBusiness>[] = [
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
    accessorKey: "nombreEmpresa",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Empresa" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("nombreEmpresa") || "N/A"}
        </span>
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "nit",
    // accessorFn: (row) => (row?.userHead ? row.userHead.name : "Sin Jefe"),
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Nit" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("nit") || "N/A"}
        </span>
      </div>
    ),
  },
  {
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
  },
  {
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
  },
  {
    accessorKey: "modalidadParticipacion",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Modalidad" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.getValue("modalidadParticipacion") || "N/A"}
        </span>
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "date",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Fecha Insc." />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {/* @ts-ignore */}
          {row.getValue("date")?.toLocaleDateString() || "N/A"}
        </span>
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "tipoUsuario",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Registrado Por" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {/* @ts-ignore */}
          {row.getValue("tipoUsuario") || "N/A"}
        </span>
      </div>
    ),
  },
  {
    accessorKey: "plan-select",
    accessorFn: (row) => `${row.plan} - Bs. ${row.monto}`,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Plan" />
    ),
    cell: ({ row }) => (
      <>
        <Tooltip>
          <TooltipTrigger>
            <div className="flex space-x-2 max-w-xs">
              <span className="max-w-20 truncate font-medium ">
                {/* @ts-ignore */}
                {row.getValue("plan-select").split("-")[0] || "N/A"}
              </span>
              -
              <span className="max-w-36 truncate font-medium ">
                {/* @ts-ignore */}
                {row.getValue("plan-select").split("-")[1] || "N/A"}
              </span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            {" "}
            {row.getValue("plan-select") || "N/A"}
          </TooltipContent>
        </Tooltip>
      </>
    ),
  },
  {
    accessorKey: "estado",

    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Estado" />
    ),
    cell: ({ row }) => (
      <div className="flex space-x-2 max-w-xs">
        <Badge variant={variantStatus[row.getValue("estado") || "Pendiente"]}>
          {row.getValue("estado") || "N/A"}
        </Badge>
      </div>
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "status",

    header: ({ column }) => <DataTableColumnHeader column={column} title="" />,
    cell: ({ row }) => <CellStatus row={row} />,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
    enableSorting: false,
  },

  {
    id: "actions",
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
];

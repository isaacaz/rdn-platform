import type { Table } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { File, PlusCircle } from "lucide-react";
import { DateRangePickerDialog } from "@/components/ui/date-range-picker-dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useMemo, useState } from "react";
import { Meeting } from "@/modules/meetings/data/schema";
import { DateRange } from "react-day-picker";
import toast from "react-hot-toast";
import {
  endOfDay,
  endOfMonth,
  format,
  startOfDay,
  startOfMonth,
} from "date-fns";
import { Link } from "react-router-dom";
import { CAN } from "@/lib/can";
import { links } from "../../data/data";
import { es } from "date-fns/locale";

interface DataTableViewOptionsProps<TData> {
  table: Table<TData>;
}

export function DataTableToolbarOptions<TData>({
  table,
}: DataTableViewOptionsProps<TData>) {
  const data = table.options.data as Meeting[];

  return (
    <>
      {/*       <Button variant="outline" size="sm" className="h-8 gap-1">
        <ListFilter className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          Filtrar
        </span>
      </Button> */}

      <ExportOptions data={data} />
      {/*
       */}

      <Link to={links.create}>
        <Button size="sm" className="h-8 gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Nuevo
          </span>
        </Button>
      </Link>
    </>
  );
}

type ExportOptionsProps = {
  data: Meeting[];
};

export const ExportOptions: React.FC<ExportOptionsProps> = ({ data }) => {
  const [open, setOpen] = useState(false);
  const [selectedDate, setselectedDate] = useState<DateRange>({
    // month october 2024
    from: startOfMonth(new Date(2024, 9)),
    to: endOfMonth(new Date(2024, 9)),
  });

  const onExport = async () => {
    const parsedData = data
      .filter((values) => {
        const date = values.fecha;

        if (values.estado === "Eliminada") return false;

        if (!selectedDate?.from || !selectedDate?.to) return false;

        return (
          date.getTime() >= selectedDate?.from?.getTime() &&
          date.getTime() <= selectedDate?.to.getTime()
        );
      })
      .map((values) => {
        return {
          "Empresa Obj.": values.empresaObjetivo,
          "Empresa Sol.": values.empresaSolicitante,
          Fecha: format(values.fecha, "PPP hh:mm a", {
            locale: es,
          }),
          "Estado de Registro": values.estado,
        };
      });
    console.log("🚀 ~ onExport ~ parsedData:", parsedData);

    if (!parsedData.length) {
      toast.error("No hay datos para exportar");
      return;
    }

    const XLSX = await import("xlsx");
    const worksheet = XLSX.utils.aoa_to_sheet([[]]);

    const headersKey = Object.keys(parsedData[0]);

    const headers = [...headersKey];
    /*     headers[headers.indexOf("name")] = "Nombre";
    headers[headers.indexOf("departmentName")] = "Departamento";
    headers[headers.indexOf("satisfaction")] = "Índ. de Satisf."; */

    XLSX.utils.sheet_add_aoa(
      worksheet,
      [
        [
          `Reuniones de Empresas - ${selectedDate?.from?.toLocaleDateString()} - ${selectedDate?.to?.toLocaleDateString()}`,
        ],
      ],
      { origin: "A1" }
    );
    XLSX.utils.sheet_add_json(worksheet, parsedData, { origin: "A3" });
    XLSX.utils.sheet_add_aoa(worksheet, [headers], { origin: "A3" });

    const columnWidths = headersKey.map((header) => {
      const maxWidth = Math.max(
        header.length,
        //@ts-ignore
        ...parsedData.map((row) => row[header]?.toString().length || 0)
      );
      return { wch: maxWidth };
    });

    worksheet["!cols"] = columnWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Datos");

    const timestamp = new Date().toISOString().replace(/[-:.]/g, "");
    const filename = `Reporte_Reuniones_${timestamp}.xlsx`;

    XLSX.writeFile(workbook, filename, { compression: true });

    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button size="sm" variant="outline" className="h-8 gap-1">
          <File className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Exportar
          </span>
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Rango de Fechas</h4>
            <p className="text-sm text-muted-foreground">
              Selecciona el rango de fechas para exportar los datos.
            </p>
          </div>

          <DateRangePickerDialog
            form
            onUpdate={(values) => {
              setselectedDate(values.range);
            }}
            initialDateFrom={selectedDate.from}
            initialDateTo={selectedDate.to}
            align="center"
            locale="es-Es"
            showCompare={false}
          />

          <Button onClick={onExport} className="flex float-end">
            Generar Reporte
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

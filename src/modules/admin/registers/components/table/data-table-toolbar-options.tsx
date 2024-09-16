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
import { RegisterBusiness } from "@/modules/register-business/data/schema";
import { DateRange } from "react-day-picker";
import toast from "react-hot-toast";
import { endOfDay, startOfDay } from "date-fns";
import { Link } from "react-router-dom";
import { CAN } from "@/lib/utils";

interface DataTableViewOptionsProps<TData> {
  table: Table<TData>;
}

export function DataTableToolbarOptions<TData>({
  table,
}: DataTableViewOptionsProps<TData>) {
  const data = table.options.data as RegisterBusiness[];

  const canCreate = CAN("CREAR_INSCRIPCION");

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

      {canCreate && (
        <Link to={"/registros/form/create"}>
          <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              Nuevo
            </span>
          </Button>
        </Link>
      )}
    </>
  );
}

type ExportOptionsProps = {
  data: RegisterBusiness[];
};

export const ExportOptions: React.FC<ExportOptionsProps> = ({ data }) => {
  const [open, setOpen] = useState(false);
  const [selectedDate, setselectedDate] = useState<DateRange>({
    from: startOfDay(new Date()),
    to: endOfDay(new Date()),
  });

  const parsedData = useMemo(() => {
    return data
      .filter((values) => {
        const date = values.date;

        if (!selectedDate?.from || !selectedDate?.to) return false;

        return (
          date.getTime() >= selectedDate?.from?.getTime() &&
          date.getTime() <= selectedDate?.to.getTime()
        );
      })
      .map((values) => {
        return {
          Empresa: values.nombreEmpresa,
          Nit: values.nit,
          Email: values.emailEmpresa,
          Representante: values.nombreRepresentante,
          "Telefono Participante": values.telefonoParticipante,
          "Fecha de Registro": values.date.toLocaleDateString(),
          "Estado de Registro": values.estado,
        };
      });
  }, [selectedDate]);

  const onExport = async () => {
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
          `Inscripciones de Empresas - ${selectedDate?.from?.toLocaleDateString()} - ${selectedDate?.to?.toLocaleDateString()}`,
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
    const filename = `Reporte_${timestamp}.xlsx`;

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
            // initialDateFrom={field.value.start}
            //  initialDateTo={field.value.end}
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

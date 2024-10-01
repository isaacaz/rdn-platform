import React, { SetStateAction, useState } from "react";
import { Event, EventProps, Views, dateFnsLocalizer } from "react-big-calendar";
import ShadcnBigCalendar from "@/components/shadcn-big-calendar/shadcn-big-calendar";
import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";
import es from "date-fns/locale/es";
import { Meeting } from "../data/schema";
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
import {
  Edit,
  Ellipsis,
  MessageCircle,
  Notebook,
  PlusCircle,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { variantStatus } from "../data/variant-status";
import { Link } from "react-router-dom";
import { useMeetingUpdate } from "../hooks/use-meeting-mutations";
import { EventCalendar } from "@/modules/admin/meetings/components/calendar-mode";
import { useAppStore } from "@/store/use-app-store";
import { links } from "../data/data";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { confirm } from "@/modules/shared/components/confirm";
import { CellStatus } from "./table/cell-status";
import { ExportOptions } from "./table/data-table-toolbar-options";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const locales = {
  es: es,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

type Props = {
  data: Meeting[];
};
const EventAgenda = ({ event }: { event: EventCalendar }) => {
  const updateMeetingMutation = useMeetingUpdate();
  const { currentInscription } = useAppStore();

  const isEditable = !["Aceptada", "Eliminada"].includes(
    event.extentedProps.estado
  );

  return (
    <span className="flex flex-wrap items-center gap-2">
      {currentInscription?.id === event.extentedProps.idEmpresaObjetivo &&
        event.extentedProps.empresaSolicitante}

      {currentInscription?.id === event.extentedProps.idEmpresaSolicitante &&
        event.extentedProps.empresaObjetivo}

      {/* @ts-ignore */}
      <Badge variant={variantStatus[event.extentedProps.estado || "Pendiente"]}>
        {event.extentedProps.estado}
      </Badge>

      {!!event.extentedProps.motivo &&
        !["Pendiente", "Aceptada"].includes(event.extentedProps.estado) && (
          <Tooltip>
            <TooltipTrigger>
              <MessageCircle className="animate-pulse size-4" />
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              {event.extentedProps.motivo}
            </TooltipContent>
          </Tooltip>
        )}

      {event.extentedProps.estado !== "Aceptada" &&
        event.extentedProps.idEmpresaObjetivo === currentInscription?.id && (
          <CellStatus
            //@ts-ignore
            row={{
              original: event.extentedProps,
            }}
          />
        )}

      {!!event.extentedProps.notas && (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant={"outline"} size="sm">
              <Notebook className="size-4 mr-2" /> Notas
            </Button>
          </PopoverTrigger>

          <PopoverContent className="text-sm">
            {event.extentedProps.notas}
          </PopoverContent>
        </Popover>
      )}

      {event.extentedProps.estado !== "Aceptada" &&
        currentInscription?.id === event.extentedProps.idEmpresaSolicitante && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="size-5">
                <Ellipsis />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Opciones</DropdownMenuLabel>
              <DropdownMenuLabel className="text-xs font-normal">
                Puedes editar o cancelar la reunión mientras este pendiente de
                aprobación.
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                {isEditable && (
                  <Link to={`/reuniones/edit/${event.extentedProps.id}`}>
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
                          description:
                            "¿Estás seguro de eliminar esta reunión?",
                        })
                      ) {
                        updateMeetingMutation.mutate({
                          id: event.extentedProps.id,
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
    </span>
  );
};

const CalendarMode: React.FC<React.PropsWithChildren<Props>> = ({ data }) => {
  const [view, setView] = useState(Views.AGENDA);
  const [date, setDate] = useState(new Date());

  const handleNavigate = (newDate: Date) => {
    setDate(newDate);
  };

  const handleViewChange = (newView: SetStateAction<any>) => {
    setView(newView);
  };

  //@ts-ignore
  const events: EventCalendar[] = data.map((meeting) => {
    return {
      title: meeting.empresaObjetivo,
      start: meeting.fecha,
      end: meeting.fecha,
      extentedProps: meeting,
    };
  });

  return (
    <>
      <div className="float-end mb-4 flex gap-4">
        <ExportOptions data={data} />

        <Link to={links.create}>
          <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className=" sm:whitespace-nowrap">Nuevo</span>
          </Button>
        </Link>
      </div>

      <ShadcnBigCalendar
        //   localizer={localizer}
        localizer={localizer}
        style={{ height: 600, width: "100%" }}
        //selectable
        culture="es"
        date={date}
        onNavigate={handleNavigate}
        defaultView="agenda"
        //onView={handleViewChange}
        //@ts-ignore
        events={events}
        views={["agenda"]}
        messages={{
          next: "Sig.",
          previous: "Ant.",
          today: "Hoy",
          month: "Mes",
          week: "Semana",
          day: "Día",
          date: "Fecha",
          time: "Hora",
          event: "Empresa",
        }}
        components={{
          agenda: {
            event: EventAgenda,
          },
        }}
        //draggableAccessor={() => true}
        //resizableAccessor={() => true}
      />
    </>
  );
};

export default CalendarMode;

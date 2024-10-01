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
import { Edit, Ellipsis, Notebook, PlusCircle, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { variantStatus } from "../data/variant-status";
import { Link } from "react-router-dom";
import { useMeetingUpdate } from "../hooks/use-meeting-mutations";
import { CellStatus } from "./table/cell-status";
import { links } from "../data/data";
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

export type EventCalendar = Event & {
  extentedProps: Meeting;
};

const EventAgenda = ({ event }: { event: EventCalendar }) => {
  const updateMeetingMutation = useMeetingUpdate();

  const isEditable = event.extentedProps.estado === "Pendiente";

  return (
    <span className="flex flex-wrap items-center gap-2">
      <p>{event.title}</p>
      {/* @ts-ignore */}
      <Badge variant={variantStatus[event.extentedProps.estado || "Pendiente"]}>
        {event.extentedProps.estado}
      </Badge>

      {!!event.extentedProps.notas && (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant={"outline"}>
              <Notebook /> Notas
            </Button>
          </PopoverTrigger>

          <PopoverContent>{event.extentedProps.notas}</PopoverContent>
        </Popover>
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

  const events: EventCalendar[] = data.map((meeting) => {
    return {
      title: `Sol: ${meeting.empresaSolicitante} - Obj: ${meeting.empresaObjetivo}`,
      start: meeting.fecha,
      end: meeting.fecha,
      extentedProps: meeting,
    };
  });

  return (
    <>
      <div className="float-end mb-4 flex gap-4">
        <ExportOptions data={data} />

        {/* <Link to={links.create}>
          <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className=" sm:whitespace-nowrap">Nuevo</span>
          </Button>
        </Link> */}
      </div>

      <ShadcnBigCalendar
        //   localizer={localizer}
        localizer={localizer}
        style={{ height: 600, width: "100%" }}
        //selectable
        culture="es"
        date={date}
        onNavigate={handleNavigate}
        // defaultView="agenda"
        view={view}
        onView={handleViewChange}
        events={events}
        // views={["agenda"]}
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

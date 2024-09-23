import React, { SetStateAction, useState } from "react";
import { Event, Views, dateFnsLocalizer } from "react-big-calendar";
import ShadcnBigCalendar from "@/components/shadcn-big-calendar/shadcn-big-calendar";
import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";
import es from "date-fns/locale/es";
import { Meeting } from "../data/schema";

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

const CalendarMode: React.FC<React.PropsWithChildren<Props>> = ({ data }) => {
  const [view, setView] = useState(Views.WEEK);
  const [date, setDate] = useState(new Date());

  const handleNavigate = (newDate: Date) => {
    setDate(newDate);
  };

  const handleViewChange = (newView: SetStateAction<any>) => {
    setView(newView);
  };

  const events: Event[] = data.map((meeting) => {
    return {
      title: meeting.empresaObjetivo,
      start: meeting.fecha,
      end: meeting.fecha,
    };
  });

  return (
    <ShadcnBigCalendar
      //   localizer={localizer}
      localizer={localizer}
      style={{ height: 600, width: "100%" }}
      selectable
      date={date}
      onNavigate={handleNavigate}
      view={view}
      onView={handleViewChange}
      events={events}
      //draggableAccessor={() => true}
      //resizableAccessor={() => true}
    />
  );
};

export default CalendarMode;

import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";
import { ContentLayout } from "@/modules/admin/components/content-layout";
import { useMeetings } from "../hooks/use-meetings";
import CalendarMode from "../components/calendar-mode";

const breadcrumbItems = [
  {
    title: "Registro Empresas",
    link: "/registerBusinesss",
  },
];

export default function MeetingsPage() {
  const meetingsQuery = useMeetings();

  const data = meetingsQuery.data || [];
  const isLoading = meetingsQuery.isLoading;

  if (isLoading) return <div>__CARGANDO__.</div>;
  if (meetingsQuery.isError) return <div>Error...</div>;

  return (
    <ContentLayout
      title="Reuniones"
      breadcrumbItems={breadcrumbItems}
      className="w-full"
      classNameContainer="max-w-7xl"
    >
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={`Reuniones (${data.length})`}
            description="Aquí puedes ver el listado de reuniones de la rueda de negocios. Tienes la opción de aprobar o rechazar la inscripción según sea necesario."
          />
        </div>
        <Separator />

        {isLoading ? (
          <DatatableSkeleton columns={columns} />
        ) : (
          /*  <DataTable data={data} columns={columns} /> */
          <CalendarMode data={data} />
        )}
      </div>
    </ContentLayout>
  );
}

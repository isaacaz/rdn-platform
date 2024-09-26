import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";
import { ContentLayout } from "@/modules/admin/components/content-layout";
import { useMeetings } from "../hooks/use-meetings";
import CalendarMode from "../components/calendar-mode";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppStore } from "@/store/use-app-store";
import { Calendar, List } from "lucide-react";
import Loader from "@/components/custom/loader";

const breadcrumbItems = [
  {
    title: "Registro Empresas",
    link: "/registerBusinesss",
  },
];

export default function MeetingsPage() {
  const { currentInscription } = useAppStore();

  const meetingsMeQuery = useMeetings({
    where: [
      {
        field: "idEmpresaSolicitante",
        operator: "==",
        value: currentInscription?.id,
      },
    ],
  });

  const meetingsRequestQuery = useMeetings({
    where: [
      {
        field: "idEmpresaObjetivo",
        operator: "==",
        value: currentInscription?.id,
      },
    ],
  });

  const data =
    [
      ...(meetingsMeQuery.data || []),
      ...(meetingsRequestQuery.data || []),
    ].filter((x) => {
      if (
        x.idEmpresaObjetivo === currentInscription?.id &&
        x.estado === "Eliminada"
      ) {
        return false;
      }

      return true;
    }) || [];
  const isLoading = meetingsMeQuery.isLoading || meetingsRequestQuery.isLoading;
  const isError = meetingsMeQuery.isError || meetingsRequestQuery.isError;

  if (isLoading) return <Loader />;
  if (isError) return <div>Error...</div>;

  return (
    <ContentLayout
      title="Reuniones"
      breadcrumbItems={breadcrumbItems}
      // className="w-full"
      //  classNameContainer="max-w-7xl"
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
          <>
            <Tabs defaultValue="agenda" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="lista">
                  <List className="size-4 mr-2" /> Lista
                </TabsTrigger>
                <TabsTrigger value="agenda">
                  <Calendar className="size-4 mr-2" /> Agenda
                </TabsTrigger>
              </TabsList>
              <TabsContent value="lista">
                <DataTable data={data} columns={columns} />
              </TabsContent>
              <TabsContent value="agenda">
                <CalendarMode data={data} />
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </ContentLayout>
  );
}

import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";
import { ContentLayout } from "@/modules/admin/components/content-layout";

const breadcrumbItems = [
  {
    title: "Registro Empresas",
    link: "/registerBusinesss",
  },
];

export default function AdminRegisterBusinessPage() {
  const data: any[] = [];

  const isLoading = false;

  return (
    <ContentLayout
      title="Registro Empresas"
      breadcrumbItems={breadcrumbItems}
      className="w-full"
      classNameContainer="max-w-7xl"
    >
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={`Inscripciones (${data.length})`}
            description="Aquí puedes ver el listado de empresas inscritas para el evento. Tienes la opción de aprobar o rechazar la inscripcion según sea necesario."
          />
        </div>
        <Separator />

        {isLoading ? (
          <DatatableSkeleton columns={columns} />
        ) : (
          <DataTable data={data} columns={columns} />
        )}
      </div>
    </ContentLayout>
  );
}

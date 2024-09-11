import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";
import { ContentLayout } from "../../components/content-layout";
import { useRegisterBusinesss } from "../../../register-business/hooks/use-register-business";

const breadcrumbItems = [
  {
    title: "Registro Empresas",
    link: "/registerBusinesss",
  },
];

export default function AdminRegisterBusinessPage() {
  const registerBusinesssQuery = useRegisterBusinesss();

  const isLoading = registerBusinesssQuery.isLoading;

  if (registerBusinesssQuery.isError) return <div>Error...</div>;

  const registerBusinesss = registerBusinesssQuery.data ?? [];

  return (
    <ContentLayout
      title="Registro Empresas"
      breadcrumbItems={breadcrumbItems}
      className="w-full"
      classNameContainer="max-w-6xl"
    >
      <div className="flex flex-col gap-5 ">
        <div className="flex items-start justify-between">
          <Heading
            title={`Registro Empresas (${registerBusinesss.length})`}
            description="Listado de departamentos de la institución registrados en el sistema. Puedes crear, editar y eliminar departamentos."
          />
        </div>
        <Separator />

        {isLoading ? (
          <DatatableSkeleton columns={columns} />
        ) : (
          <DataTable data={registerBusinesss} columns={columns} />
        )}
      </div>
    </ContentLayout>
  );
}

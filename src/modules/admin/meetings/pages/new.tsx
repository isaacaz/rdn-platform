import { ContentLayout } from "@/modules/admin/components/content-layout";
import { MeetingForm } from "../components/form";

const breadcrumbItems = [
  {
    title: "Reuniones",
    link: "/admin/reuniones",
  },
  {
    title: "Nuevo",
    link: "/admin/reuniones/new",
  },
];

export default function NewDepartmentPage() {
  return (
    <ContentLayout
      title="Reuniones"
      breadcrumbItems={breadcrumbItems}
      //className="max-w-xl"
      classNameContainer="max-w-5xl"
    >
      <div className="flex flex-col gap-5 ">
        <MeetingForm initialData={null} />
      </div>
    </ContentLayout>
  );
}

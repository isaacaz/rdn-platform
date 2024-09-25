import BreadCrumb from "@/components/custom/breadcrumb";
import { MeetingForm } from "../components/form";
import { useParams } from "react-router-dom";
import { useMeeting } from "../hooks/use-meetings";
import { ContentLayout } from "@/modules/admin/components/content-layout";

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

export default function EditMeetingPage() {
  const { id = "" } = useParams<{ id: string }>();

  const meetingQuery = useMeeting(id);

  if (meetingQuery.isLoading) return <div>Loading...</div>;
  if (meetingQuery.isPending) return <div>Loading...</div>;
  if (meetingQuery.isError)
    return <div>Error: {meetingQuery.error.message}</div>;

  const meeting = meetingQuery.data;

  return (
    <ContentLayout title={meeting.id} breadcrumbItems={breadcrumbItems}>
      <div className="flex-1 space-y-4  ">
        <MeetingForm initialData={meeting} />
      </div>
    </ContentLayout>
  );
}

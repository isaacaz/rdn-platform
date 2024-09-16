import { DataTable } from "../components/table/data-table";
import { columns } from "../components/table/columns";
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import DatatableSkeleton from "@/modules/shared/components/datatable-skeleton";
import { ContentLayout } from "../../components/content-layout";
import { useRegisterBusinesss } from "../../../register-business/hooks/use-register-business";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  UserCheck,
  UserMinus,
  Clock,
  DollarSign,
  TrendingUp,
  List,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { TotalRegistros } from "../components/total-registros";
import { RegistrosPorDia } from "../components/registros-por-dia";
import { PorModalidad } from "../components/por-modalidad";
import { PorPlan } from "../components/por-plan";
import { EmptyCard } from "@/components/custom/empty-card";
import Loader from "@/components/custom/loader";
import EmptyData from "@/modules/shared/components/empty-data";

const breadcrumbItems = [
  {
    title: "Registro Empresas",
    link: "/registerBusinesss",
  },
];

export default function DashboardPage() {
  const registerBusinesssQuery = useRegisterBusinesss();

  const isLoading = registerBusinesssQuery.isLoading;

  if (isLoading) return <Loader fullScreen />;
  if (registerBusinesssQuery.isError) return <div>Error...</div>;

  const registerBusinesss = registerBusinesssQuery.data ?? [];

  if (registerBusinesss.length === 0) return <EmptyData />;

  const totalInscripciones = registerBusinesss.length;
  const totalInscripcionesAprobadas = registerBusinesss.filter(
    (item) => item.estado === "Aprobado"
  ).length;
  const totalInscripcionesPendientes = registerBusinesss.filter(
    (item) => item.estado === "Pendiente"
  ).length;
  const totalInscripcionesRechazadas = registerBusinesss.filter(
    (item) => item.estado === "Rechazado"
  ).length;

  return (
    <>
      <div className="p-8 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total de inscripciones */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Inscripciones
                </CardTitle>
                <List className="h-4 w-4 text-muted-foreground" /> {/* Ícono */}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalInscripciones}</div>
                <p className="text-xs text-muted-foreground">
                  Total de inscripciones registradas
                </p>
              </CardContent>
            </Card>

            {/* Inscripciones pendientes */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Inscripciones Pendientes
                </CardTitle>
                <Clock className="h-4 w-4 text-yellow-500" /> {/* Ícono */}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {totalInscripcionesPendientes}
                </div>
                <p className="text-xs text-muted-foreground">
                  Inscripciones en estado pendiente
                </p>
              </CardContent>
            </Card>

            {/* Inscripciones aprobadas */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Inscripciones Aprobadas
                </CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" /> {/* Ícono */}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {totalInscripcionesAprobadas}
                </div>
                <p className="text-xs text-muted-foreground">
                  Inscripciones que han sido aprobadas
                </p>
              </CardContent>
            </Card>

            {/* Inscripciones rechazadas */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Inscripciones Rechazadas
                </CardTitle>
                <XCircle className="h-4 w-4 text-red-500" /> {/* Ícono */}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {totalInscripcionesRechazadas}
                </div>
                <p className="text-xs text-muted-foreground">
                  Inscripciones que han sido rechazadas
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <TotalRegistros registros={registerBusinesss} />

            <PorModalidad registros={registerBusinesss} />

            <PorPlan registros={registerBusinesss} />
          </div>

          <RegistrosPorDia registros={registerBusinesss} />
        </div>

        {/*    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-semibold mb-2">Total Registrations</h2>
          <p className="text-4xl font-bold">1,234</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">245</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approved</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">879</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rejected</CardTitle>
              <UserMinus className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">110</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Avg. Registration
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$350</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Raised
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$431,900</div>
            </CardContent>
          </Card>
        </div> */}

        {/*         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle>Registration Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-around">
                <div
                  className="w-1/3 bg-blue-500 h-[71%]"
                  title="Approved: 71%"
                ></div>
                <div
                  className="w-1/3 bg-yellow-500 h-[20%]"
                  title="Pending: 20%"
                ></div>
                <div
                  className="w-1/3 bg-red-500 h-[9%]"
                  title="Rejected: 9%"
                ></div>
              </div>
              <div className="flex justify-around mt-2 text-sm">
                <span>Approved</span>
                <span>Pending</span>
                <span>Rejected</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Registration by Country</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-around">
                <div
                  className="w-1/5 bg-green-500 h-[80%]"
                  title="USA: 400"
                ></div>
                <div
                  className="w-1/5 bg-blue-500 h-[60%]"
                  title="UK: 300"
                ></div>
                <div
                  className="w-1/5 bg-yellow-500 h-[40%]"
                  title="Germany: 200"
                ></div>
                <div
                  className="w-1/5 bg-red-500 h-[30%]"
                  title="France: 150"
                ></div>
                <div
                  className="w-1/5 bg-purple-500 h-[20%]"
                  title="Others: 100"
                ></div>
              </div>
              <div className="flex justify-around mt-2 text-sm">
                <span>USA</span>
                <span>UK</span>
                <span>Germany</span>
                <span>France</span>
                <span>Others</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Registration Evolution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end">
              <div
                className="flex-1 bg-blue-500 h-[20%]"
                title="Week 1: 100"
              ></div>
              <div
                className="flex-1 bg-blue-500 h-[40%]"
                title="Week 2: 200"
              ></div>
              <div
                className="flex-1 bg-blue-500 h-[60%]"
                title="Week 3: 300"
              ></div>
              <div
                className="flex-1 bg-blue-500 h-[80%]"
                title="Week 4: 400"
              ></div>
              <div
                className="flex-1 bg-blue-500 h-[90%]"
                title="Week 5: 450"
              ></div>
            </div>
            <div className="flex justify-between mt-2 text-sm">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
              <span>Week 5</span>
            </div>
          </CardContent>
        </Card>

    
        <Card>
          <CardHeader>
            <CardTitle>Participation Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold mb-2">In-Person</h3>
                <p className="text-2xl font-bold">823 (67%)</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Virtual</h3>
                <p className="text-2xl font-bold">411 (33%)</p>
              </div>
            </div>
          </CardContent>
        </Card> */}
      </div>
    </>
  );
}

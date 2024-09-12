import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Clock, Edit, X } from "lucide-react";
import { RegisterBusiness } from "@/modules/register-business/data/schema";
import { Link } from "react-router-dom";

type Props = {
  registerBusiness: RegisterBusiness;
};

export const RegisterState: React.FC<Props> = ({ registerBusiness }) => {
  return (
    <Card className="w-full mx-auto">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">Estado Registro</CardTitle>

        {(() => {
          switch (registerBusiness.estado) {
            case "Aprobado":
              return (
                <Badge
                  variant="outline"
                  className="bg-green-100 text-green-800"
                >
                  Aprobado
                </Badge>
              );
            case "Rechazado":
              return (
                <Badge variant="outline" className="bg-red-100 text-red-800">
                  Rechazado
                </Badge>
              );
            default:
              return (
                <Badge
                  variant="outline"
                  className="bg-yellow-100 text-yellow-800"
                >
                  Pendiente
                </Badge>
              );
          }
        })()}
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-4 mb-4">
          {(() => {
            switch (registerBusiness.estado) {
              case "Aprobado":
                return <Check className="h-10 w-10 text-green-500" />;
              case "Rechazado":
                return <X className="h-10 w-10 text-red-500" />;
              default:
                return <Clock className="h-10 w-10 text-yellow-500" />;
            }
          })()}
          {/*   {(() => {
            switch (registerBusiness.estado) {
              case "Aprobado":
                return <Badge variant="outline">Aprobado</Badge>;
              case "Rechazado":
                return <Badge variant="outline">Rechazado</Badge>;
              default:
                return <Badge variant="outline">Pendiente</Badge>;
            }
          })()} */}

          <div>
            <p className="text-sm font-medium leading-none">
              {registerBusiness.estado}
            </p>

            {(() => {
              switch (registerBusiness.estado) {
                case "Aprobado":
                  return (
                    <p className="text-sm text-muted-foreground">
                      Tu registro ha sido aprobado
                    </p>
                  );
                case "Rechazado":
                  return (
                    <>
                      <p className="text-sm text-muted-foreground">
                        Tu registro ha sido rechazado
                      </p>
                    </>
                  );
                default:
                  return (
                    <p className="text-sm text-muted-foreground">
                      Tu registro esta siendo procesado, por favor se paciente.
                    </p>
                  );
              }
            })()}
          </div>
        </div>

        {registerBusiness.estado === "Rechazado" && (
          <p className="text-sm text-muted-foreground mb-4">
            {registerBusiness.motivo}
          </p>
        )}

        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="font-medium">Empresa</dt>
            <dd>{registerBusiness.nombreEmpresa}</dd>
          </div>
          <div>
            <dt className="font-medium">Fecha Inscripción</dt>
            <dd>May 15, 2023</dd>
          </div>
          <div>
            <dt className="font-medium">Nit</dt>
            <dd>{registerBusiness.nit}</dd>
          </div>
          <div>
            <dt className="font-medium">Representante</dt>
            <dd>{registerBusiness.nombreRepresentante}</dd>
          </div>
        </dl>
      </CardContent>
      <CardFooter>
        <div className="w-full">
          {(() => {
            switch (registerBusiness.estado) {
              case "Aprobado":
                return (
                  <p className="mb-4">
                    Pronto nos contactaremos contigo para darte mas informacion.
                    Puedes contactarnos si tienes alguna duda.
                  </p>
                );
              case "Rechazado":
                return (
                  <p className="mb-4">
                    * Puedes editar la informacion y corregir la informacion
                    proporcionada
                  </p>
                );
              default:
                return (
                  <p className="mb-4">
                    * Puedes editar la informacion mientras este pendiente
                  </p>
                );
            }
          })()}

          {registerBusiness.estado !== "Aprobado" && (
            <Link to={`/registro-empresa/edit/${registerBusiness.id}`}>
              <Button variant="outline" className="w-full">
                Editar Informacion <Edit size={20} className="ml-2" />
              </Button>
            </Link>
          )}
        </div>
      </CardFooter>
    </Card>
  );
};

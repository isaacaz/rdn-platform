import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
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
        <Badge variant="outline" className="bg-yellow-100 text-yellow-800">
          Pendiente
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-4 mb-4">
          <Clock className="h-10 w-10 text-yellow-500" />
          <div>
            <p className="text-sm font-medium leading-none">Pendiente</p>
            <p className="text-sm text-muted-foreground">
              Tu registro esta siendo procesado, por favor se paciente.
            </p>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="font-medium">Empresa</dt>
            <dd>{registerBusiness.nombreEmpresa}</dd>
          </div>
          <div>
            <dt className="font-medium">Fecha</dt>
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
          <p className="mb-4">
            * Puedes editar la informacion mientras este pendiente
          </p>
          <Link to={`/registro-empresa/edit/${registerBusiness.id}`}>
            <Button variant="outline" className="w-full">
              Editar Informacion
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
};

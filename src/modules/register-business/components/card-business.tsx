import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ExternalLink, Phone, Mail, Globe, File } from "lucide-react";
import { RegisterBusiness } from "../data/schema";

type Props = {
  register: RegisterBusiness;
};

export const CardBusiness: React.FC<Props> = ({ register }) => {
  return (
    <div className="space-y-6">
      <section>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Representante</p>
            <p className="font-medium">{register.nombreRepresentante}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">
              Nombre de la Empresa
            </p>
            <p className="font-medium">{register.nombreEmpresa}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Lugar de Residencia</p>
            <p className="font-medium">{register.lugarResidenciaEmpresa}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">País</p>
            <p className="font-medium">{register.pais}</p>
          </div>
          <div className="col-span-2">
            <p className="text-sm text-muted-foreground">Dirección</p>
            <p className="font-medium">{register.direccion}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">NIT</p>
            <p className="font-medium">{register.nit}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Teléfono</p>
            <p className="font-medium flex items-center">
              <Phone className="w-4 h-4 mr-1" />
              {register.telefonoEmpresa}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Correo Electrónico</p>
            <a
              href={`mailto:${register.emailEmpresa}`}
              className="font-medium flex items-center"
            >
              <Mail className="w-4 h-4 mr-1" />
              {register.emailEmpresa}
            </a>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Página Web</p>
            <a
              className="font-medium flex items-center"
              href={register.paginaWeb}
              target="_blank"
              rel="noreferrer"
            >
              <Globe className="w-4 h-4 mr-1" />
              {register.paginaWeb} <ExternalLink className="w-4 h-4 ml-1" />
            </a>
          </div>
          <div className="col-span-2">
            <p className="text-sm text-muted-foreground">Actividad/Rubro</p>
            <p className="font-medium">{register.actividadRubro}</p>
          </div>
        </div>
      </section>

      <Separator />

      <section>
        <h2 className="text-xl font-semibold mb-2">
          Detalles del Participante
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Nombre</p>
            <p className="font-medium">{register.nombreParticipante}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">CI</p>
            <p className="font-medium">{register.ci}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Cargo</p>
            <p className="font-medium">{register.cargoParticipante}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">
              Modalidad de Participación
            </p>
            <p className="font-medium">{register.modalidadParticipacion}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Teléfono</p>
            <p className="font-medium flex items-center">
              <Phone className="w-4 h-4 mr-1" />
              {register.telefonoParticipante}
            </p>
          </div>
        </div>
      </section>

      <Separator />

      <section>
        <h2 className="text-xl font-semibold mb-2">Oferta y Demanda</h2>
        <div className="space-y-2">
          <div>
            <p className="text-sm text-muted-foreground">Oferta</p>
            <p className="font-medium">{register.ofertaProductos}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Demanda</p>
            <p className="font-medium">{register.demandaProductos}</p>
          </div>
        </div>
      </section>

      <Separator />

      <section>
        <h2 className="text-xl font-semibold mb-2">Detalles de Facturación</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Razón Social</p>
            <p className="font-medium">{register.facturacion?.razonSocial}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Número de Documento</p>
            <p className="font-medium">{register.facturacion?.nroDocumento}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Complemento</p>
            <p className="font-medium">{register.facturacion?.complemento}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Tipo de Documento</p>
            <p className="font-medium">{register.facturacion?.tipoDocumento}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Correo Electrónico</p>
            <p className="font-medium flex items-center">
              <Mail className="w-4 h-4 mr-1" />{" "}
              {/* Asegúrate de tener el ícono Mail o reemplázalo por el ícono adecuado */}
              {register.facturacion?.correo}
            </p>
          </div>
        </div>
      </section>

      <Separator />

      <section>
        <h2 className="text-xl font-semibold mb-2">Estado de la Inscripción</h2>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Estado</p>
            <Badge
              variant={
                register.estado === "Aprobado"
                  ? "success"
                  : register.estado === "Pendiente"
                  ? "warning"
                  : "destructive"
              }
            >
              {register.estado}
            </Badge>
          </div>

          <div>
            {register.resource?.mimeType?.includes("image") ? (
              <img src={register.resource?.url} alt="Imagen Recibo" />
            ) : (
              <a
                href={register.resource?.url}
                rel="noreferrer"
                target="_blank"
                className="border rounded-xl size-40 grid place-items-center"
              >
                <File className="size-16" />
                <span className="text-xs text-center">
                  {register.resource?.name}
                </span>
              </a>
            )}

            <Button
              variant="link"
              className="p-0 h-auto font-medium"
              onClick={() => {
                window.open(register.resource?.url || "", "_blank");
              }}
            >
              Ver Comprobante <ExternalLink className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

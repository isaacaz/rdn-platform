import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { RegisterBusiness, registerBusinessSchema } from "../data/schema";
import {
  useRegisterBusinessCreate,
  useRegisterBusinessUpdate,
} from "../hooks/use-register-business-mutation";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useUploadFile } from "@/hooks/use-upload-file";
import { FileUploader } from "@/components/ui/file-uploader";
import { UploadedFilesCard } from "@/components/custom/uploaded-files-card";
import { confirm } from "@/modules/shared/components/confirm";
import { useResourceDelete } from "@/modules/resources/hooks/use-resources.mutations";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/modules/auth/hooks/use-auth";
import { useAppStore } from "@/store/use-app-store";
import { plans } from "@/modules/planes/data/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SubjectFormProps {
  initialData?: RegisterBusiness | null;
  onSubmitRedirect?: string;
}

export const FormRegisterBussiness: React.FC<SubjectFormProps> = ({
  initialData: initial,
  onSubmitRedirect = "/",
}) => {
  const registerBusinessCreate = useRegisterBusinessCreate();
  const registerBusinessUpdate = useRegisterBusinessUpdate();
  const resourceDeleteMutation = useResourceDelete();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const { selectedPlan } = useAppStore();

  const currentPlan = plans.find((plan) => plan.slug === selectedPlan);

  const [step, setStep] = useState("empresa");

  const [initialData, setInitialData] = useState(initial);

  const initialDataId =
    initialData && "id" in initialData ? initialData.id : null;

  const defaultValues = initialData
    ? initialData
    : ({
        nombreEmpresa: "",
        nombreRepresentante: "",
        lugarResidenciaEmpresa: "",
        pais: "",
        direccion: "",
        nit: "",
        telefonoEmpresa: "",
        emailEmpresa: "",
        paginaWeb: "",
        actividadRubro: "",
        nombreParticipante: "",
        ci: "",
        cargoParticipante: "",
        telefonoParticipante: "",
        ofertaProductos: "",
        demandaProductos: "",
        idUser: isAdmin ? "" : user.email,
        tipoUsuario: isAdmin ? "ADMINISTRADOR" : "EMPRESA",
        estado: "Pendiente",
        plan: currentPlan?.title,
        monto: currentPlan?.price,
        facturacion: {
          razonSocial: "",
          nroDocumento: "",
          complemento: "",
          tipoDocumento: "NIT",
          correo: "",
        },
      } as const);

  const form = useForm<RegisterBusiness>({
    resolver: zodResolver(
      registerBusinessSchema.omit(initialDataId ? {} : { id: true })
    ),
    defaultValues,
    mode: "all",
  });

  const { uploadFiles, progresses, uploadedFiles, isUploading } = useUploadFile(
    {
      clearOnCompleted: true,
      onCompleted: (images) => {
        if (!images.length) return;
        form.setValue("idResource", images[0].id);
      },
    }
  );

  const allFilesUpload = initialData?.resource
    ? [initialData.resource, ...uploadedFiles]
    : uploadedFiles;

  const onDeleteImage = async (id: string) => {
    const bodyConfirm = {
      description: "¿Estás seguro de que deseas eliminar este archivo?",
    };

    if (await confirm(bodyConfirm)) {
      await resourceDeleteMutation.mutateAsync(id);
      await registerBusinessUpdate.mutateAsync({
        id: initialData?.id || "",
        idResource: "",
      });

      form.setValue("idResource", "");

      if (initialData?.resource) {
        setInitialData(() => ({
          ...initialData,
          resource: undefined,
        }));
      }
    }
  };

  const onSubmit = async (values: z.infer<typeof registerBusinessSchema>) => {
    try {
      if (initialData) {
        await registerBusinessUpdate.mutateAsync({
          id: initialData.id || "",
          ...values,
          estado: "Pendiente",
        });
      } else {
        await registerBusinessCreate.mutateAsync(values);
      }
      onSubmitRedirect && navigate(onSubmitRedirect);
    } catch (error: any) {
      console.log(error);
    }
  };

  const nextStep = () => {
    if (step === "empresa") {
      setStep("participante");
      return;
    }
    if (step === "participante") {
      setStep("facturacion");
      return;
    }

    form.handleSubmit(onSubmit)();
  };

  useEffect(() => {
    if (currentPlan) {
      form.setValue("plan", currentPlan.title);
      form.setValue("monto", currentPlan.price);
    }
  }, [currentPlan]);

  useEffect(() => {
    const email = form.watch("emailEmpresa");
    if (isAdmin && email) {
      form.setValue("idUser", email);
    }
  }, [isAdmin, form.watch("emailEmpresa")]);

  return (
    <>
      <Form {...form}>
        <form
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8"
        >
          <Tabs value={step} onValueChange={setStep}>
            <TabsList className="grid w-full grid-cols-3 sticky top-4">
              <TabsTrigger value="empresa">Empresa</TabsTrigger>
              <TabsTrigger value="participante">Participante</TabsTrigger>
              <TabsTrigger value="facturacion">Facturación</TabsTrigger>
            </TabsList>

            <TabsContent value="empresa" className="space-y-6">
              <FormField
                control={form.control}
                name="nombreEmpresa"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre de la empresa</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nombreRepresentante"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Nombre del representante legal/gerente
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lugarResidenciaEmpresa"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lugar de residencia de la empresa</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pais"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>País</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="direccion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dirección</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nit</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="telefonoEmpresa"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Teléfono</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="" {...field} />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="emailEmpresa"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>E-Mail</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription>
                      {!isAdmin
                        ? ""
                        : "Este email será utilizado para que la empresa pueda acceder a la plataforma. y la inscripción de la empresa se asociará a este email. (Google,Microsoft,Apple). Asegúrese de que sea una dirección válida y de acceso frecuente."}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="paginaWeb"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Página web</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription>
                      Puede ser una página web de cualquier tipo, como un perfil
                      de redes sociales o un sitio corporativo.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="actividadRubro"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Actividad/Rubro</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ofertaProductos"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Oferta de productos y/o servicios</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="demandaProductos"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Demanda de productos y/o servicios</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </TabsContent>

            <TabsContent value="participante" className="space-y-6">
              <FormField
                control={form.control}
                name="nombreParticipante"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre del participante</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ci"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ci</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cargoParticipante"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cargo del participante</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="telefonoParticipante"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefono Participante</FormLabel>
                    <FormControl>
                      <Input
                        placeholder=""
                        {...field}
                        disabled={registerBusinessCreate.isPending}
                      />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="modalidadParticipacion"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Modalidad de Participación</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Virtual" />
                          </FormControl>
                          <FormLabel className="font-normal">Virtual</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Presencial" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Presencial
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />
            </TabsContent>

            <TabsContent value="facturacion" className="space-y-6">
              <FormField
                control={form.control}
                name="facturacion.razonSocial"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Razón Social</FormLabel>
                    <FormControl>
                      <Input placeholder="" {...field} />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="facturacion.nroDocumento"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Documento</FormLabel>
                      <FormControl>
                        <Input placeholder="" {...field} />
                      </FormControl>
                      <FormDescription></FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="facturacion.complemento"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Complemento</FormLabel>
                      <FormControl>
                        <Input placeholder="" {...field} />
                      </FormControl>
                      <FormDescription></FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="facturacion.tipoDocumento"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Documento</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="CI">CI</SelectItem>
                        <SelectItem value="NIT">NIT</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="facturacion.correo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Correo</FormLabel>
                    <FormControl>
                      <Input placeholder="" {...field} />
                    </FormControl>
                    <FormDescription></FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="idResource"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Comprobante de pago</FormLabel>
                    <FormControl>
                      <>
                        <FileUploader
                          //@ts-ignore
                          accept={{
                            "image/*": [],
                            "application/pdf": [],
                          }}
                          maxFiles={1}
                          maxSize={4 * 1024 * 1024}
                          progresses={progresses}
                          onUpload={uploadFiles}
                          disabled={isUploading}
                        />
                      </>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {allFilesUpload.length > 0 && (
                <UploadedFilesCard
                  uploadedFiles={allFilesUpload}
                  onDeleteImage={onDeleteImage}
                />
              )}
            </TabsContent>
          </Tabs>

          <div className="sticky bottom-0 py-2 bg-white">
            <Button
              type="button"
              className="w-full"
              disabled={registerBusinessCreate.isPending}
              onClick={nextStep}
            >
              {step === "empresa" || step === "participante"
                ? "Siguiente"
                : "Guardar"}
            </Button>
          </div>
        </form>
      </Form>
    </>
  );
};

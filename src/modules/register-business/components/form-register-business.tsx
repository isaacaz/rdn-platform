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
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/modules/auth/hooks/use-auth";

interface SubjectFormProps {
  initialData?: RegisterBusiness | null;
}

export const FormRegisterBussiness: React.FC<SubjectFormProps> = ({
  initialData: initial,
}) => {
  const registerBusinessCreate = useRegisterBusinessCreate();
  const registerBusinessUpdate = useRegisterBusinessUpdate();
  const resourceDeleteMutation = useResourceDelete();
  const navigate = useNavigate();
  const { user } = useAuth();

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
        idUser: user.uid,
        estado: "Pendiente",
      } as const);

  const form = useForm<z.infer<typeof registerBusinessSchema>>({
    resolver: zodResolver(
      registerBusinessSchema.omit(initialDataId ? {} : { id: true })
    ),
    defaultValues,
  });

  console.log(form.formState.errors);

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
    console.log("🚀 ~ onSubmit ~ values:", values);
    try {
      if (initialData) {
        await registerBusinessUpdate.mutateAsync({
          id: initialData.id || "",
          ...values,
        });
      } else {
        await registerBusinessCreate.mutateAsync(values);
      }
      navigate("/");
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <>
      <Form {...form}>
        <form
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8"
        >
          <Tabs defaultValue="empresa">
            <TabsList className="grid w-full grid-cols-3 sticky top-4">
              <TabsTrigger value="empresa">Empresa</TabsTrigger>
              <TabsTrigger value="participante">Participante</TabsTrigger>
              <TabsTrigger value="info">Otro</TabsTrigger>
            </TabsList>

            <TabsContent value="empresa" className="space-y-6">
              <FormField
                control={form.control}
                name="nombreEmpresa"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre Empresa</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Placeholder"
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
                      Nombre del Representante Legal/Gerente
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Placeholder"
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
                    <FormLabel>Lugar de Residencia de la Empresa</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Placeholder"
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
                    <FormLabel>Pais</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Placeholder"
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
                    <FormLabel>Direccion</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Placeholder"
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
                        placeholder="Placeholder"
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
                    <FormLabel>Telefono Empresa</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Placeholder"
                        {...field}
                      />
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
                    <FormLabel>Email Empresa</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Placeholder"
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
                name="paginaWeb"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pagina Web</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Placeholder"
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
                name="actividadRubro"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Actividad/Rubro</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Placeholder"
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
                    <FormLabel>Nombre Participante</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Placeholder"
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
                        placeholder="Placeholder"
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
                    <FormLabel>Cargo del Participante</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Placeholder"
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
                        placeholder="Placeholder"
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
                    <FormLabel>Modalidad de Participacion</FormLabel>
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
                          <FormLabel className="font-normal">virtual</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Presencial" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            presencial
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormDescription>Description</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </TabsContent>
            <TabsContent value="info" className="space-y-6">
              <FormField
                control={form.control}
                name="ofertaProductos"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Oferta de Productos y/o Servicios</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Placeholder"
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
                    <FormLabel>Demanda Productos y/o Servicios</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Placeholder"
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
                name="idResource" // TODO: Cambiar por el nombre del campo
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Comprobante de Pago</FormLabel>
                    <FormControl>
                      <>
                        <FileUploader
                          accept={{}}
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
              type="submit"
              className="w-full"
              disabled={registerBusinessCreate.isPending}
            >
              Enviar
            </Button>
          </div>
        </form>
      </Form>
    </>
  );
};

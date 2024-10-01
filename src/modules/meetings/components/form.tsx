import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CalendarIcon, Check, ChevronsUpDown } from "lucide-react";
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
import { Separator } from "@/components/ui/separator";
import { Heading } from "@/components/ui/heading";
import {
  type Meeting,
  type MeetingWithoutId,
  meetingSchema,
} from "../data/schema";

import { useNavigate } from "react-router-dom";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
  useMeetingCreate,
  useMeetingUpdate,
} from "../hooks/use-meeting-mutations";
import { AutosizeTextarea } from "@/components/ui/autosize-textarea";
import { CalendarSelect } from "./calendar-select";
import { useEffect, useState } from "react";
import { addDays, format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { es } from "date-fns/locale";
import { Textarea } from "@/components/ui/textarea";
import { useRegisterBusinesss } from "@/modules/register-business/hooks/use-register-business";
import { DevTool } from "@hookform/devtools";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuthStore } from "@/store/use-auth-store";
import { useAppStore } from "@/store/use-app-store";
import toast from "react-hot-toast";
import { Badge } from "@/components/ui/badge";
import { variantStatus } from "../data/variant-status";

interface MeetingFormProps {
  initialData?: Meeting | MeetingWithoutId | null;
}

export const MeetingForm: React.FC<MeetingFormProps> = ({ initialData }) => {
  const navigate = useNavigate();
  const { getIsAdmin } = useAuthStore();
  const { currentInscription } = useAppStore();

  const isAdmin = getIsAdmin();

  const meetingCreateMutation = useMeetingCreate();
  const meetingUpdateMutation = useMeetingUpdate();

  const businessQuery = useRegisterBusinesss({
    where: [
      {
        field: "estado",
        operator: "==",
        value: "Aprobado",
      },
    ],
  });

  const business =
    businessQuery.data?.filter((e) => e.id !== currentInscription?.id) || [];

  const getInitialTime = () => {
    if (initialData) {
      const date = initialData.fecha;
      const hours = date.getHours().toString().padStart(2, "0");
      const minutes = date.getMinutes().toString().padStart(2, "0");
      return `${hours}:${minutes}`;
    }

    return "16:00";
  };
  const getInitialDate = () => {
    if (initialData) {
      return initialData.fecha;
    }

    return new Date(2024, 9, 16, 16, 0, 0);
  };

  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState<string>(getInitialTime());
  const [date, setDate] = useState<Date | null>(getInitialDate());

  const title = initialData ? "Editar reunión" : "Agendar reunión";
  const description = initialData
    ? "Modifica los detalles de una reunión previamente agendada. Asegúrate de proporcionar la información correcta para garantizar una comunicación efectiva."
    : "Utiliza este formulario para agendar reuniones con otras empresas en la Rueda de Negocios. Completa todos los campos necesarios, selecciona la fecha y hora deseadas, y proporciona información relevante para facilitar el intercambio de ideas y oportunidades de negocio.";

  const action = initialData ? "Guardar Cambios" : "Crear";

  const defaultValues = initialData
    ? initialData
    : ({
        empresaSolicitante: !isAdmin ? currentInscription?.nombreEmpresa : "",
        idEmpresaSolicitante: !isAdmin ? currentInscription?.id : "",
        isNotEmpresaSolicitanteEnLista: false,
        empresaObjetivo: "",
        idEmpresaObjetivo: "",
        isNotEmpresaObjetivoEnLista: false,
        fecha: new Date(2024, 9, 16, 16, 0, 0),
        solicitadoPor: !isAdmin ? "EMPRESA" : "ADMINISTRADOR",
        estado: "Pendiente",
        motivo: "",
        notas: "",
        turnoEmpresa: 1,
      } as const);

  const form = useForm<Meeting>({
    resolver: zodResolver(
      meetingSchema.omit(initialData && "id" in initialData ? {} : { id: true })
    ),
    defaultValues,
  });

  const onSubmit = async (data: Meeting) => {
    const [selectedHour, selectedMinute] = time.split(":").map(Number);

    if (!date) {
      toast.error("Selecciona una fecha valida.");
      return;
    }

    if (date.getDate() === 16) {
      if (
        selectedHour < 16 ||
        (selectedHour === 19 && selectedMinute > 0) ||
        selectedHour > 19
      ) {
        form.setError("fecha", {
          message: "La hora debe estar entre 16:00 y 19:00 el 16 de octubre.",
        });

        toast.error("La hora debe estar entre 16:00 y 19:00 el 16 de octubre.");
        return;
      }
    }

    if (date.getDate() === 17) {
      if (
        selectedHour < 8 ||
        (selectedHour === 19 && selectedMinute > 0) ||
        selectedHour > 19
      ) {
        form.setError("fecha", {
          message: "La hora debe estar entre 08:00 y 19:00 el 17 de octubre.",
        });
        toast.error("La hora debe estar entre 08:00 y 19:00 el 17 de octubre.");
        return;
      }
    }

    if (initialData) {
      await meetingUpdateMutation.mutateAsync({
        ...data,
        estado: "Pendiente",
      });
    } else {
      const id = await meetingCreateMutation.mutateAsync(data);
    }

    navigate("/reuniones");
  };

  /*   useEffect(() => {
    
  }, [form.watch("empresaSolicitante")]) */
  const CheckForm1 = () => {
    return null;
  };

  const CheckForm2 = () => {
    return null;
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <Heading title={title} description={description} />
      </div>

      {!!initialData?.motivo && (
        <Badge
          /* @ts-ignore */
          variant={variantStatus[initialData?.estado || "Pendiente"]}
          className="w-full rounded-md p-4"
        >
          {initialData?.motivo}
        </Badge>
      )}
      <Separator />
      {/*   <DevTool control={form.control} placement="bottom-right" /> */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {isAdmin ? (
            <>
              {!form.watch("isNotEmpresaSolicitanteEnLista") ? (
                <FormField
                  control={form.control}
                  name="empresaSolicitante"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Empresa Solicitante</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              role="combobox"
                              className={cn(
                                "w-full justify-between",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value
                                ? business.find(
                                    (busines) =>
                                      busines.nombreEmpresa === field.value
                                  )?.nombreEmpresa
                                : "Selecciona una Empresa"}
                              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-full max-w-none p-0"
                          align="start"
                        >
                          <Command>
                            <CommandInput placeholder="Buscar..." />
                            <CommandList>
                              <CommandEmpty>Sin seleccionar.</CommandEmpty>
                              <CommandGroup>
                                {business.map((busines) => (
                                  <CommandItem
                                    value={busines.nombreEmpresa}
                                    key={busines.id}
                                    onSelect={() => {
                                      form.setValue(
                                        "empresaSolicitante",
                                        busines.nombreEmpresa
                                      );

                                      form.setValue(
                                        "idEmpresaSolicitante",
                                        busines.id || ""
                                      );
                                    }}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        busines.id === field.value
                                          ? "opacity-100"
                                          : "opacity-0"
                                      )}
                                    />
                                    {busines.nombreEmpresa}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>

                      <CheckForm2 />

                      <FormMessage />
                    </FormItem>
                  )}
                />
              ) : (
                <FormField
                  control={form.control}
                  name="empresaSolicitante"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Empresa Solicitante</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Escribe el nombre de la empresa"
                          {...field}
                        />
                      </FormControl>
                      <CheckForm2 />
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </>
          ) : (
            <FormField
              control={form.control}
              name="empresaSolicitante"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Empresa Solicitante</FormLabel>
                  <div className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent cursor-not-allowed opacity-70">
                    {field.value}
                  </div>
                  <FormDescription></FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {!form.watch("isNotEmpresaObjetivoEnLista") ? (
            <FormField
              control={form.control}
              name="empresaObjetivo"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Empresa Objetivo</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          role="combobox"
                          className={cn(
                            "w-full justify-between",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value
                            ? business.find(
                                (busines) =>
                                  busines.nombreEmpresa === field.value
                              )?.nombreEmpresa
                            : "Selecciona una Empresa"}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-full max-w-none p-0"
                      align="start"
                    >
                      <Command>
                        <CommandInput placeholder="Buscar..." />
                        <CommandList>
                          <CommandEmpty>Sin seleccionar.</CommandEmpty>
                          <CommandGroup>
                            {business.map((busines) => (
                              <CommandItem
                                value={busines.nombreEmpresa}
                                key={busines.id}
                                onSelect={() => {
                                  form.setValue(
                                    "empresaObjetivo",
                                    busines.nombreEmpresa
                                  );

                                  form.setValue(
                                    "idEmpresaObjetivo",
                                    busines.id || ""
                                  );
                                }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    busines.id === field.value
                                      ? "opacity-100"
                                      : "opacity-0"
                                  )}
                                />
                                {busines.nombreEmpresa}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>

                  <CheckForm1 />

                  <FormMessage />
                </FormItem>
              )}
            />
          ) : (
            <FormField
              control={form.control}
              name="empresaObjetivo"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Empresa Objetivo</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Escribe el nombre de la empresa"
                      {...field}
                    />
                  </FormControl>
                  <CheckForm1 />
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <div className="flex w-full gap-4">
            <FormField
              control={form.control}
              name="fecha"
              render={({ field }) => (
                <FormItem className="flex flex-col w-full">
                  <FormLabel>Fecha</FormLabel>

                  <Select
                    onValueChange={(e) => {
                      let newDate = new Date(2024, 9, 16);
                      if (e === "17") {
                        newDate = new Date(2024, 9, 17);
                      }

                      if (time) {
                        const [hours, minutes] = time.split(":");

                        newDate.setHours(
                          Number.parseInt(hours),
                          Number.parseInt(minutes)
                        );
                      }

                      field.onChange(newDate);
                      setDate(newDate);
                    }}
                    defaultValue={getInitialDate().getDate().toString()}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona el día de la reunión" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="16">16 de octubre del 2024</SelectItem>
                      <SelectItem value="17">17 de octubre del 2024</SelectItem>
                    </SelectContent>
                  </Select>

                  <FormDescription>
                    Selecciona una fecha y una hora
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="fecha"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Hora</FormLabel>
                  <FormControl>
                    <Select
                      defaultValue={time}
                      onValueChange={(e) => {
                        setTime(e);
                        if (date) {
                          const [hours, minutes] = e.split(":");
                          const newDate = new Date(date.getTime());
                          newDate.setHours(
                            Number.parseInt(hours),
                            Number.parseInt(minutes)
                          );

                          setDate(newDate);
                          field.onChange(newDate);
                        }
                      }}
                    >
                      <SelectTrigger className="font-normal focus:ring-0 w-[120px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <ScrollArea className="h-[15rem]">
                          {date &&
                            (date.getDate() === 16 ? (
                              Array.from({ length: 13 }).map((_, i) => {
                                const hour = 16 + Math.floor(i / 4);
                                const minute = (i % 4) * 15;
                                return (
                                  <SelectItem
                                    key={i}
                                    value={`${hour
                                      .toString()
                                      .padStart(2, "0")}:${minute
                                      .toString()
                                      .padStart(2, "0")}`}
                                  >
                                    {hour.toString().padStart(2, "0")}:
                                    {minute.toString().padStart(2, "0")}
                                  </SelectItem>
                                );
                              })
                            ) : date.getDate() === 17 ? (
                              Array.from({ length: 45 }).map((_, i) => {
                                const hour = Math.floor(i / 4) + 8;
                                const minute = (i % 4) * 15;
                                return (
                                  <SelectItem
                                    key={i}
                                    value={`${hour
                                      .toString()
                                      .padStart(2, "0")}:${minute
                                      .toString()
                                      .padStart(2, "0")}`}
                                  >
                                    {hour.toString().padStart(2, "0")}:
                                    {minute.toString().padStart(2, "0")}
                                  </SelectItem>
                                );
                              })
                            ) : (
                              <SelectItem value="">
                                Sin horarios disponibles
                              </SelectItem>
                            ))}
                        </ScrollArea>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  {/*  <FormMessage /> */}
                </FormItem>
              )}
            />
          </div>

          {/*  <FormField
            control={form.control}
            name="solicitadoPor"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Solicitado Por</FormLabel>
                <FormControl>
                  <Input placeholder="" {...field} />
                </FormControl>
                <FormDescription></FormDescription>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          {/* <FormField
            control={form.control}
            name="estado"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Estado</FormLabel>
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
                    <SelectItem value="Pendiente">Pendiente</SelectItem>
                    <SelectItem value="Aceptada">Aceptada</SelectItem>
                    <SelectItem value="Rechazada">Rechazada</SelectItem>
                    <SelectItem value="Cancelada">Cancelada</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription></FormDescription>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          {/* <FormField
            control={form.control}
            name="motivo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Motivo</FormLabel>
                <FormControl>
                  <Input placeholder="" {...field} />
                </FormControl>
                <FormDescription></FormDescription>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          <FormField
            control={form.control}
            name="notas"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nota Adicional (Opcional)</FormLabel>
                <FormControl>
                  <Textarea placeholder="" {...field} />
                </FormControl>
                <FormDescription></FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full">
            Solicitar
          </Button>
        </form>
      </Form>
    </>
  );
};

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plan } from "@/modules/planes/data/model";
import { Check, Download } from "lucide-react";

type Props = {
  plan: Plan;
};

export const PaymentDisplay: React.FC<Props> = ({ plan }) => {
  const { title, price } = plan;
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          {title}
        </CardTitle>
        <CardDescription className="text-center">Bs {price}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <ol className="list-decimal pl-6 space-y-2">
          <li>
            Antes de completar el formulario, asegúrese de realizar el pago
            correspondiente. El monto a pagar es Bs {price}.
          </li>
          <li>Una vez realizado el pago, obtenga su comprobante.</li>
          <li>
            A continuación, confirme su inscripción, complete el formulario
            proporcionado y suba el comprobante de pago.
          </li>
        </ol>
        <div className="flex justify-center">
          <img
            src="https://blog.ifixgadgets.ng/wp-content/uploads/2022/12/QR_code_for_mobile_English_Wikipedia.svg_.png"
            alt="QR Code for payment"
            className="w-48 h-48 object-cover"
          />
        </div>
      </CardContent>
      <CardFooter>
        <div className="w-full space-y-2">
          <Button className="w-full" variant={"outline"}>
            <a
              href="https://blog.ifixgadgets.ng/wp-content/uploads/2022/12/QR_code_for_mobile_English_Wikipedia.svg_.png"
              download
              target="_blank"
              rel="noreferrer"
              className="flex gap-2 items-center"
            >
              Descargar Comprobante <Download size={20} />
            </a>
          </Button>
          <Button className="w-full">Confirmar Registro</Button>
        </div>
      </CardFooter>
    </Card>
  );
};

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Plan } from "@/modules/planes/data/model";
import { Check, Download } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
  plan: Plan;
} & React.HtmlHTMLAttributes<HTMLDivElement>;

export const PaymentDisplay: React.FC<Props> = (props) => {
  const { plan, className, ...rest } = props;
  const { title, price } = plan;
  return (
    <Card {...rest} className={cn(["w-full mx-auto", className])}>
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
            A continuación, confirme el pago y suba el comprobante en el
            formulario proporcionado.
          </li>
        </ol>
        <div className="flex justify-center">
          <img
            src="https://blog.ifixgadgets.ng/wp-content/uploads/2022/12/QR_code_for_mobile_English_Wikipedia.svg_.png"
            alt="QR Code for payment"
            className="w-48 h-full object-cover"
          />
        </div>
      </CardContent>
      <CardFooter>
        <div className="w-full space-y-1 flex flex-col gap-1">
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

          <Link to="/registro-empresa">
            <Button className="w-full">Confirmar Pago</Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
};

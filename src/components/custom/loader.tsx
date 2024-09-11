import { cn } from "@/lib/utils";
import React from "react";

type Props = {
  fullScreen?: boolean;
};
const Loader: React.FC<Props> = ({ fullScreen }) => {
  return (
    <div className={cn(["grid place-items-center", fullScreen && "h-svh"])}>
      <span className="loader  "></span>
    </div>
  );
};

export default Loader;

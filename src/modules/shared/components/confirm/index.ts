import Confirmation, { Props as ConfimationProps } from "./confirmation";

import { createConfirmation } from "react-confirm";

const defaultConfirmation = createConfirmation(Confirmation);

export function confirm(options: ConfimationProps = {}) {
  return defaultConfirmation(options);
}

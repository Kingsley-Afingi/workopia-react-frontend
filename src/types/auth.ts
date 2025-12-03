
import type { inputType } from "../components/customInput";

export interface InputProps {
  id: number;
  name: string;
  type: inputType;
  placeholder: string;
  // options?:string[]
}

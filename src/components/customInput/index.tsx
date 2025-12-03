/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import{ useController, type Control } from "react-hook-form";
import { PasswordButton } from "../PasswordButton";

interface CustomInputProps {
  type: inputType;
  name: string;
  placeholder: string;
  className?: string;
  label?: string;
  control: Control<any>;
  required: Boolean
  error?:string
  
}
export type inputType = "text" | "password" | "textarea" | "email" | "input" | "role";


const CustomInput = ({
  type,
  name,
  placeholder,
  className,
  label,
  control,
  required
}:CustomInputProps) => {
  const [showPassword, setShowPassword] = useState(true);
  const {field, fieldState} = useController({
    control,
    name,
    defaultValue:""
  })

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };
  return (
    <div className="space-y-2">
      {label && <label>{label} {required && <span className="text-red-600">*</span>}</label>}

      {type === "textarea" ? (
        <textarea
          placeholder={placeholder}
          className={`w-full px-4 py-2 border  rounded border-gray-300 focus:border-blue-900 transition-all ease-in-out duration-300 focus:outline-none ${className}`}
          {...field}
        />
      ) : (
        <div className="relative w-full">
          <input
            type={showPassword ? "text" : type}
            placeholder={placeholder}
            className={`w-full px-4 py-2 border rounded border-gray-300 focus:border-blue-900 transition-all ease-in-out duration-300 focus:outline-none ${className}`}
            {...field}
          />
          {type === "password" && (
            <PasswordButton
              handleTogglePassword={handleTogglePassword}
              showPassword={showPassword}
            />
          )}
        </div>
      )}

      {fieldState.error && (
        <p className="text-red-500 text-sm">{fieldState.error.message}</p>
      )}

    </div>
  );
};
export default CustomInput;



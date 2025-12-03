
import type { ReactNode } from "react";

const CustomButton = ({ children, type, className }: CustomButtonProps) => {
  return (
    <button
      type={type || "submit"}
      className={`w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded focus:outline-none ${className}`}
    >
      {children}
    </button>
  );
};

export default CustomButton;

interface CustomButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  type?: "submit" | "reset" | "button";
  className?: string;
}

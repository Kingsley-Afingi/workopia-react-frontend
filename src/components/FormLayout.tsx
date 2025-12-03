import type { ReactNode } from "react";
import { Link } from "react-router";

const FormLayout = ({
  children,
  title,
  link,
  content,
  linkText,
}: FormLayoutProps) => {
  return (
    <div className="flex justify-center items-center mt-20">
      <div className="bg-white p-8 rounded-lg shadow-md w-full md:w-[500px] mx-auto">
        <h2 className="text-4xl text-center font-bold mb-4">{title}</h2>
        {children}
        {content && link && linkText && (
          <p className="mt-4 text-gray-500">
            {content}
            <Link className="text-blue-900 mx-2" to={link}>
              {linkText}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default FormLayout;
interface FormLayoutProps {
  children: ReactNode;
  title: string;
  content?: string;
  link?: string;
  linkText?: string;
}

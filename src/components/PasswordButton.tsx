import { FiEye, FiEyeOff } from "react-icons/fi";

export const PasswordButton = ({handleTogglePassword,showPassword,}: PasswordButtonProps) => {
  return (
    <button
      type="button"
      onClick={handleTogglePassword}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 focus:outline-none"
    >
      {showPassword ? (
        <FiEyeOff className="text-gray-500" />
      ) : (
        <FiEye className="text-gray-500" />
      )}
    </button>
  );
};
interface PasswordButtonProps {
  handleTogglePassword: () => void;
  showPassword: boolean;
}

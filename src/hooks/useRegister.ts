import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterFormData } from "../Schema/authSchema";
import axiosInstance from "./axiosInstance";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export const useRegister = () => {
  const navigate = useNavigate()
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
    const response = await axiosInstance.post("/auth/register",data)

      if (response.data.success) {
        toast.success("Account created successfully!");
        reset();
        navigate("/auth/login")
      } else {
        toast.error(response.data.message || "Something went wrong");
      }
    } catch (error: any) {
      console.error("Registration error:", error);
      alert(error.response?.data?.message || "Failed to register");
    }
  };

  return { handleSubmit, control, errors, onSubmit };
};

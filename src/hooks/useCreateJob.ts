import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axiosInstance from "./axiosInstance";
import toast from "react-hot-toast";
import { createJobSchema, type CreateJobFormData } from "../Schema/createJobSchema";
import { useNavigate } from "react-router";

export const useCreatejob = () => {
  const navigate= useNavigate()
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<CreateJobFormData>({
    resolver: zodResolver(createJobSchema),
  });

  const onSubmit = async (data: CreateJobFormData) => {
    try {
    const response = await axiosInstance.post("/jobs",data)

      if (response.data.success) {
        toast.success("job created successfully!");
        reset();
        navigate("/")
      } else {
        toast.error(response.data.message || "Something went wrong");
      }
    } catch (error:any) {
      console.error("job  error:", error);
      alert(error.response?.data?.message || "Failed to create job");
    }
  };

  return { handleSubmit, control, errors, onSubmit };
};

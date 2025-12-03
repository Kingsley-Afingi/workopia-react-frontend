import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import{ loginSchema, type LoginFormData } from "../Schema/authSchema";
import axiosInstance from "./axiosInstance";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export const useLogin = () => {
  const navigate = useNavigate()
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data:LoginFormData) =>{
    try{
        const res = await axiosInstance.post("/auth/login",data)
        if(res.data.success){
            toast.success("login successfully",{
              duration:1500
            })
            reset()
            navigate("/")
        }else{
            alert(res.data.message ||"error something went wrong")
        }


    }catch(error:any){
        console.error("error login in",error)
        toast.error(error.response?.data?.message || "fail to login")
    }

  }
  return { handleSubmit, control, errors, onSubmit };
};
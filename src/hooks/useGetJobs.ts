import { useQuery } from "@tanstack/react-query"
import axiosInstance from "./axiosInstance"
import type { JobType } from "../constant/jobs"

export const useGetJobs =()=>{
   const {data, isError,isLoading}= useQuery<JobType[]>({
    queryKey:["jobs"],
    queryFn: async()=>{
        const res = await axiosInstance.get("/jobs")
        return res.data.data
    }
   })

   
   return{
    data,
    isError,
    isLoading
   }
}


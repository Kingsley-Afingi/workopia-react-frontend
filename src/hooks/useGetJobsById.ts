import { useQuery } from "@tanstack/react-query"
import type{ JobType } from "../constant/jobs"
import axiosInstance from "./axiosInstance"

export const useGetJobsById = (id:string | undefined)=>{
    const {data,isError, isLoading} = useQuery<JobType>({
        queryKey:["job",id],
        enabled: !!id ,
        queryFn: async ()=>{
            const res = await axiosInstance.get(`/jobs/${id}`)
            console.log("response", res.data)
            return res.data.data
        }

    })
    return{
        data,
        isError,
        isLoading
    } 
}
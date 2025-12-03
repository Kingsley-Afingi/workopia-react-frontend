import { useQuery } from "@tanstack/react-query"
import axiosInstance from "./axiosInstance"

export const useSearchJobs = (title:string, state:string)=>{
    return useQuery({
        queryKey:["search-jobs",title,state],
        queryFn:  async ()=>{
            const res = await axiosInstance.get("/jobs",{
                params:{title,state}
            })
            return res.data.data
        }, 
        enabled:false
    })
}
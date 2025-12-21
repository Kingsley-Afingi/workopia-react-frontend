// import { FaSearch } from "react-icons/fa";
// import CustomButton from "../components/customButton";
// import CustomInput from "../components/customInput";
// import { searchLists } from "../constant/searchJob";
// import { searchJobShema, type searchJobForm } from "../Schema/seachJobSchema";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";

// const Seach = () => {
//   const className = "bg-white";
//   const {  handleSubmit,control  } = useForm<searchJobForm>({
//     defaultValues: {
//       keywords: "",
//       location: "",
//     },
//     resolver: zodResolver(searchJobShema),
//   });

//   const onSubmit = (data: searchJobForm) => {
//     // Handle form submission
//     console.log("Form submitted", data);
//   };
//   return (
//     <form
//       className=" md:mx-auto flex md:gap-1 gap-2 justify-center md:flex-row flex-col md:p-0 p-3"
//       onSubmit={handleSubmit(onSubmit)}
//     >
//       {searchLists.map((item, index) => (
//         <CustomInput
//           key={index}
//           type={"text"}
//           name={item.name}
//           placeholder={item.placeholder}
//           className={className}
//           control={control}
//           required={true}
//         />
//       ))}

//       <CustomButton
//         className={`md:w-auto flex items-center gap-1 justify-center`}
//       >
//         <FaSearch /> Search
//       </CustomButton>
//     </form>
//   );
// };

// export default Seach;

import { useForm } from "react-hook-form";
import { FaSearch } from "react-icons/fa";
import { useSearchJobs } from "../hooks/useSearchJobs";
import { useEffect, useState } from "react";
import CustomInput from "../components/customInput";
import CustomButton from "../components/customButton";

interface SearchJobsProps{
  setSearchedJobs? :any
}
const SearchJobs = ({ setSearchedJobs }:SearchJobsProps) => {
  
  const { control, handleSubmit } = useForm({
    defaultValues: {
      title: "",
      state: "",
    },
  });

  // search values
  const [title, setTitle] = useState("");
  const [state, setState] = useState("");

  // React Query API
  const { data, refetch, isFetching } = useSearchJobs(title, state);

  // update parent when data changes
  useEffect(() => {
    if (data) {
      setSearchedJobs(data);
    }
  }, [data]);

  // when form is submitted
  const onSubmit = async (values:any) => {
    setTitle(values.title);
    setState(values.state);

    const r = await refetch();

  // ❗ If no search result → clear search
  if (!r.data || r.data.length === 0) {
    setSearchedJobs(null); // show all jobs
  };
  
  // reset();
};

  return (
    <form
  onSubmit={handleSubmit(onSubmit)}
  className="
    flex flex-col gap-3 p-3
    sm:flex-row sm:items-center sm:justify-center
    w-full
  "
>
  <div className="w-full sm:w-64">
    <CustomInput
      name="title"
      type="text"
      placeholder="Search by job title..."
      control={control}
      required={false}
      className="bg-white w-full"
    />
  </div>

  <div className="w-full sm:w-48">
    <CustomInput
      name="state"
      type="text"
      placeholder="State (e.g. Lagos)"
      control={control}
      required={false}
      className="bg-white w-full"
    />
  </div>

  <CustomButton
    className="
      w-full sm:w-auto
      flex items-center justify-center gap-2
      bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md transition duration-300
      px-4 py-2 rounded
    "
  >
    <FaSearch />
    {isFetching ? "Searching..." : "Search"}
  </CustomButton>
</form>

  );
};

export default SearchJobs;

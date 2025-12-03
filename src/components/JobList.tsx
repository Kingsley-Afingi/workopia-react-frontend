
import JobCard from "./Jobcard";
import { useGetJobs } from "../hooks/useGetJobs";
import type { JobType } from "../constant/jobs";

const JobLists = ({searchedJobs}:any) => {
  const { data: jobs, isError, isLoading } = useGetJobs();


  const displayJobs = searchedJobs || jobs; // If searching, show searched results

  return (
    <section>

      {isError && <p className="text-red-500">Error loading job list</p>}
      {isLoading && <p className="text-blue-500">Loading...</p>}

      <div className="container mx-auto p-4 mt-4">
        {displayJobs?.length === 0 && (
          <p className="text-center text-gray-500 text-lg mt-10">
            ❌ No such jobs Entry . Try another search.
          </p>
        )}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {displayJobs?.map((job:JobType) => (
            <JobCard key={job.id} job={job} />
          ))}
        </section>
      </div>
    </section>
  );
};

export default JobLists;

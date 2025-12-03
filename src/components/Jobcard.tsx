import { Link } from "react-router";
import type { JobType } from "../constant/jobs";

interface JobCardProps{
  job:JobType
}
const JobCard= ({job}:JobCardProps) => {
  return (
    <div className="rounded-lg shadow-md bg-white">
      <div>
        <img src={job?.image} alt="" />
      </div>
      <div className="p-4">
        <h2 className="text-xl font-semibold">{job.title}</h2>
        <p className="text-gray-700 text-lg mt-2">{job.description}</p>
        <ul className="my-4 bg-gray-100 p-4 rounded">
          <li className="mb-2">
            <strong>Salary:</strong> ${job.salary}
          </li>
          <li className="mb-2">
            <strong>Location:</strong>
            <span className="font-sm">
              {` ${job.address} ${job.city}, ${job.state}`}
            </span>
            <span className="text-xs bg-blue-500 text-white rounded-full px-2 py-1 ml-2">
              Local
            </span>
          </li>
          <li className="mb-2 capitalize">
            <strong>Tags:</strong> {job.tags.join(", ")}
          </li>
        </ul>
        <Link
          to={`/jobs/${job.id}`}
          className="block w-full text-center px-5 py-2.5 shadow-sm rounded border text-base font-medium text-indigo-700 bg-indigo-100 hover:bg-indigo-200"
        >
          Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;



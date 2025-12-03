
import CustomButton from "../components/customButton";
import CustomInput from "../components/customInput";
import { jobInfo, jobInfo2 } from "../constant/createJob";
import { useCreatejob } from "../hooks/useCreateJob";
import BottomBanner from "../layout/BottomBanner";
import type { CreateJobFormData } from "../Schema/createJobSchema";

const CreateJob = () => {
  
  const { handleSubmit, onSubmit, control, errors } = useCreatejob()
  return (
    <>
      <section className="flex justify-center items-center mt-20">
        <div className="bg-white p-8 rounded-lg shadow-md w-full md:w-[600px] mx-6">
          <h2 className="text-4xl text-center font-bold mb-4">Job Listing</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-500">
              Job Info
            </h2>
            {jobInfo?.map((item, index) => (
              <CustomInput
                key={index}
                name={item.name}
                type={item.type}
                placeholder={item.placeholder}
                control={control}
                required={true}
                error={errors[item.name as keyof CreateJobFormData]?.message}
              />
            ))}

            <h2 className="text-2xl font-bold mb-6 text-center text-gray-500">
              Company Info & Location
            </h2>
            {jobInfo2?.map((item, index) => (
              <CustomInput
                key={index}
                name={item.name}
                type={item.type}
                placeholder={item.placeholder}
                control={control}
                required={true}
                error={errors[item.name as keyof CreateJobFormData]?.message}
              />
            ))}

            <CustomButton
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 my-3 rounded focus:outline-none"
            >
              Save
            </CustomButton>
            <a
              href="/"
              className="block text-center w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded focus:outline-none"
            >
              Cancel
            </a>
          </form>
        </div>
      </section>
      <BottomBanner />
    </>
  );
};

export default CreateJob;

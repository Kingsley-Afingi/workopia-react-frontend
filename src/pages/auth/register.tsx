import { useRegister } from "../../hooks/useRegister";
import { signUpInputLists } from "../../constant/auth";
import CustomInput from "../../components/customInput";
import CustomButton from "../../components/customButton";
import FormLayout from "../../components/FormLayout";
import type { RegisterFormData } from "../../Schema/authSchema";
import { Controller } from "react-hook-form";

const RegisterPage = () => {
  const { handleSubmit, errors, control, onSubmit } = useRegister();

  return (
    <FormLayout
      title="Register"
      content="Already have an account?"
      link="/auth/login"
      linkText="Login"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {signUpInputLists.map((input) => (
          <CustomInput
            key={input.id}
            type={input.type}
            name={input.name}
            placeholder={input.placeholder}
            control={control}
            required={true}
            error={errors[input.name as keyof RegisterFormData]?.message ?? ""}
          />
        ))}
        <Controller
          name="role"
          control={control}
          render={({ field }) => (
            <div>
              <select
                {...field}
                className="w-full px-4 py-2 border rounded border-gray-300 focus:border-blue-900"
              >
                <option value="">Select Role</option>
                <option value="employer">Employer</option>
                <option value="jobseeker">Job Seeker</option>
              </select>

              {errors.role && (
                <span className="text-red-500">{errors.role.message}</span>
              )}
            </div>
          )}
        />

        <CustomButton>Register</CustomButton>
      </form>
    </FormLayout>
  );
};

export default RegisterPage;


import CustomInput from "../../components/customInput";
import CustomButton from "../../components/customButton";
import FormLayout from "../../components/FormLayout";
import { loginInputLists } from "../../constant/auth";
import type { LoginFormData } from "../../Schema/authSchema";
import { useLogin } from "../../hooks/useLogin";

const LoginPage = () => {
  const { handleSubmit, errors, control, onSubmit } = useLogin();

  return (
    <FormLayout
      title="Login"
      content="Don't have an account ?"
      link="/auth/Register"
      linkText="Register"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {loginInputLists.map((input) => (
          <CustomInput
            key={input.id}
            type={input.type}
            name={input.name}
            placeholder={input.placeholder}
            control={control}
            required={true}
            error={errors[input.name as keyof LoginFormData]?.message ?? ""}
          />
        ))}
        <CustomButton className="cursor-pointer">Login</CustomButton>
      </form>
    </FormLayout>
  );
};

export default LoginPage;

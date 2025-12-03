
import type { InputProps } from "../types/auth";

export const loginInputLists: InputProps[] = [
  {
    id: 1,
    name: "email",
    type: "email",
    placeholder: "Enter Your Email",
  },
  {
    id: 2,
    name: "password",
    type: "password",
    placeholder: "Enter Your Password",
  },
];

export const signUpInputLists: InputProps[] = [
  {
    id: 1,
    name: "name",
    type: "text",
    placeholder: "Enter Your Name",
  },
  {
    id: 2,
    name: "email",
    type: "email",
    placeholder: "Enter Your Email",
  },
  {
    id: 3,
    name: "city",
    type: "text",
    placeholder: "Enter Your City",
  },
  {
    id: 4,
    name: "state",
    type: "text",
    placeholder: "Enter Your State",
  },
  {
    id: 5,
    name: "password",
    type: "password",
    placeholder: "Enter Your Password",
  },
  {
    id: 6,
    name: "confirm_password",
    type: "password",
    placeholder: "Enter Your Confirm Password",
  },
//   {
//   id: 7,
//   name: "role",
//   type: "select",
//   placeholder: "Select Role",
//   options: ["employer", "jobseeker"]
// }
];

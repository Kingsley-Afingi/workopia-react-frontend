import type { createJobType } from "../types/createJobType";

const jobInfo: createJobType[] = [
  {
    name: "title",
    type: "text",
    placeholder: "Job Title",
  },
  {
    name: "description",
    type: "textarea",
    placeholder: "Job Description",
  },
  {
    name: "salary",
    type: "text",
    placeholder: "Annual Salary",
  },
  {
    name: "requirements",
    type: "textarea",
    placeholder: "Job Requirements",
  },
  {
    name: "benefits",
    type: "textarea",
    placeholder: "Job Benefits",
  },
  {
    name: "tags",
    type: "text",
    placeholder: "Job Tags (comma separated)",
  },
];

const jobInfo2: createJobType[] = [
  {
    name: "company",
    type: "text",
    placeholder: "Job Company",
  },
  {
    name: "address",
    type: "text",
    placeholder: "Job Address",
  },
  {
    name: "city",
    type: "text",
    placeholder: "Job City",
  },
  {
    name: "state",
    type: "text",
    placeholder: "Job State",
  },
  {
    name: "phone",
    type: "text",
    placeholder: "Job Phone",
  },
  {
    name: "email",
    type: "text",
    placeholder: "Job Email",
  },
];

export { jobInfo, jobInfo2 };

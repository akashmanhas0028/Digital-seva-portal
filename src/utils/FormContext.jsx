import { createContext, useContext, useState } from "react";

const initialFormState = {
  fullName: "",
  email: "",
  phone: "",
  dob: "",
  nationalId: "",
  applicationType: "identity",
  department: "Public Services",
  otherService: "",
  address: "",
  alternateAddress: "",
  pincode: "",
  country: "India",
  notes: "",
  document: null,
  submissionId: "",
};

const initialStatusState = {
  current: "Draft",
  history: [{ label: "Draft", date: new Date().toLocaleDateString() }],
};

const FormContext = createContext(null);

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState(initialFormState);
  const [status, setStatus] = useState(initialStatusState);

  const updateForm = (changes) => {
    setFormData((previous) => ({ ...previous, ...changes }));
  };

  const submitForm = (submissionId) => {
    setStatus((previous) => ({
      current: "Submitted",
      history: [
        ...previous.history,
        { label: "Submitted", date: new Date().toLocaleDateString() },
      ],
    }));
    setFormData((previous) => ({ ...previous, submissionId }));
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setStatus(initialStatusState);
  };

  return (
    <FormContext.Provider
      value={{ formData, updateForm, submitForm, resetForm, status }}
    >
      {children}
    </FormContext.Provider>
  );
};

export const useFormData = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormData must be used inside a FormProvider");
  }
  return context;
};

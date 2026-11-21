const requiredMessages: { [key: string]: string } = {
  full_name: "Name is required",
  phone: "Phone is required",
  email: "Email is required",
  status: "Status is required",
  name: "Name is required", //For property type form
  role: "Role is required",
  title: "Title is required",
  address: "Address is required",
  area_sqm: "Area is required",
  bedrooms: "Bedrooms is required",
  password: "Password is requird",
  amount: "Amount is required",
  stage: "Stage is required",
  type: "Type is required",
  property_type_id: "Type is required",
  scheduled_at: "Scheduled date and time is required",
};
export const validate = ({
  fieldName,
  value,
}: {
  fieldName: string;
  value: string;
}) => {
  const errorMessage = "";
  const phonePattern = /^\+?\d{7,15}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (value.trim() === "") {
    return requiredMessages[fieldName] || "";
  }
  if (fieldName === "email") {
    return emailPattern.test(value) ? "" : "Please enter a valid email address";
  }
  if (fieldName === "phone") {
    return phonePattern.test(value) ? "" : "Please enter a valid phone number";
  }
  if (fieldName === "password") {
    return value.length >= 6 ? "" : "Password must be at least 6 characters";
  }
  if (fieldName === "area_sqm") {
    return Number(value) > 0 ? "" : "Area must be greater than 0";
  }
  if (fieldName === "bedrooms") {
    const n = Number(value);
    return Number.isInteger(n) && n >= 0
      ? ""
      : "Bedrooms must be a whole number (0 or more)";
  }
  if (fieldName === "price") {
    return Number(value) >= 0 ? "" : "Price must be 0 or more";
  }
  return errorMessage;
};

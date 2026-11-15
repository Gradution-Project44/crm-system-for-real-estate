import { useState } from "react";
import { Button } from "../UI/button";
import {  DialogFooter, } from "../UI/dialog";
import { Input } from "../UI/input";
import { Label } from "../UI/label";
import { validate } from "@/lib/validation";
import type { Field } from "@/lib/formFields";



interface EntityFormProps {
  fields: Field[];
  onClose: () => void;
  onSaved: () => void;
  onSubmit: (values: Record<string, string>) => Promise<void>;
}

const EntityForm = ({ onClose, onSaved, fields,onSubmit }: EntityFormProps) => {
  
const emptyValues: Record<string, string> = {};
fields.forEach((field) => {
    emptyValues[field.name] = "";
});
  const [formData, setFormData] = useState<Record<string, string>>(emptyValues);
  const [errors, setErrors] = useState<Record<string, string>>(emptyValues);
//Handle save event to validate all fields and set errors if any
  const handleSave = async () => {
    const newErrors: Record<string, string> = {};

    fields.forEach((field) => {
      const error = validate({ fieldName: field.name, value: formData[field.name] });
      if (error) {
        newErrors[field.name] = error;
    }
});

setErrors(newErrors);
if (Object.keys(newErrors).length > 0) return;
/**/
 try {
    await onSubmit(formData);
    onSaved();
    onClose();

  } 
  catch (error) {
    console.error("Error adding client:", error);
  }
  };

 
  //Handle change event to update form data and validate the field
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validate({ fieldName: name, value }),
      }));
    }
  };
///Handle blur event to validate the field when it loses focus
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setErrors((prevErrors) => ({
      ...prevErrors,
      [e.target.name]: validate({ fieldName: e.target.name, value: e.target.value }),
    }));
  };
////Rendering the input fields based on their type (text, select, textarea)
const renderInput = (field: Field) => {
  if (field.type === "select") {
    return (
      <select
        id={field.name}
        name={field.name}
        value={formData[field.name]}
        onChange={handleChange}
        onBlur={handleBlur}
        className="border border-gray-300 rounded-md p-2 px-3 focus:outline-none"
      >
        <option value="">Select {field.label.toLowerCase()}</option>
        {field.options?.map((option) => (
          <option key={option} value={option} className="bg-background text-foreground">
            {option}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === "textarea") {
    return (
      <textarea
        id={field.name}
        name={field.name}
        value={formData[field.name]}
        onChange={handleChange}
        onBlur={handleBlur}
        className="border border-gray-300 rounded-md p-2 px-3 focus:outline-none"
      />
    );
  }

  return (
    <Input
      id={field.name}
      name={field.name}
      value={formData[field.name]}
      onChange={handleChange}
      onBlur={handleBlur}
      type={field.type === "number" ? "number" : "text"}
    />
  );
};
  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        {fields.map((field) => (
          <div key={field.name} className="grid gap-1">
            <Label htmlFor={field.name}>{field.label}</Label>
            {renderInput(field)}
            {errors[field.name] && <p className="text-sm text-red-500">{errors[field.name]}</p>}
          </div>
        ))}
      </div>

      <DialogFooter>
        <Button variant="brand-outline" size="md" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="brand" size="md" onClick={handleSave}>
          Save
        </Button>
      </DialogFooter>
    </div>
  );
};

export default EntityForm;
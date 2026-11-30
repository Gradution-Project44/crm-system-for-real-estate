import { useState } from "react";
import { Button } from "../UI/button";
import { DialogFooter } from "../UI/dialog";
import { Input } from "../UI/input";
import { Label } from "../UI/label";
import { validate } from "@/validation";
import type { Field } from "@/lib/formFields";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ImageUploader from "./ImageUploader";
import SearchableSelect from "./SearchableSelect";

const nativeFieldClass =
  "w-full rounded-[10px] border border-[#E4DED3] bg-white px-3.5 py-2.5 pr-2.5 " +
  "text-sm text-[#15302D] outline-none cursor-pointer transition-all duration-200 " +
  "hover:border-[#cfc7b8] " +
  "focus-visible:border-[#0B4F4A]/45 focus-visible:ring-4 focus-visible:ring-[#f4a20b]/20 " +
  "disabled:cursor-not-allowed disabled:opacity-50 dark:[color-scheme:dark]";

const parseImages = (value: string): string[] => {
  try {
    return JSON.parse(value || "[]");
  } catch {
    return [];
  }
};

interface EntityFormProps {
  fields: Field[];
  onClose: () => void;
  onSaved: () => void;
  onSubmit: (values: Record<string, string>) => Promise<void>;
  initialValues?: Record<string, string>;
}

const EntityForm = ({
  onClose,
  onSaved,
  fields,
  onSubmit,
  initialValues,
}: EntityFormProps) => {
  const emptyValues: Record<string, string> = {};
  fields.forEach((field) => {
    emptyValues[field.name] = "";
  });
  const [formData, setFormData] = useState<Record<string, string>>({
    ...emptyValues,
    ...initialValues,
  });
  const [errors, setErrors] = useState<Record<string, string>>(emptyValues);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = Math.max(...fields.map((field) => field.step ?? 1));
  const visibleFields = fields.filter(
    (field) => (field.step ?? 1) === currentStep,
  );
  const fullWidthFields = ["description", "notes", "images"];
  const searchableFields = ["client_id", "property_id"];

  //Handle save event to validate all fields and set errors if any
  const handleSave = async () => {
    const newErrors: Record<string, string> = {};

    fields.forEach((field) => {
      if (field.type === "images") return;

      const error = validate({
        fieldName: field.name,
        value: formData[field.name],
      });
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
    } catch (error) {
      console.error("Error adding client:", error);
    }
  };

  //Handle change event to update form data and validate the field
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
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
    e: React.FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setErrors((prevErrors) => ({
      ...prevErrors,
      [e.target.name]: validate({
        fieldName: e.target.name,
        value: e.target.value,
      }),
    }));
  };

  const handleNext = () => {
    const stepErrors: Record<string, string> = {};
    visibleFields.forEach((field) => {
      if (field.type === "images") return;

      stepErrors[field.name] = validate({
        fieldName: field.name,
        value: formData[field.name],
      });
    });

    setErrors((prev) => ({ ...prev, ...stepErrors }));

    const hasError = Object.values(stepErrors).some(Boolean);
    if (hasError) return;

    setCurrentStep((step) => step + 1);
  };

  const handleBack = () => setCurrentStep((step) => step - 1);

  ///Rendering the input fields based on their type (text, select, textarea)
  const renderInput = (field: Field) => {
    if (field.type === "images") {
      return (
        <ImageUploader
          value={parseImages(formData[field.name])}
          onChange={(urls) =>
            setFormData((prev) => ({
              ...prev,
              [field.name]: JSON.stringify(urls),
            }))
          }
        />
      );
    }

    if (field.type === "select" && searchableFields.includes(field.name)) {
      return (
        <SearchableSelect
          id={field.name}
          value={formData[field.name]}
          options={(field.options ?? []).map((option) =>
            typeof option === "string"
              ? { value: option, label: option }
              : option,
          )}
          placeholder={`Select ${field.label.toLowerCase()}`}
          className={nativeFieldClass}
          onChange={(value) => {
            setFormData((prev) => ({ ...prev, [field.name]: value }));
            if (errors[field.name]) {
              setErrors((prev) => ({
                ...prev,
                [field.name]: validate({ fieldName: field.name, value }),
              }));
            }
          }}
        />
      );
    }

    if (field.type === "select") {
      return (
        <select
          id={field.name}
          name={field.name}
          value={formData[field.name]}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`${nativeFieldClass} form-select`}
        >
          <option value="">Select {field.label.toLowerCase()}</option>
          {field.options?.map((option) => {
            const value = typeof option === "string" ? option : option.value;
            const label = typeof option === "string" ? option : option.label;

            return (
              <option key={value} value={value}>
                {label}
              </option>
            );
          })}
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
          className={nativeFieldClass}
        />
      );
    }

    return (
      <Input
        id={field.name}
        name={field.name}
        type={
          field.type === "date" ||
          field.type === "datetime-local" ||
          field.type === "number" ||
          field.type === "password"
            ? field.type
            : "text"
        }
        value={formData[field.name]}
        onChange={handleChange}
        onBlur={handleBlur}
      />
    );
  };
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {visibleFields.map((field) => (
          <div
            key={field.name}
            className={`grid gap-1 content-start ${
              fullWidthFields.includes(field.name) ? "sm:col-span-2" : ""
            }`}
          >
            <Label htmlFor={field.name}>{field.label}</Label>
            {renderInput(field)}
            {errors[field.name] && (
              <p className="text-sm text-red-500">{errors[field.name]}</p>
            )}
          </div>
        ))}
      </div>

      <DialogFooter className="border-t-[#cfc7b8]">
        {currentStep > 1 ? (
          <Button variant="brand-outline" size="md" onClick={handleBack}>
            <ArrowLeft />
          </Button>
        ) : (
          <Button variant="brand-outline" size="md" onClick={onClose}>
            Cancel
          </Button>
        )}
        {currentStep < totalSteps ? (
          <Button variant="brand" size="md" onClick={handleNext}>
            <ArrowRight />
          </Button>
        ) : (
          <Button variant="brand" size="md" onClick={handleSave}>
            Save
          </Button>
        )}
      </DialogFooter>
    </div>
  );
};

export default EntityForm;

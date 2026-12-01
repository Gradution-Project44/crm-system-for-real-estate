import { type Field } from "@/lib/formFields";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../UI/dialog";
import EntityForm from "./EntityForm";

interface EntityFormCardProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
  title: string;
  fields: Field[];
  formError?: string;
  onSubmit: (values: Record<string, string>) => Promise<void>;
  initialValues?: Record<string, string>;
}
const EntityFormCard = ({
  isOpen,
  onOpenChange,
  onSaved,
  title,
  fields,
  onSubmit,
  formError,
  initialValues,
}: EntityFormCardProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl 2xl:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            <span className="font-semibold text-2xl text-[#0B4F4A]">
              {title}
            </span>
          </DialogTitle>
        </DialogHeader>
        {formError && <p className="text-sm text-red-600">{formError}</p>}
        <EntityForm
          onClose={() => onOpenChange(false)}
          onSaved={onSaved}
          fields={fields}
          onSubmit={onSubmit}
          initialValues={initialValues}
        />
      </DialogContent>
    </Dialog>
  );
};

export default EntityFormCard;

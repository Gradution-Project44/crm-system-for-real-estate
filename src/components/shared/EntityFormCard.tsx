import { type Field } from "@/lib/formFields";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../UI/dialog";
import EntityForm from "./EntityForm";

interface EntityFormCardProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
  title: string;
  fields: Field[];
  onSubmit: (values: Record<string, string>) => Promise<void>;
}
const EntityFormCard = ({
  isOpen,
  onOpenChange,
  onSaved,
  title,
  fields,
  onSubmit,
}: EntityFormCardProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            <span className="font-semibold text-2xl text-[#0B4F4A]">
              {title}
            </span>
          </DialogTitle>
        </DialogHeader>
        <EntityForm
          onClose={() => onOpenChange(false)}
          onSaved={onSaved}
          fields={fields}
          onSubmit={onSubmit}
        />
      </DialogContent>
    </Dialog>
  );
};

export default EntityFormCard;

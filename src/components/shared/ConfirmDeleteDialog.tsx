import { useState } from "react";
import { Button } from "../UI/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../UI/dialog";

interface ConfirmDeleteDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  itemName?: string;
  onConfirm: () => Promise<void>;
}

const ConfirmDeleteDialog = ({
  isOpen,
  onOpenChange,
  title,
  itemName,
  onConfirm,
}: ConfirmDeleteDialogProps) => {
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleOpenChange = (open: boolean) => {
    if (!open) setError(null);
    onOpenChange(open);
  };

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await onConfirm();
      handleOpenChange(false);
    } catch (err) {
      console.error(err);
      setError(
        "Could not delete this item. It may be linked to other records.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            <span className="font-semibold text-2xl text-red-600">{title}</span>
          </DialogTitle>
        </DialogHeader>
        <p className="text-sm text-[#15302D]">
          Are you sure you want to delete "{itemName}"? This action cannot be
          undone.
        </p>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <DialogFooter className="border-t-[#cfc7b8]">
          <Button
            variant="brand-outline"
            size="md"
            onClick={() => handleOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            className="bg-gray-100 text-red-600 hover:bg-gray-200 cursor-pointer"
            size="md"
            onClick={handleConfirm}
            disabled={isDeleting}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDeleteDialog;

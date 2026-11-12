import { useState } from "react";
import { Button } from "../UI/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../UI/dialog";
import { Input } from "../UI/input";
import { Label } from "../UI/label";

const ClientFormCard = ({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (open: boolean) => void }) => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
    });
    const [errors, setErrors] = useState({
        name: "",
        phone: "",
        email: "",
    });
    const handleSave = () => {
        // Validate form data
        const newErrors = {
            name: formData.name.trim() ? "" : "Name is required",
            phone: formData.phone.trim() ? "" : "Phone is required",
            email: formData.email.trim() ? "" : "Email is required",
        };
        setErrors(newErrors);
    }
//Handle open change function to reset form data when dialog is closed
const handleOpenChange = (open: boolean) => {
    onOpenChange(open);
    setErrors({
        name: "",
        phone: "",
        email: "",
    });
    if (!open) {
        setFormData({
            name: "",
            phone: "",
            email: "",
        });
    }
}
  return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Add Client</DialogTitle>
            </DialogHeader>
                <div className="grid gap-4">
                    <div className="grid gap-2">
                     <Label htmlFor="name" >
                        Full Name
                    </Label>
                    <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />    
                     <>{errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}</>
                     </div>

                     <div className="grid gap-2">
                    <Label htmlFor="phone" >
                        Phone
                    </Label>
                    <Input id="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                    <>{errors.phone && <span className="text-red-500 text-sm">{errors.phone}</span>}</>
                     </div>
     
                    <div className="grid gap-2">

                    <Label htmlFor="email" >
                        Email
                    </Label>
                    <Input id="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                    <>{errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}</>
                    </div>
                </div>
        <DialogFooter >
       <Button  variant="brand-outline" size="md" onClick={() => handleOpenChange(false)} >Cancel</Button>
        <Button variant="brand" size="md" onClick={handleSave}>
          Save
        </Button>
        </DialogFooter>      
        </DialogContent>
        </Dialog>
  );
};

export default ClientFormCard;

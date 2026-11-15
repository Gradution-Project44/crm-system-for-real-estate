       const requiredMessages :  { [key: string]: string } = {
            full_name: "Name is required",
            phone: "Phone is required",
            email: "Email is required",
            status: "Status is required",
            name: "Name is required",//For property type form
            role: "Role is required",
        };
        export const validate = ({fieldName, value}: { fieldName: string; value: string }) => {
            const errorMessage = "";
            const phonePattern = /^\+?\d{7,15}$/;
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(value.trim() === "") {
            return requiredMessages[fieldName]  || "";
        }
        if (fieldName === "email"){
            return emailPattern.test(value) ? "" : "Please enter a valid email address";
        }
        if (fieldName === "phone") {
            return phonePattern.test(value) ? "" : "Please enter a valid phone number";
        }
        return errorMessage;
    };

 
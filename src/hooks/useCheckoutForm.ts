import { useState } from "react";
import type { CartItem } from "@/models/CartItem";
import { COURIERS, SHIPPING_FEE, TAX_RATE } from "@/constants";

type FormFields = {
  fullName: string;
  contactNumber: string;
  street: string;
  barangay: string;
  city: string;
  region: string;
  zip: string;
};

export type ValidationErrors = Partial<Record<keyof FormFields, string>>;

const INITIAL_FIELDS: FormFields = {
  fullName: "",
  contactNumber: "",
  street: "",
  barangay: "",
  city: "",
  region: "",
  zip: "",
};

export function useCheckoutForm(
  items: CartItem[],
  totalPrice: number,
  onClose: () => void,
) {
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [courier, setCourier] = useState<string>(COURIERS[0]);
  const [voucher, setVoucher] = useState("");
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: ValidationErrors = {};

    if (!fields.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (fields.fullName.trim().length < 3) {
      newErrors.fullName = "Full name must be at least 3 characters";
    }

    if (!fields.contactNumber.trim()) {
      newErrors.contactNumber = "Contact number is required";
    } else if (!/^[0-9\-+\s()]{7,}$/.test(fields.contactNumber)) {
      newErrors.contactNumber = "Invalid contact number";
    }

    if (!fields.street.trim()) newErrors.street = "Street is required";
    if (!fields.barangay.trim()) newErrors.barangay = "Barangay is required";
    if (!fields.city.trim()) newErrors.city = "City is required";
    if (!fields.region.trim()) newErrors.region = "Region is required";
    if (!fields.zip.trim()) {
      newErrors.zip = "Zip code is required";
    } else if (!/^\d{4,6}$/.test(fields.zip)) {
      newErrors.zip = "Invalid zip code format";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFieldChange = (field: keyof FormFields, value: string) => {
    setFields((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleProceed = async () => {
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      // Simulate API call — known tech debt
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const grandTotal = totalPrice + SHIPPING_FEE + totalPrice * TAX_RATE;

  // Expose items only to satisfy the hook's dependency contract (future API use)
  void items;

  return {
    fields,
    courier,
    setCourier,
    voucher,
    setVoucher,
    errors,
    isSubmitting,
    handleFieldChange,
    handleProceed,
    grandTotal,
  };
}

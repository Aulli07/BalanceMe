import type { Customer, SaleTransaction } from "@/shared/types/domain";
import type {
  FieldErrors,
  UseFormHandleSubmit,
} from "react-hook-form";
import type { EntryFields } from "./entry-fields";

export type FormType = {
  initialCustomers: Customer[];
  initialPurchases: SaleTransaction[];
  errors: FieldErrors<EntryFields>;
  isSubmitting: boolean;
  handleSubmit: UseFormHandleSubmit<EntryFields>;
  validateStep: (
    step: 1 | 2,
  ) => Promise<{ valid: boolean; error?: string }>;
  resetEntryForm: () => void;
  productPrice: string;
  setProductPrice: (value: string) => void;
  amountPaid: string;
  setAmountPaid: (value: string) => void;
  amountRepaid: string;
  setAmountRepaid: (value: string) => void;
  step: 1 | 2 | 3;
  setStep: (step: 1 | 2 | 3) => void;
  customer: Customer | undefined;
  setCustomer: (customer: Customer | undefined) => void;
  entryType: 0 | 1 | 2;
  setEntryType: (entryType: 0 | 1 | 2) => void;
  debtRepaymentMode: 0 | 1;
  setDebtRepaymentMode: React.Dispatch<React.SetStateAction<0 | 1>>;
  selectedPurchases: SaleTransaction[];
  setSelectedPurchases: React.Dispatch<React.SetStateAction<SaleTransaction[]>>;
  description: string;
  setDescription: (value: string) => void;
  dueDate: string;
  setDueDate: React.Dispatch<React.SetStateAction<string>>;
  receipt: File | undefined;
  setReceipt: (value: File | undefined) => void;
  categoryPickerOpen: boolean;
  setCategoryPickerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedTrigger: boolean;
  isSelectedTrigger: React.Dispatch<React.SetStateAction<boolean>>;
};


export type EntryFormOptions = {
  initialCustomer?: Customer;
  initialEntryType?: 0 | 1 | 2;
  initialCustomers?: Customer[];
  initialPurchases?: SaleTransaction[];
};



"use client";

import { useRef, useState } from "react";
import {
  useForm,
  type FieldPath,
  type FieldPathValue,
  useWatch,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Customer } from "@/shared/types/domain";
import { entryFieldsSchema, type EntryFields } from "../types/entry-fields";
import type { EntryFormOptions, FormType } from "../types/entry-type";

const emptyValues: EntryFields = {
  validationStep: 1,
  entryType: 0,
  customerId: "",
  productPrice: "0",
  amountPaid: "0",
  amountRepaid: "0",
  selectedPurchases: [],
  description: "",
  receipt: undefined,
};

export function useEntryForm({
  initialCustomer,
  initialEntryType = 0,
  initialCustomers = [],
  initialPurchases = [],
  initialProductPrice = "0",
  initialAmountPaid = "0",
  initialAmountRepaid = "0",
  initialDescription = "",
  initialSelectedPurchases = [],
  editTransactionId,
}: EntryFormOptions = {}): FormType {
  const [step, setStepState] = useState<1 | 2 | 3>(1);
  const [customer, setCustomerState] = useState<Customer | undefined>(
    initialCustomer,
  );
  const [debtRepaymentMode, setDebtRepaymentMode] = useState<0 | 1>(0);
  const [dueDate, setDueDate] = useState("");
  const [categoryPickerOpen, setCategoryPickerOpen] = useState(false);
  const [selectedTrigger, isSelectedTrigger] = useState(false);
  const attemptedSteps = useRef({ 1: false, 2: false });

  const {
    getFieldState,
    getValues,
    handleSubmit,
    reset,
    setValue,
    trigger,
    control,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<EntryFields>({
    resolver: zodResolver(entryFieldsSchema),
    defaultValues: {
      ...emptyValues,
      entryType: initialEntryType,
      customerId: initialCustomer?.id ?? "",
      productPrice: initialProductPrice,
      amountPaid: initialAmountPaid,
      amountRepaid: initialAmountRepaid,
      description: initialDescription,
      selectedPurchases: initialSelectedPurchases,
    },
  });

  const productPrice = useWatch({ control, name: "productPrice" });
  const amountPaid = useWatch({ control, name: "amountPaid" });
  const amountRepaid = useWatch({ control, name: "amountRepaid" });
  const entryType = useWatch({ control, name: "entryType" });
  const selectedPurchases = useWatch({ control, name: "selectedPurchases" });
  const description = useWatch({ control, name: "description" });
  const receipt = useWatch({ control, name: "receipt" });

  const shouldValidate = () =>
    attemptedSteps.current[getValues("validationStep")] || isSubmitted;

  const setFieldValue = <TFieldName extends FieldPath<EntryFields>>(
    name: TFieldName,
    value: FieldPathValue<EntryFields, TFieldName>,
  ) => {
    setValue(name, value, {
      shouldDirty: true,
      shouldValidate: shouldValidate(),
    });
  };

  const setStep = (nextStep: 1 | 2 | 3) => {
    setStepState(nextStep);
    if (nextStep !== 3) {
      setValue("validationStep", nextStep, { shouldValidate: false });
    }
  };

  const setCustomer = (nextCustomer: Customer | undefined) => {
    setCustomerState(nextCustomer);
    setFieldValue("customerId", nextCustomer?.id ?? "");
  };

  const setSelectedPurchases: FormType["setSelectedPurchases"] = (update) => {
    const current = getValues("selectedPurchases");
    const next = typeof update === "function" ? update(current) : update;
    setFieldValue("selectedPurchases", next);
  };

  const validateStep = async (targetStep: 1 | 2) => {
    attemptedSteps.current[targetStep] = true;
    setValue("validationStep", targetStep, { shouldValidate: false });
    const valid = await trigger();

    const fields: FieldPath<EntryFields>[] =
      targetStep === 1 ? ["customerId"] : ["description", "receipt"];
    if (targetStep === 1 && getValues("entryType") !== 1) {
      fields.push("productPrice", "amountPaid");
    }
    if (targetStep === 1 && getValues("entryType") !== 0) {
      fields.push("selectedPurchases", "amountRepaid");
    }

    const error = fields
      .map((field) => getFieldState(field).error?.message)
      .find(Boolean);
    return { valid, error };
  };

  const resetEntryForm = () => {
    reset(emptyValues);
    setStepState(1);
    setCustomerState(undefined);
    setDebtRepaymentMode(0);
    setDueDate("");
    setCategoryPickerOpen(false);
    isSelectedTrigger(false);
    attemptedSteps.current = { 1: false, 2: false };
  };

  return {
    editTransactionId,
    initialCustomers,
    initialPurchases,
    errors,
    isSubmitting,
    handleSubmit,
    validateStep,
    resetEntryForm,
    productPrice,
    setProductPrice: (value) => setFieldValue("productPrice", value),
    amountPaid,
    setAmountPaid: (value) => setFieldValue("amountPaid", value),
    amountRepaid,
    setAmountRepaid: (value) => setFieldValue("amountRepaid", value),
    step,
    setStep,
    customer,
    setCustomer,
    entryType,
    setEntryType: (value) => setFieldValue("entryType", value),
    debtRepaymentMode,
    setDebtRepaymentMode,
    selectedPurchases,
    setSelectedPurchases,
    description,
    setDescription: (value) => setFieldValue("description", value),
    dueDate,
    setDueDate,
    receipt,
    setReceipt: (value) => setFieldValue("receipt", value),
    categoryPickerOpen,
    setCategoryPickerOpen,
    selectedTrigger,
    isSelectedTrigger,
  };
}

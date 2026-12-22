import type { NairaAmount } from "@/shared/types/domain";

export interface CustomerStats {
  paidTotalAmount: NairaAmount;
  transactionCount: number;
  owesNowAmount: NairaAmount;
}

export interface CustomerMonthlyActivity {
  month: string;
  count: number;
}

export interface CustomerTransactionItem {
  id: string;
  type: "sale" | "repayment" | "sale_repayment";
  title: string;
  description: string;
  amount: NairaAmount;
  createdAt: string;
  paymentStatus: string;
  categoryName?: string;
}

export interface CustomerDetailTransactionItem extends CustomerTransactionItem {
  breakdown: CustomerTransactionBreakdown;
}

export interface CustomerTransactionBreakdown {
  transactionType: CustomerTransactionItem["type"];
  sale?: {
    description: string;
    productPrice: NairaAmount;
    amountPaid: NairaAmount;
  };
  balanceBefore: NairaAmount;
  balanceAfter: NairaAmount;
  allocations: Array<{
    saleTransactionId: string;
    debtAmountPaid: NairaAmount;
    purchaseDescription: string;
  }>;
  repaymentTotal: NairaAmount;
  newSaleOwed: NairaAmount;
}

export interface AddCustomerSheetProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  onCustomerAdded: () => void;
}

export interface AddCustomerInput {
  name: string;
  phone: string;
  email: string;
}

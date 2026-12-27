export type TransactionCustomer = {
  id: string;
  name: string;
  avatarUrl: string | null;
};

export type TransactionAllocation = {
  saleTransactionId: string;
  debtAmountPaid: number;
};

export type TransactionDataBase = {
  id: string;
  businessId: string;
  customerId: string;
  createdAt: string;
  note: string | null;
  customer: TransactionCustomer;
  allocations: TransactionAllocation[];
};

export type TransactionSaleDetails = {
  description: string;
  productPrice: number;
  amountPaid: number;
  dueAt: string;
};

export type TransactionAllocatedPayment = {
  debtAmountPaid: number;
};

export type TransactionData =
  | (TransactionDataBase & {
      type: "sale";
      sale: TransactionSaleDetails;
      allocatedPayments: TransactionAllocatedPayment[];
    })
  | (TransactionDataBase & {
      type: "repayment";
      amountReceived: number;
    })
  | (TransactionDataBase & {
      type: "sale_repayment";
      amountReceived: number;
      sale: TransactionSaleDetails;
      allocatedPayments: TransactionAllocatedPayment[];
    });
export type SaleStatus = 'completed' | 'pending' | 'cancelled' | 'refunded';

export interface Sale {
  id:       string;
  customer: string;
  product:  string;
  amount:   number;
  status:   SaleStatus;
  date:     string;
  region:   string;
}

export interface NewSaleFormData {
  customer: string;
  product:  string;
  amount:   string;
  region:   string;
  status:   string;
}

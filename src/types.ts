export interface Product {
  id: string;
  name: string;
  category: string;
  cost: number; // Fornecedor cost (e.g. R$ 3.00)
  stock: number; // Current quantity in stock
  sold: number; // Total units sold
  alertThreshold: number; // Low stock warning threshold (default: 5)
  imageUrl?: string;
}

export type Platform = "Mercado Livre" | "Shopee";

export interface Sale {
  id: string;
  date: string; // ISO String (e.g. "2026-06-09T17:16:04Z")
  customerId: string; // Email or name identifier
  customerName: string;
  customerPhone?: string; // For engagement templates
  productId: string;
  productName: string;
  quantity: number;
  platform: Platform;
  price: number; // Always 10.00 in user prompt, but customizable just in case
  platformFee: number; // Classica/Shopee standard transaction fees
  shippingFee: number; // Free shipping subsidy (if applicable)
  pickupFeeShare: number; // Allocated fuel/transport cost share to this item
  netProfit: number; // price - cost - platformFee - shippingFee - pickupFeeShare
}

export interface CustomerCohort {
  cohortMonth: string; // e.g. "2026-05" (Ano-Mês)
  size: number; // Total new customers who made first purchase in this month
  activeCount: number[]; // Number of active repeating customers return in subsequent Month 0, Month 1, Month 2...
}

export interface GeminiInsight {
  titulo: string;
  canal: string;
  tipo: string;
  descricao: string;
  impactoEstimado: string;
  margemProjetada: string;
  detalhesPraticos: string;
}

export interface OperationalPreferences {
  initialInvestment: number; // Default R$ 1,000.00
  pickupCost: number; // Cost of going to pick up products (e.g. R$ 50.00 gasoline)
  shopeeFeePercentage: number; // Default 14%
  shopeeFixedFee: number; // Default R$ 2.00
  mercadolivreFeePercentage: number; // Default 11%
  mercadolivreFixedFee: number; // Default R$ 5.50 (for listings < R$ 79.00)
}

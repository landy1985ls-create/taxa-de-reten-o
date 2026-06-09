import { Product, Sale, OperationalPreferences } from "./types";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-batom-matte",
    name: "Batom Matte Longa Duração (Efeito Veludo)",
    category: "Lábios",
    cost: 3.20,
    stock: 45,
    sold: 15,
    alertThreshold: 10,
    imageUrl: "👄"
  },
  {
    id: "prod-rimel-colossal",
    name: "Rímel Máscara de Cílios Super Volume 4D",
    category: "Olhos",
    cost: 3.50,
    stock: 30,
    sold: 25,
    alertThreshold: 10,
    imageUrl: "👁️"
  },
  {
    id: "prod-base-cobertura",
    name: "Base Líquida Matte Toque Seco Matte 30ml",
    category: "Pele",
    cost: 4.10,
    stock: 20,
    sold: 35,
    alertThreshold: 8,
    imageUrl: "🧖‍♀️"
  },
  {
    id: "prod-po-banana",
    name: "Pó Translúcido Banana Facial Ultrafino",
    category: "Pele",
    cost: 2.80,
    stock: 18,
    sold: 12,
    alertThreshold: 5,
    imageUrl: "✨"
  },
  {
    id: "prod-deliniador-caneta",
    name: "Delineador em Caneta Preto À Prova D'água",
    category: "Olhos",
    cost: 2.60,
    stock: 55,
    sold: 8,
    alertThreshold: 10,
    imageUrl: "✏️"
  },
  {
    id: "prod-lipgloss-glow",
    name: "Lip Gloss Hidratante Regenerador Gel Incolor",
    category: "Lábios",
    cost: 2.90,
    stock: 12,
    sold: 28,
    alertThreshold: 10,
    imageUrl: "💄"
  },
];

// We will construct realistic sales spanning April 2026, May 2026, and June 2026
// This allows calculating real 3-month cohort retention rates dynamically.
// Note: Sale dates will be structured around April, May, and June 2026
export const INITIAL_SALES: Sale[] = [
  // --- ABRIL 2026 ---
  {
    id: "sale-012",
    date: "2026-04-10T14:30:00Z",
    customerId: "cust-maria@gmail.com",
    customerName: "Maria Eduarda",
    customerPhone: "11988887777",
    productId: "prod-base-cobertura",
    productName: "Base Líquida Matte Toque Seco Matte 30ml",
    quantity: 2,
    platform: "Mercado Livre",
    price: 10.00,
    platformFee: 1.10 + 5.50, // 11% + R$5.50
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 20.00 - (4.10 * 2) - 6.60 - 0.50,
  },
  {
    id: "sale-013",
    date: "2026-04-12T10:15:00Z",
    customerId: "cust-ana@outlook.com",
    customerName: "Ana Clara Silva",
    customerPhone: "21977776666",
    productId: "prod-rimel-colossal",
    productName: "Rímel Máscara de Cílios Super Volume 4D",
    quantity: 3,
    platform: "Shopee",
    price: 10.00,
    platformFee: 1.40 + 2.00, // 14% + R$2.00
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 30.00 - (3.50 * 3) - 3.40 - 0.50,
  },
  {
    id: "sale-014",
    date: "2026-04-15T18:45:00Z",
    customerId: "cust-julia@gmail.com",
    customerName: "Julia Ramos",
    customerPhone: "31966665555",
    productId: "prod-lipgloss-glow",
    productName: "Lip Gloss Hidratante Regenerador Gel Incolor",
    quantity: 1,
    platform: "Shopee",
    price: 10.00,
    platformFee: 1.40 + 2.00,
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 10.00 - 2.90 - 3.40 - 0.50,
  },
  {
    id: "sale-015",
    date: "2026-04-20T11:00:00Z",
    customerId: "cust-camila@live.com",
    customerName: "Camila Becker",
    customerPhone: "19955554444",
    productId: "prod-batom-matte",
    productName: "Batom Matte Longa Duração (Efeito Veludo)",
    quantity: 1,
    platform: "Mercado Livre",
    price: 10.00,
    platformFee: 1.10 + 5.50,
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 10.00 - 3.20 - 6.60 - 0.50,
  },

  // --- MAIO 2026 (RECORRÊNCIA E NOVOS COMPRADORES) ---
  // Maria Eduarda comprou de novo em Maio (Mês 1 da sua coorte de Abril)
  {
    id: "sale-016",
    date: "2026-05-02T15:20:00Z",
    customerId: "cust-maria@gmail.com",
    customerName: "Maria Eduarda",
    customerPhone: "11988887777",
    productId: "prod-lipgloss-glow",
    productName: "Lip Gloss Hidratante Regenerador Gel Incolor",
    quantity: 2,
    platform: "Shopee",
    price: 10.00,
    platformFee: 1.40 + 2.00,
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 20.00 - (2.90 * 2) - 3.40 - 0.50,
  },
  // Ana Clara comprou de novo em Maio (Mês 1 da sua coorte de Abril)
  {
    id: "sale-017",
    date: "2026-05-05T09:40:00Z",
    customerId: "cust-ana@outlook.com",
    customerName: "Ana Clara Silva",
    customerPhone: "21977776666",
    productId: "prod-po-banana",
    productName: "Pó Translúcido Banana Facial Ultrafino",
    quantity: 1,
    platform: "Mercado Livre",
    price: 10.00,
    platformFee: 1.10 + 5.50,
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 10.00 - 2.80 - 6.60 - 0.50,
  },
  // Novos compradores em Maio: Beatriz, Carla
  {
    id: "sale-018",
    date: "2026-05-12T16:10:00Z",
    customerId: "cust-beatriz@gmail.com",
    customerName: "Beatriz Oliveira",
    customerPhone: "11944443333",
    productId: "prod-base-cobertura",
    productName: "Base Líquida Matte Toque Seco Matte 30ml",
    quantity: 2,
    platform: "Shopee",
    price: 10.00,
    platformFee: 1.40 + 2.00,
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 20.00 - (4.10 * 2) - 3.40 - 0.50,
  },
  {
    id: "sale-019",
    date: "2026-05-18T14:00:00Z",
    customerId: "cust-carla@yahoo.com.br",
    customerName: "Carla Souza",
    customerPhone: "11933332222",
    productId: "prod-rimel-colossal",
    productName: "Rímel Máscara de Cílios Super Volume 4D",
    quantity: 1,
    platform: "Shopee",
    price: 10.00,
    platformFee: 1.40 + 2.00,
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 10.00 - 3.50 - 3.40 - 0.50,
  },

  // --- JUNHO 2026 (MAIS RECORRÊNCIA E NOVOS COMPRADORES) ---
  // Maria Eduarda comprou de novo em Junho (Mês 2 da coorte de Abril)
  {
    id: "sale-020",
    date: "2026-06-02T11:15:00Z",
    customerId: "cust-maria@gmail.com",
    customerName: "Maria Eduarda",
    customerPhone: "11988887777",
    productId: "prod-deliniador-caneta",
    productName: "Delineador em Caneta Preto À Prova D'água",
    quantity: 1,
    platform: "Mercado Livre",
    price: 10.00,
    platformFee: 1.10 + 5.50,
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 10.00 - 2.60 - 6.60 - 0.50,
  },
  // Beatriz comprou de novo em Junho (Mês 1 da coorte de Maio)
  {
    id: "sale-021",
    date: "2026-06-05T17:30:00Z",
    customerId: "cust-beatriz@gmail.com",
    customerName: "Beatriz Oliveira",
    customerPhone: "11944443333",
    productId: "prod-lipgloss-glow",
    productName: "Lip Gloss Hidratante Regenerador Gel Incolor",
    quantity: 3,
    platform: "Shopee",
    price: 10.00,
    platformFee: 1.40 + 2.00,
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 30.00 - (2.90 * 3) - 3.40 - 0.50,
  },
  // Novo comprador em Junho: Lucas
  {
    id: "sale-022",
    date: "2026-06-08T10:00:00Z",
    customerId: "cust-lucas@gmail.com",
    customerName: "Lucas Santos",
    customerPhone: "15922221111",
    productId: "prod-batom-matte",
    productName: "Batom Matte Longa Duração (Efeito Veludo)",
    quantity: 1,
    platform: "Shopee",
    price: 10.00,
    platformFee: 1.40 + 2.00,
    shippingFee: 0,
    pickupFeeShare: 0.50,
    netProfit: 10.00 - 3.20 - 3.40 - 0.50,
  }
];

export const INITIAL_OPERATIONAL_PREFS: OperationalPreferences = {
  initialInvestment: 1000.00,
  pickupCost: 50.00, // Custo de combustível gasto para ir ao fornecedor
  shopeeFeePercentage: 14.00, // 14%
  shopeeFixedFee: 2.00, // R$2.00 por item vendido
  mercadolivreFeePercentage: 11.00, // 11% clássico
  mercadolivreFixedFee: 5.50, // R$5.50 fixo para compras menores que R$79
};

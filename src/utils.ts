import { Product, Sale, OperationalPreferences } from "./types";

/**
 * Calculates current available working capital based on:
 * Starting Capital + Net Profit of Sales - Cost of current inventory remaining - Pickup costs
 */
export function calculateFinancials(
  products: Product[],
  sales: Sale[],
  prefs: OperationalPreferences
) {
  const initialCap = prefs.initialInvestment;
  
  // Total Revenue (Faturamento Bruto)
  const grossRevenue = sales.reduce((sum, s) => sum + (s.price * s.quantity), 0);
  
  // Platform fees paid
  const totalPlatformFees = sales.reduce((sum, s) => sum + s.platformFee, 0);

  // COGS for sold items
  const totalCogsSold = sales.reduce((sum, s) => {
    const product = products.find(p => p.id === s.productId);
    const unitPrice = product ? product.cost : 0;
    return sum + (unitPrice * s.quantity);
  }, 0);

  // Total Net Profit
  const totalNetProfit = sales.reduce((sum, s) => sum + s.netProfit, 0);

  // Total asset value locked in current inventory
  const inventoryAssetValue = products.reduce((sum, p) => sum + (p.stock * p.cost), 0);

  // Available Cash (Giro) = Initial Invested - (Purchased Initial Stock Value) + Total Revenue - Fees - COGS - Pickup costs
  // Let's simplified to a real cash register log:
  // Starting Capital = 1000
  // Every time we buy stock, we spend (stock + sold) * cost
  // Every time we travel to supplier, we spend pickupCost
  // Every sale brings in Revenue - fees - shipping
  const initialStockCost = products.reduce((sum, p) => sum + ((p.stock + p.sold) * p.cost), 0);
  
  // Let's assume we spent gasoline/pickup cost (e.g. once or twice, let's say 2 pickups)
  const pickupSpend = prefs.pickupCost * (sales.length > 5 ? 2 : 1);

  const availableGiro = initialCap - initialStockCost - pickupSpend + sales.reduce((sum, s) => sum + (s.price * s.quantity - s.platformFee - s.shippingFee), 0);

  return {
    grossRevenue,
    totalPlatformFees,
    totalNetProfit,
    inventoryAssetValue,
    initialStockCost,
    pickupSpend,
    availableGiro: Math.max(0, availableGiro),
    averageMargin: grossRevenue > 0 ? (totalNetProfit / grossRevenue) * 100 : 0
  };
}

/**
 * Calculates dynamic Cohort Retention based on sales transactions
 */
interface CustomerFirstPurchase {
  customerId: string;
  customerName: string;
  firstDate: Date;
  firstMonthStr: string; // "YYYY-MM"
}

export interface CohortRow {
  cohortMonth: string; // "YYYY-MM"
  newCustomersCount: number;
  monthsActive: { [key: number]: number }; // indexing returns after i months
  retentionRates: { [key: number]: number }; // percentage rates
}

export function calculateCohortRetention(sales: Sale[]): CohortRow[] {
  if (sales.length === 0) return [];

  // Find first purchase for each customer
  const firstPurchases: { [customerId: string]: CustomerFirstPurchase } = {};

  sales.forEach(sale => {
    const dateObj = new Date(sale.date);
    const currentFirst = firstPurchases[sale.customerId];
    if (!currentFirst || dateObj < currentFirst.firstDate) {
      const year = dateObj.getUTCFullYear();
      const month = String(dateObj.getUTCMonth() + 1).padStart(2, "0");
      firstPurchases[sale.customerId] = {
        customerId: sale.customerId,
        customerName: sale.customerName,
        firstDate: dateObj,
        firstMonthStr: `${year}-${month}`
      };
    }
  });

  // Group customers by cohort month
  const cohorts: { [cohortMonth: string]: string[] } = {}; // cohortMonth -> customerIds
  Object.values(firstPurchases).forEach(fp => {
    if (!cohorts[fp.firstMonthStr]) {
      cohorts[fp.firstMonthStr] = [];
    }
    cohorts[fp.firstMonthStr].push(fp.customerId);
  });

  const cohortMonthsSorted = Object.keys(cohorts).sort();
  const cohortRows: CohortRow[] = [];

  cohortMonthsSorted.forEach(cohortMonth => {
    const customerIds = cohorts[cohortMonth];
    const newCustomersCount = customerIds.length;

    // We track active customers in subsequent months (Month 0, Month 1, Month 2...)
    // Let's support up to 5 subsequent months
    const monthsActive: { [key: number]: Set<string> } = {};
    for (let i = 0; i < 6; i++) {
      monthsActive[i] = new Set<string>();
    }

    // Parse cohort year and month
    const [cYear, cMonth] = cohortMonth.split("-").map(Number);
    const cohortStart = new Date(Date.UTC(cYear, cMonth - 1, 1));

    sales.forEach(sale => {
      // Direct buyer must belong to this cohort
      if (!customerIds.includes(sale.customerId)) return;

      const saleDate = new Date(sale.date);
      const saleYear = saleDate.getUTCFullYear();
      const saleMonth = saleDate.getUTCMonth();

      // Month difference
      const diffMonths = (saleYear - cYear) * 12 + (saleMonth - (cMonth - 1));

      if (diffMonths >= 0 && diffMonths < 6) {
        monthsActive[diffMonths].add(sale.customerId);
      }
    });

    const activeCountsIndexed: { [key: number]: number } = {};
    const retentionRatesIndexed: { [key: number]: number } = {};

    for (let i = 0; i < 6; i++) {
      const count = monthsActive[i].size;
      activeCountsIndexed[i] = count;
      retentionRatesIndexed[i] = newCustomersCount > 0 ? (count / newCustomersCount) * 100 : 0;
    }

    cohortRows.push({
      cohortMonth,
      newCustomersCount,
      monthsActive: activeCountsIndexed,
      retentionRates: retentionRatesIndexed
    });
  });

  return cohortRows;
}

/**
 * Returns list of customers with repeat counts and dates
 */
export interface CustomerSummary {
  id: string;
  name: string;
  phone?: string;
  purchasesCount: number;
  totalSpent: number;
  totalProfit: number;
  firstDate: string;
  lastDate: string;
  isRepeatBuyer: boolean;
  engagementStatus: "Fiel (VIP)" | "Ativo (Frequente)" | "Em Risco (Lapsed)" | "Novo";
}

export function getCustomerSummaries(sales: Sale[]): CustomerSummary[] {
  const map: { [id: string]: CustomerSummary } = {};

  sales.forEach(sale => {
    if (!map[sale.customerId]) {
      map[sale.customerId] = {
        id: sale.customerId,
        name: sale.customerName,
        phone: sale.customerPhone,
        purchasesCount: 0,
        totalSpent: 0,
        totalProfit: 0,
        firstDate: sale.date,
        lastDate: sale.date,
        isRepeatBuyer: false,
        engagementStatus: "Novo"
      };
    }

    const c = map[sale.customerId];
    c.purchasesCount += 1;
    c.totalSpent += sale.price * sale.quantity;
    c.totalProfit += sale.netProfit;
    
    if (new Date(sale.date) < new Date(c.firstDate)) {
      c.firstDate = sale.date;
    }
    if (new Date(sale.date) > new Date(c.lastDate)) {
      c.lastDate = sale.date;
    }
  });

  const now = new Date();
  const summaries = Object.values(map).map(c => {
    c.isRepeatBuyer = c.purchasesCount > 1;
    
    // Status based on purchase frequency and recency
    const msSinceLast = now.getTime() - new Date(c.lastDate).getTime();
    const daysSinceLast = msSinceLast / (1000 * 60 * 60 * 24);

    if (c.purchasesCount >= 3) {
      c.engagementStatus = "Fiel (VIP)";
    } else if (c.purchasesCount === 2) {
      c.engagementStatus = "Ativo (Frequente)";
    } else if (daysSinceLast > 30) {
      c.engagementStatus = "Em Risco (Lapsed)";
    } else {
      c.engagementStatus = "Novo";
    }

    return c;
  });

  return summaries.sort((a, b) => b.purchasesCount - a.purchasesCount);
}

/**
 * Generates custom engagement message drafts based on customer profile
 */
export function generateEngagementMessage(customerName: string, status: string, promotionCode?: string): string {
  const coupon = promotionCode || "VIP10";
  
  if (status === "Fiel (VIP)") {
    return `Olá ${customerName}! 💖 Vemos que você é uma de nossas clientes mais queridas! Para te agradecer por sempre comprar suas maquiagens de R$10 com a gente, criamos o cupom especial *${coupon}* que te dá frete grátis ou um brinde surpresa no próximo pedido Shopee ou Mercado Livre! Qual seu produtinho preferido hoje?`;
  }
  
  if (status === "Em Risco (Lapsed)") {
    return `Oi ${customerName}! Saudades de você 🌟 Que tal renovar as makes para essa semana? Todos os nossos batons, rímeis e bases continuam a apenas R$10,00! Use o cupom *VOLTEI5* para ganhar um super desconto no seu carrinho do Mercado Livre ou Shopee. Venha conferir as novidades de estoque!`;
  }

  // Active / New
  return `Olá ${customerName}! 💋 Obrigado pela sua compra de maquiagem! Esperamos que ame os produtinhos. Sabia que comprando nosso kit de 3 unidades você economiza na taxa de envio? Use o cupom *MAKEPERFEITA* para sua próxima compra na Shopee. Siga nossa loja!`;
}

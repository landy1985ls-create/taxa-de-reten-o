import React from "react";
import {
  TrendingUp,
  Package,
  ShoppingCart,
  Percent,
  Users,
  Plus,
  AlertTriangle,
  ChevronRight,
  CheckCircle2,
  Truck
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";
import { Product, Sale, OperationalPreferences } from "../types";

interface OverviewTabProps {
  products: Product[];
  sales: Sale[];
  prefs: OperationalPreferences;
  financials: {
    availableGiro: number;
    grossRevenue: number;
    totalNetProfit: number;
    averageMargin: number;
    inventoryAssetValue: number;
  };
  repeatRate: number;
  repeatCustomersCount: number;
  totalCustomersCount: number;
  setActiveTab: (tab: "overview" | "inventory" | "sales" | "cohorts" | "ai_promos") => void;
  setIsNewSaleModalOpen: (open: boolean) => void;
  setIsNewProductModalOpen: (open: boolean) => void;
  handleQuickStockAdjust: (prodId: string, delta: number) => void;
}

export default function OverviewTab({
  products,
  sales,
  prefs,
  financials,
  repeatRate,
  repeatCustomersCount,
  totalCustomersCount,
  setActiveTab,
  setIsNewSaleModalOpen,
  setIsNewProductModalOpen,
  handleQuickStockAdjust
}: OverviewTabProps) {

  const getSalesPlatformChartData = () => {
    let mlSales = 0;
    let shpeeSales = 0;
    sales.forEach(s => {
      if (s.platform === "Mercado Livre") mlSales += s.price * s.quantity;
      else shpeeSales += s.price * s.quantity;
    });

    return [
      { name: "Mercado Livre", total: mlSales, color: "#FFE600" },
      { name: "Shopee", total: shpeeSales, color: "#EE4D2D" }
    ];
  };

  const salesByProductData = () => {
    const counts: { [name: string]: number } = {};
    sales.forEach(s => {
      counts[s.productName] = (counts[s.productName] || 0) + s.quantity;
    });
    return Object.entries(counts).map(([name, total]) => ({
      name: name.length > 20 ? name.substring(0, 18) + "..." : name,
      unidades: total
    })).sort((a, b) => b.unidades - a.unidades);
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      {/* KPI Panel Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Working Capital Indicator */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Capital de Giro Atual</p>
          <h3 className="text-xl font-bold text-slate-800 mt-1">R$ {financials.availableGiro.toFixed(2)}</h3>
          <div className="w-full bg-slate-100 h-1 mt-3 rounded-full overflow-hidden">
            <div 
              className="bg-pink-500 h-full transition-all duration-505" 
              style={{ width: `${Math.min(100, (financials.availableGiro / prefs.initialInvestment) * 100)}%` }}
            ></div>
          </div>
          <p className="text-[10px] text-slate-450 mt-2 flex justify-between text-slate-400">
            <span>Meta: R$ {prefs.initialInvestment.toFixed(0)}</span>
            <span>{((financials.availableGiro / prefs.initialInvestment) * 100).toFixed(0)}% restante</span>
          </p>
        </div>

        {/* Gross Revenues */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Faturamento Bruto</p>
          <h3 className="text-xl font-bold text-slate-800 mt-1">R$ {financials.grossRevenue.toFixed(2)}</h3>
          <p className="text-[10px] text-emerald-500 mt-2 font-bold uppercase tracking-tight flex items-center gap-1">
            ↑ {sales.reduce((sum, s) => sum + s.quantity, 0)} Maquiagens
          </p>
        </div>

        {/* Real Net Profit Margin */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lucro Líquido Real</p>
          <h3 className="text-xl font-bold text-slate-800 mt-1">R$ {financials.totalNetProfit.toFixed(2)}</h3>
          <p className="text-[10px] text-slate-400 mt-2">
            Margem: <span className="font-bold text-emerald-600">+{financials.averageMargin.toFixed(1)}%</span>
          </p>
        </div>

        {/* Customer Retention Percentage */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Taxa de Retenção</p>
          <h3 className="text-xl font-bold text-slate-800 mt-1">{repeatRate.toFixed(1)}%</h3>
          <p className="text-[10px] text-pink-600 mt-2 font-bold">
            {repeatCustomersCount} de {totalCustomersCount} fiéis
          </p>
        </div>

        {/* Inventory Asset Worth */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Patrimônio Em Estoque</p>
          <h3 className="text-xl font-bold text-slate-800 mt-1">R$ {financials.inventoryAssetValue.toFixed(2)}</h3>
          <p className="text-[10px] text-slate-400 mt-2">
            <span className="text-amber-500 font-bold">{products.filter(p => p.stock <= p.alertThreshold).length}</span> com alerta baixo
          </p>
        </div>

      </div>

      {/* Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sales by Channel Pie Chart */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-4">Vendas por Canal (Faturamento)</h3>
            <div className="h-52 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={getSalesPlatformChartData()}
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={68}
                    paddingAngle={5}
                    dataKey="total"
                  >
                    {getSalesPlatformChartData().map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `R$ ${Number(value).toFixed(2)}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="mt-4 space-y-2 text-xs">
            <div className="flex justify-between items-center bg-yellow-50/40 p-2.5 rounded-xl border border-yellow-100/30">
              <span className="flex items-center gap-2 font-semibold text-slate-600">
                <span className="h-2.5 w-2.5 bg-[#FFE600] rounded"></span> Mercado Livre:
              </span>
              <span className="font-bold text-slate-800">
                R$ {getSalesPlatformChartData()[0].total.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center bg-orange-50/40 p-2.5 rounded-xl border border-orange-100/30">
              <span className="flex items-center gap-2 font-semibold text-slate-600">
                <span className="h-2.5 w-2.5 bg-[#EE4D2D] rounded"></span> Shopee:
              </span>
              <span className="font-bold text-slate-800">
                R$ {getSalesPlatformChartData()[1].total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Best Sellers Bar Chart */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm lg:col-span-2 flex flex-col justify-between">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-4">Unidades Vendidas por Produto</h3>
          <div className="h-64 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByProductData()}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F8FAFC" />
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 9, fill: '#64748B' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="unidades" name="Unidades Vendidas" fill="#EC4899" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Guide & Low Stock Widget Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Operational Rateio Guide */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white relative overflow-hidden shadow-md shadow-indigo-100">
          <div className="absolute top-0 right-0 p-4 opacity-[0.03]">
            <Truck className="h-32 w-32" />
          </div>

          <div className="flex items-center space-x-2 text-indigo-200 font-bold mb-3 text-xs tracking-wider uppercase">
            <Truck className="h-4 w-4" />
            <span>Rateio de Custo Operacional</span>
          </div>

          <h3 className="text-base font-bold">Investimento Inicial de R$ {prefs.initialInvestment.toFixed(2)}</h3>
          <p className="text-xs text-indigo-100 mt-2 leading-relaxed font-light">
            Como microempreendedora, você economiza fretes retirando suas maquiagens de R$ 10,00 diretamente no fornecedor. 
            Sua despesa de transporte (*R$ {prefs.pickupCost.toFixed(2)} por viagem*) é dividida uniformemente por unidade vendida como rateio real no lucro líquido.
          </p>

          <div className="mt-6 border-t border-indigo-505 border-indigo-500/30 pt-5 grid grid-cols-3 gap-2 text-center">
            <div className="bg-indigo-800/40 p-3 rounded-xl border border-indigo-400/25">
              <p className="text-[9px] text-indigo-200 font-semibold uppercase">Total Viagens</p>
              <p className="text-base font-extrabold text-white mt-0.5">{sales.length > 5 ? 2 : 1}</p>
            </div>
            <div className="bg-indigo-800/40 p-3 rounded-xl border border-indigo-400/25">
              <p className="text-[9px] text-indigo-200 font-semibold uppercase">Gasto Viagem</p>
              <p className="text-sm font-bold text-white mt-1">R$ {prefs.pickupCost.toFixed(2)}</p>
            </div>
            <div className="bg-indigo-800/40 p-3 rounded-xl border border-indigo-400/25">
              <p className="text-[9px] text-indigo-200 font-semibold uppercase">Rateio Unid.</p>
              <p className="text-sm font-bold text-emerald-350 text-emerald-300 mt-1">R$ 0.50</p>
            </div>
          </div>

          <div className="mt-6 flex space-x-3">
            <button
              onClick={() => setIsNewSaleModalOpen(true)}
              className="bg-white hover:bg-slate-50 text-indigo-650 text-indigo-600 text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              Registrar Venda
            </button>
            <button
              onClick={() => setIsNewProductModalOpen(true)}
              className="bg-indigo-700/50 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-3.5 rounded-xl flex items-center gap-1.5 transition-colors border border-indigo-500/20 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Novo Item
            </button>
          </div>
        </div>

        {/* Low Stock Watch */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Estoque Baixo Ativo
              </h3>
              <button 
                onClick={() => setActiveTab("inventory")} 
                className="text-xs text-pink-650 text-pink-600 hover:text-pink-700 font-bold flex items-center gap-1 cursor-pointer"
              >
                Todos itens <ChevronRight className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-3">
              {products.filter(p => p.stock <= p.alertThreshold).length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  <CheckCircle2 className="h-8 w-8 text-emerald-555 text-emerald-500 mx-auto mb-2" />
                  Excelente! Todo o catálogo está bem suprido.
                </div>
              ) : (
                products.filter(p => p.stock <= p.alertThreshold).slice(0, 3).map(prod => (
                  <div key={prod.id} className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl border border-slate-100">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{prod.imageUrl || "💄"}</span>
                      <div>
                        <p className="text-xs font-bold text-slate-850 text-slate-800">{prod.name}</p>
                        <p className="text-[10px] text-slate-400">Custo unitário: R$ {prod.cost.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="text-right">
                        <span className="text-xs font-bold text-red-650 text-red-650 px-2.5 py-0.5 bg-red-50 text-red-600 rounded-full">
                          {prod.stock} un
                        </span>
                        <p className="text-[8px] text-slate-400 mt-1">Limite: {prod.alertThreshold}</p>
                      </div>
                      <button
                        onClick={() => handleQuickStockAdjust(prod.id, 10)}
                        className="text-[10px] bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-2 py-1 rounded-xl font-bold cursor-pointer transition-all shadow-2xs"
                      >
                        +10
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

import React, { useState, useEffect } from "react";
import {
  Package,
  ShoppingCart,
  Users,
  RefreshCw,
  Sparkles,
  Layers
} from "lucide-react";

import { Product, Sale, OperationalPreferences, GeminiInsight } from "./types";
import { INITIAL_PRODUCTS, INITIAL_SALES, INITIAL_OPERATIONAL_PREFS } from "./initialData";
import {
  calculateFinancials,
  calculateCohortRetention,
  getCustomerSummaries,
  generateEngagementMessage,
  CohortRow,
  CustomerSummary
} from "./utils";

// Import newly extracted panels & modals
import OverviewTab from "./components/OverviewTab";
import InventoryTab from "./components/InventoryTab";
import SalesTab from "./components/SalesTab";
import CohortsTab from "./components/CohortsTab";
import AiPromosTab from "./components/AiPromosTab";
import Modals from "./components/Modals";

export default function App() {
  // Core persistent state inside standard local storage
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("makeup_products");
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [sales, setSales] = useState<Sale[]>(() => {
    const saved = localStorage.getItem("makeup_sales");
    return saved ? JSON.parse(saved) : INITIAL_SALES;
  });

  const [prefs, setPrefs] = useState<OperationalPreferences>(() => {
    const saved = localStorage.getItem("makeup_prefs");
    return saved ? JSON.parse(saved) : INITIAL_OPERATIONAL_PREFS;
  });

  // UI Flow State
  const [isNewProductModalOpen, setIsNewProductModalOpen] = useState(false);
  const [isNewSaleModalOpen, setIsNewSaleModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "inventory" | "sales" | "cohorts" | "ai_promos">("overview");

  // Filter states
  const [stockSearch, setStockSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Todos");
  const [salesPlatformFilter, setSalesPlatformFilter] = useState("Todos");

  // New product form
  const [newProductName, setNewProductName] = useState("");
  const [newProductCategory, setNewProductCategory] = useState("Lábios");
  const [newProductCost, setNewProductCost] = useState(3.00);
  const [newProductStock, setNewProductStock] = useState(50);
  const [newProductAlert, setNewProductAlert] = useState(10);

  // New sale form
  const [saleCustomerId, setSaleCustomerId] = useState("");
  const [saleCustomerName, setSaleCustomerName] = useState("");
  const [saleCustomerPhone, setSaleCustomerPhone] = useState("");
  const [saleProductId, setSaleProductId] = useState("");
  const [saleQuantity, setSaleQuantity] = useState(1);
  const [salePlatform, setSalePlatform] = useState<"Mercado Livre" | "Shopee">("Shopee");

  // Live commission draft values calculated before submitting sale
  const [draftPlatformFee, setDraftPlatformFee] = useState(0);
  const [draftNetProfit, setDraftNetProfit] = useState(0);

  // AI Insights State
  const [geminiInsights, setGeminiInsights] = useState<GeminiInsight[]>([]);
  const [retentionTips, setRetentionTips] = useState<string[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Active customer explorer for engagement messaging
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerSummary | null>(null);
  const [copiedText, setCopiedText] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem("makeup_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("makeup_sales", JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem("makeup_prefs", JSON.stringify(prefs));
  }, [prefs]);

  // Recalculate draft sales fees whenever product, qty, or platform changes in form
  useEffect(() => {
    if (!saleProductId) {
      setDraftPlatformFee(0);
      setDraftNetProfit(0);
      return;
    }
    const product = products.find(p => p.id === saleProductId);
    if (!product) return;

    const priceBatch = 10.00 * saleQuantity;
    let fee = 0;

    if (salePlatform === "Shopee") {
      fee = (priceBatch * (prefs.shopeeFeePercentage / 100)) + (prefs.shopeeFixedFee * saleQuantity);
    } else {
      fee = (priceBatch * (prefs.mercadolivreFeePercentage / 100)) + (prefs.mercadolivreFixedFee * saleQuantity);
    }

    const cogs = product.cost * saleQuantity;
    const pickupShare = 0.50 * saleQuantity; 
    const net = priceBatch - cogs - fee - pickupShare;

    setDraftPlatformFee(fee);
    setDraftNetProfit(net);
  }, [saleProductId, saleQuantity, salePlatform, products, prefs]);

  // Financial outputs
  const financials = calculateFinancials(products, sales, prefs);
  const cohorts: CohortRow[] = calculateCohortRetention(sales);
  const customers = getCustomerSummaries(sales);

  // Calculate repeat customer metrics
  const totalCustomersCount = customers.length;
  const repeatCustomersCount = customers.filter(c => c.isRepeatBuyer).length;
  const repeatRate = totalCustomersCount > 0 ? (repeatCustomersCount / totalCustomersCount) * 105 : 0; // Wait, total lealdade percentage

  // Add Product Handler
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) return;

    const newPrd: Product = {
      id: "prod-" + Date.now(),
      name: newProductName.trim(),
      category: newProductCategory,
      cost: Number(newProductCost),
      stock: Number(newProductStock),
      sold: 0,
      alertThreshold: Number(newProductAlert),
      imageUrl: newProductCategory === "Lábios" ? "👄" : newProductCategory === "Olhos" ? "👁️" : newProductCategory === "Pele" ? "🧖‍♀️" : "🌟"
    };

    setProducts(prev => [newPrd, ...prev]);
    setIsNewProductModalOpen(false);
    
    // Reset fields
    setNewProductName("");
    setNewProductCategory("Lábios");
    setNewProductCost(3.00);
    setNewProductStock(50);
    setNewProductAlert(10);
  };

  // Add Sale Handler
  const handleRegisterSale = (e: React.FormEvent) => {
    e.preventDefault();
    if (!saleProductId || !saleCustomerId || !saleCustomerName) return;

    const product = products.find(p => p.id === saleProductId);
    if (!product) return;

    if (product.stock < saleQuantity) {
      alert(`Estoque insuficiente! Apenas ${product.stock} unidades disponíveis.`);
      return;
    }

    const newSaleObj: Sale = {
      id: "sale-" + Date.now(),
      date: new Date().toISOString(),
      customerId: saleCustomerId.toLowerCase().trim(),
      customerName: saleCustomerName.trim(),
      customerPhone: saleCustomerPhone.trim() || undefined,
      productId: saleProductId,
      productName: product.name,
      quantity: saleQuantity,
      platform: salePlatform,
      price: 10.00,
      platformFee: draftPlatformFee,
      shippingFee: 0,
      pickupFeeShare: 0.50 * saleQuantity,
      netProfit: draftNetProfit
    };

    // Update sales and decrement stock inside state
    setSales(prev => [newSaleObj, ...prev]);
    setProducts(prev => prev.map(p => {
      if (p.id === saleProductId) {
        return {
          ...p,
          stock: p.stock - saleQuantity,
          sold: p.sold + saleQuantity
        };
      }
      return p;
    }));

    setIsNewSaleModalOpen(false);

    // Reset fields
    setSaleCustomerId("");
    setSaleCustomerName("");
    setSaleCustomerPhone("");
    setSaleProductId("");
    setSaleQuantity(1);
  };

  // Adjust stock directly
  const handleQuickStockAdjust = (prodId: string, delta: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === prodId) {
        const nextStock = Math.max(0, p.stock + delta);
        return { ...p, stock: nextStock };
      }
      return p;
    }));
  };

  // Reset demo databases to defaults
  const handleResetToDefaults = () => {
    if (confirm("Deseja redefinir os dados para os valores padrão de exemplo?")) {
      setProducts(INITIAL_PRODUCTS);
      setSales(INITIAL_SALES);
      setPrefs(INITIAL_OPERATIONAL_PREFS);
      localStorage.clear();
      setSelectedCustomer(null);
      setGeminiInsights([]);
    }
  };

  // Call server API for Gemini promotional suggestions
  const fetchGeminiPromotions = async () => {
    setIsAiLoading(true);
    setAiError(null);
    try {
      const response = await fetch("/api/promotions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          products,
          sales,
          pickupCosts: prefs.pickupCost,
          initialInvestment: prefs.initialInvestment
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Houve uma falha ao contatar a inteligência artificial do Gemini.");
      }

      setGeminiInsights(data.insights || []);
      setRetentionTips(data.dicasRetencao || []);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Erro desconhecido ao processar IA.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // Trigger Gemini analysis automatically if insights are empty, but give an option to refresh
  useEffect(() => {
    if (geminiInsights.length === 0 && !isAiLoading) {
      fetchGeminiPromotions();
    }
  }, []);

  return (
    <div id="app-root" className="flex h-screen w-full bg-slate-50 font-sans overflow-hidden text-slate-800 antialiased">
      
      {/* Sidebar Navigation - Desktop */}
      <aside className="hidden lg:flex w-72 bg-white border-r border-slate-200 flex-col shrink-0 h-full">
        <div className="p-6 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 bg-pink-550 bg-pink-500 rounded-xl flex items-center justify-center text-white font-extrabold text-lg shadow-xs">💄</div>
            <div>
              <h1 className="font-extrabold text-base tracking-tight text-slate-900 leading-none">GlowCount</h1>
              <p className="text-[10px] text-pink-600 font-bold uppercase tracking-wider mt-1.5">Gestor de Maquiagem</p>
            </div>
          </div>
          
          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-colors cursor-pointer ${
                activeTab === "overview"
                  ? "bg-pink-50 text-pink-600 font-bold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <Layers className="h-4 w-4 shrink-0" />
              <span>Painel Geral</span>
            </button>
            <button
              onClick={() => setActiveTab("inventory")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-colors cursor-pointer ${
                activeTab === "inventory"
                  ? "bg-pink-50 text-pink-600 font-bold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <Package className="h-4 w-4 shrink-0" />
              <span className="flex-1 text-left">Controle de Estoque</span>
              <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono font-bold">
                {products.reduce((acc, p) => acc + p.stock, 0)}
              </span>
            </button>
            <button
              onClick={() => setActiveTab("sales")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-colors cursor-pointer ${
                activeTab === "sales"
                  ? "bg-pink-50 text-pink-600 font-bold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <ShoppingCart className="h-4 w-4 shrink-0" />
              <span className="flex-1 text-left">Histórico de Vendas</span>
              <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono font-bold">
                {sales.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab("cohorts")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-colors cursor-pointer ${
                activeTab === "cohorts"
                  ? "bg-pink-50 text-pink-600 font-bold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <Users className="h-4 w-4 shrink-0" />
              <span>Análise de Retenção</span>
            </button>
            <button
              onClick={() => setActiveTab("ai_promos")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-colors cursor-pointer ${
                activeTab === "ai_promos"
                  ? "bg-pink-50 text-pink-600 font-bold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <Sparkles className="h-4 w-4 shrink-0 text-pink-500 fill-pink-550 animate-pulse" />
              <span>Promoções Inteligentes IA</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Bottom Reset Menu */}
        <div className="mt-auto p-6 border-t border-slate-100 shrink-0 space-y-4">
          <button
            type="button"
            onClick={handleResetToDefaults}
            className="w-full text-left text-xs text-slate-500 hover:text-slate-900 hover:bg-slate-50 px-3 py-2.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer font-medium"
            title="Limpar e reiniciar banco de dados fictício"
          >
            <RefreshCw className="h-3.5 w-3.5 shrink-0" />
            <span>Resetar Banco Demo</span>
          </button>
          
          <div className="bg-slate-900 rounded-2xl p-5 text-white">
            <p className="text-[9px] uppercase tracking-widest text-slate-400 mb-1.5 font-bold">Status do Sandbox</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-[10px] font-mono">glowcount-online</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Core Content Wrapper */}
      <main className="flex-1 flex flex-col overflow-hidden w-full h-full">
        
        {/* Desktop Header Pattern */}
        <header className="hidden lg:flex h-20 bg-white border-b border-slate-200 items-center justify-between px-8 shrink-0">
          <div>
            <h1 className="text-sm font-extrabold text-slate-850 text-slate-800 uppercase tracking-wider">
              {activeTab === "overview" && "Visão Geral do Negócio"}
              {activeTab === "inventory" && "Gestão de Catálogo & Estoque"}
              {activeTab === "sales" && "Registro de Vendas Integradas"}
              {activeTab === "cohorts" && "Matriz de Retention & Cohorts"}
              {activeTab === "ai_promos" && "Sugestões de Promoção (AI)"}
            </h1>
            <p className="text-xs text-slate-400 mt-1">Investimento Inicial: R$ {prefs.initialInvestment.toFixed(2)}</p>
          </div>
          
          <div className="flex gap-4 items-center">
            <div className="text-right">
              <p className="text-[8px] text-slate-400 uppercase tracking-wider font-semibold">Margem Média</p>
              <p className="font-bold text-emerald-600 text-xs">+{financials.averageMargin.toFixed(1)}%</p>
            </div>
            <div className="w-px h-8 bg-slate-200"></div>
            <div className="text-right">
              <p className="text-[8px] text-slate-400 uppercase tracking-wider font-semibold">Giro de Caixa</p>
              <p className="font-bold text-slate-800 text-xs">R$ {financials.availableGiro.toFixed(2)}</p>
            </div>
            <div className="w-px h-8 bg-slate-200"></div>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-mono text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-all cursor-pointer">
                GC
              </div>
            </div>
          </div>
        </header>

        {/* Mobile/Tablet Adaptive Shell - Top bar + Horizontal tabs */}
        <header className="flex lg:hidden bg-white border-b border-slate-200 flex-col shrink-0 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">💄</span>
              <div>
                <h1 className="text-sm font-extrabold text-slate-900">GlowCount</h1>
                <p className="text-[10px] text-slate-400">Giro: R$ {financials.availableGiro.toFixed(2)} • Margem +{financials.averageMargin.toFixed(1)}%</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetToDefaults}
                className="h-8 w-8 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
                title="Reset demo"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          
          {/* Mobile horizontal scroll tabs */}
          <div className="flex space-x-1 overflow-x-auto pb-1 scrollbar-none shrink-0">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "overview" ? "bg-pink-50 text-pink-600" : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              Geral
            </button>
            <button
              onClick={() => setActiveTab("inventory")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "inventory" ? "bg-pink-50 text-pink-600" : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              Estoque ({products.reduce((acc, p) => acc + p.stock, 0)})
            </button>
            <button
              onClick={() => setActiveTab("sales")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "sales" ? "bg-pink-50 text-pink-600" : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              Vendas ({sales.length})
            </button>
            <button
              onClick={() => setActiveTab("cohorts")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "cohorts" ? "bg-pink-50 text-pink-600" : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              Retenção
            </button>
            <button
              onClick={() => setActiveTab("ai_promos")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                activeTab === "ai_promos" ? "bg-pink-50 text-pink-600" : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              Promoções IA
            </button>
          </div>
        </header>

        {/* Scrollable Dashboard Panel Viewport */}
        <div className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8 space-y-8">
          
          {activeTab === "overview" && (
            <OverviewTab
              products={products}
              sales={sales}
              prefs={prefs}
              financials={financials}
              repeatRate={repeatRate}
              repeatCustomersCount={repeatCustomersCount}
              totalCustomersCount={totalCustomersCount}
              setActiveTab={setActiveTab}
              setIsNewSaleModalOpen={setIsNewSaleModalOpen}
              setIsNewProductModalOpen={setIsNewProductModalOpen}
              handleQuickStockAdjust={handleQuickStockAdjust}
            />
          )}

          {activeTab === "inventory" && (
            <InventoryTab
              products={products}
              stockSearch={stockSearch}
              setStockSearch={setStockSearch}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              setIsNewProductModalOpen={setIsNewProductModalOpen}
              handleQuickStockAdjust={handleQuickStockAdjust}
            />
          )}

          {activeTab === "sales" && (
            <SalesTab
              sales={sales}
              salesPlatformFilter={salesPlatformFilter}
              setSalesPlatformFilter={setSalesPlatformFilter}
              setIsNewSaleModalOpen={setIsNewSaleModalOpen}
            />
          )}

          {activeTab === "cohorts" && (
            <CohortsTab
              cohorts={cohorts}
              customers={customers}
              selectedCustomer={selectedCustomer}
              setSelectedCustomer={setSelectedCustomer}
              copiedText={copiedText}
              setCopiedText={setCopiedText}
              generateEngagementMessage={generateEngagementMessage}
            />
          )}

          {activeTab === "ai_promos" && (
            <AiPromosTab
              geminiInsights={geminiInsights}
              retentionTips={retentionTips}
              isAiLoading={isAiLoading}
              aiError={aiError}
              fetchGeminiPromotions={fetchGeminiPromotions}
            />
          )}

          {/* Footer bar */}
          <footer className="pt-12 pb-6 text-center text-[10px] text-slate-400 font-medium border-t border-slate-100 mt-12">
            <p>© 2026 GlowCount. Painel de Negócios feito especificamente para microempreendedoras de Maquiagem.</p>
            <p className="mt-1 flex items-center justify-center gap-1 flex-wrap">
              <span>Otimizado com as comissões e rateios logísticos das plataformas</span>
              <span className="font-bold text-pink-650 text-pink-600">Mercado Livre</span>
              <span>e</span>
              <span className="font-bold text-orange-655 text-orange-600">Shopee</span>.
            </p>
          </footer>
        </div>

      </main>

      {/* Modals Mounting */}
      <Modals
        isNewProductModalOpen={isNewProductModalOpen}
        setIsNewProductModalOpen={setIsNewProductModalOpen}
        newProductName={newProductName}
        setNewProductName={setNewProductName}
        newProductCategory={newProductCategory}
        setNewProductCategory={setNewProductCategory}
        newProductCost={newProductCost}
        setNewProductCost={setNewProductCost}
        newProductStock={newProductStock}
        setNewProductStock={setNewProductStock}
        newProductAlert={newProductAlert}
        setNewProductAlert={setNewProductAlert}
        handleCreateProduct={handleCreateProduct}

        isNewSaleModalOpen={isNewSaleModalOpen}
        setIsNewSaleModalOpen={setIsNewSaleModalOpen}
        products={products}
        saleCustomerId={saleCustomerId}
        setSaleCustomerId={setSaleCustomerId}
        saleCustomerName={saleCustomerName}
        setSaleCustomerName={setSaleCustomerName}
        saleCustomerPhone={saleCustomerPhone}
        setSaleCustomerPhone={setSaleCustomerPhone}
        saleProductId={saleProductId}
        setSaleProductId={setSaleProductId}
        saleQuantity={saleQuantity}
        setSaleQuantity={setSaleQuantity}
        salePlatform={salePlatform}
        setSalePlatform={setSalePlatform}
        draftPlatformFee={draftPlatformFee}
        draftNetProfit={draftNetProfit}
        handleRegisterSale={handleRegisterSale}
      />

    </div>
  );
}

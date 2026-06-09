import React from "react";
import { Product } from "../types";

interface ModalsProps {
  // New Product Modal Config
  isNewProductModalOpen: boolean;
  setIsNewProductModalOpen: (open: boolean) => void;
  newProductName: string;
  setNewProductName: (val: string) => void;
  newProductCategory: string;
  setNewProductCategory: (val: string) => void;
  newProductCost: number;
  setNewProductCost: (val: number) => void;
  newProductStock: number;
  setNewProductStock: (val: number) => void;
  newProductAlert: number;
  setNewProductAlert: (val: number) => void;
  handleCreateProduct: (e: React.FormEvent) => void;

  // New Sale Modal Config
  isNewSaleModalOpen: boolean;
  setIsNewSaleModalOpen: (open: boolean) => void;
  products: Product[];
  saleCustomerId: string;
  setSaleCustomerId: (val: string) => void;
  saleCustomerName: string;
  setSaleCustomerName: (val: string) => void;
  saleCustomerPhone: string;
  setSaleCustomerPhone: (val: string) => void;
  saleProductId: string;
  setSaleProductId: (val: string) => void;
  saleQuantity: number;
  setSaleQuantity: (val: number) => void;
  salePlatform: "Shopee" | "Mercado Livre";
  setSalePlatform: (val: "Shopee" | "Mercado Livre") => void;
  draftPlatformFee: number;
  draftNetProfit: number;
  handleRegisterSale: (e: React.FormEvent) => void;
}

export default function Modals({
  isNewProductModalOpen,
  setIsNewProductModalOpen,
  newProductName,
  setNewProductName,
  newProductCategory,
  setNewProductCategory,
  newProductCost,
  setNewProductCost,
  newProductStock,
  setNewProductStock,
  newProductAlert,
  setNewProductAlert,
  handleCreateProduct,

  isNewSaleModalOpen,
  setIsNewSaleModalOpen,
  products,
  saleCustomerId,
  setSaleCustomerId,
  saleCustomerName,
  setSaleCustomerName,
  saleCustomerPhone,
  setSaleCustomerPhone,
  saleProductId,
  setSaleProductId,
  saleQuantity,
  setSaleQuantity,
  salePlatform,
  setSalePlatform,
  draftPlatformFee,
  draftNetProfit,
  handleRegisterSale
}: ModalsProps) {
  return (
    <>
      {/* NEW PRODUCT MODAL */}
      {isNewProductModalOpen && (
        <div id="modal-product" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-xl border border-slate-100 animate-scale-up">
            <div className="bg-slate-900 text-white p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider">Cadastrar Nova Maquiagem</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Defina o custo unitário cobrado pelo fornecedor.</p>
            </div>
            
            <form onSubmit={handleCreateProduct} className="p-6 space-y-4">
              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Nome do Produto</label>
                <input
                  type="text"
                  required
                  placeholder="Batom líquido matte velvet #04"
                  value={newProductName}
                  onChange={(e) => setNewProductName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2 px-3 text-xs text-slate-800 placeholder-slate-400 focus:ring-1 focus:ring-slate-300 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Categoria</label>
                  <select
                    value={newProductCategory}
                    onChange={(e) => setNewProductCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2 px-3 text-xs text-slate-600 font-bold"
                  >
                    <option value="Lábios">Lábios</option>
                    <option value="Olhos">Olhos</option>
                    <option value="Pele">Pele</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Custo Unitário (R$)</label>
                  <input
                    type="number"
                    step="0.10"
                    min="0.50"
                    required
                    value={newProductCost}
                    onChange={(e) => setNewProductCost(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2 px-3 text-xs font-bold text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Estoque Inicial</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newProductStock}
                    onChange={(e) => setNewProductStock(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2 px-3 text-xs font-semibold text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Alerta Baixo Estoque</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newProductAlert}
                    onChange={(e) => setNewProductAlert(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2 px-3 text-xs font-semibold text-slate-800"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsNewProductModalOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-750 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors cursor-pointer shadow-xs"
                >
                  Cadastrar Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEW TRANSACTION MODAL */}
      {isNewSaleModalOpen && (
        <div id="modal-sale" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-xl border border-slate-100 animate-scale-up">
            <div className="bg-pink-600 text-white p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider">Registrar Venda Realizada</h3>
              <p className="text-[10px] text-pink-100 mt-0.5 font-medium">Calcula tarifas e custos unificados de combustíveis e rateios em tempo real.</p>
            </div>
            
            <form onSubmit={handleRegisterSale} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Customer Details */}
                <div className="space-y-4">
                  <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider border-b pb-1">Pesquisa de Comprador (Fidelidade)</h4>
                  
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">ID / E-mail Comprador</label>
                    <input
                      type="text"
                      required
                      placeholder="maria@hotmail.com"
                      value={saleCustomerId}
                      onChange={(e) => setSaleCustomerId(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2 px-3 text-xs text-slate-800 focus:ring-1 focus:ring-pink-300 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Nome de Exibição</label>
                    <input
                      type="text"
                      required
                      placeholder="Maria Souza"
                      value={saleCustomerName}
                      onChange={(e) => setSaleCustomerName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2 px-3 text-xs text-slate-800 focus:ring-1 focus:ring-pink-300 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Telefone WhatsApp (Opcional)</label>
                    <input
                      type="text"
                      placeholder="11999998888"
                      value={saleCustomerPhone}
                      onChange={(e) => setSaleCustomerPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2 px-3 text-xs text-slate-800 focus:ring-1 focus:ring-pink-300 font-medium"
                    />
                  </div>
                </div>

                {/* Operational Details */}
                <div className="space-y-3">
                  <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider border-b pb-1">Item & Canal de Anúncio</h4>
                  
                  <div>
                    <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Maquiagem Selecionada</label>
                    <select
                      required
                      value={saleProductId}
                      onChange={(e) => setSaleProductId(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2.5 px-3 text-xs text-slate-600 font-bold"
                    >
                      <option value="">Selecione o Item...</option>
                      {products.map(p => (
                        <option key={p.id} value={p.id} disabled={p.stock === 0}>
                          {p.name} (Custo R$ {p.cost.toFixed(2)} - {p.stock} un em estoque)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Quantidade</label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={saleQuantity}
                        onChange={(e) => setSaleQuantity(Number(e.target.value))}
                        className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2 px-3 text-xs font-bold text-slate-800 focus:ring-1 focus:ring-pink-300"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Plataforma</label>
                      <select
                        value={salePlatform}
                        onChange={(e) => setSalePlatform(e.target.value as any)}
                        className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2.5 px-3 text-xs text-slate-750 text-slate-705 font-bold"
                      >
                        <option value="Shopee">Shopee</option>
                        <option value="Mercado Livre">Mercado Livre</option>
                      </select>
                    </div>
                  </div>

                  {/* Calculations Preview widget */}
                  {saleProductId && (
                    <div className="bg-pink-50/50 p-3 rounded-2xl border border-pink-100/45 text-[10px] text-slate-700 space-y-1.5 font-semibold">
                      <div className="flex justify-between">
                        <span>Faturamento Bruto:</span>
                        <span className="font-extrabold text-slate-900">R$ {(10.00 * saleQuantity).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-slate-400 font-normal">
                        <span>Tarifa Canal:</span>
                        <span>R$ {draftPlatformFee.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-slate-400 font-normal">
                        <span>Rateio Logístico Gasolina:</span>
                        <span>R$ {(0.50 * saleQuantity).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between border-t border-pink-100 pt-1.5 text-xs">
                        <span className="font-bold text-slate-850">Retorno Líquido Real:</span>
                        <span className="font-extrabold text-emerald-600">R$ {draftNetProfit.toFixed(2)}</span>
                      </div>
                    </div>
                  )}

                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsNewSaleModalOpen(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!saleProductId}
                  className="bg-pink-500 hover:bg-pink-600 disabled:opacity-50 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors cursor-pointer shadow-xs"
                >
                  Registrar Faturamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

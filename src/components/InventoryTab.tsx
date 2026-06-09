import React from "react";
import { Plus, Search, Filter } from "lucide-react";
import { Product } from "../types";

interface InventoryTabProps {
  products: Product[];
  stockSearch: string;
  setStockSearch: (val: string) => void;
  categoryFilter: string;
  setCategoryFilter: (val: string) => void;
  setIsNewProductModalOpen: (open: boolean) => void;
  handleQuickStockAdjust: (prodId: string, delta: number) => void;
}

export default function InventoryTab({
  products,
  stockSearch,
  setStockSearch,
  categoryFilter,
  setCategoryFilter,
  setIsNewProductModalOpen,
  handleQuickStockAdjust
}: InventoryTabProps) {
  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-sm font-bold text-slate-800">Controle do Catálogo de Maquiagens</h2>
            <p className="text-xs text-slate-500 mt-0.5">Defina e monitore preços, lotes e limites de alerta no fornecedor.</p>
          </div>
          
          <button
            onClick={() => setIsNewProductModalOpen(true)}
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Cadastrar Maquiagem
          </button>
        </div>

        {/* Filters / Search box */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar pelo nome..."
              value={stockSearch}
              onChange={(e) => setStockSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2.5 pl-9 pr-4 text-xs placeholder-slate-400 focus:ring-2 focus:ring-slate-100"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-slate-400 shrink-0" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2.5 px-3 text-xs text-slate-600 font-bold"
            >
              <option value="Todos">Todas as Categorias</option>
              <option value="Lábios">Lábios</option>
              <option value="Olhos">Olhos</option>
              <option value="Pele">Pele</option>
            </select>
          </div>
          <div className="text-xs text-slate-400 flex items-center justify-end font-mono">
            Catalogo: {products.length} itens cadastrados
          </div>
        </div>

        {/* Products Minimalist Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-100">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-400 border-b border-slate-100">
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Maquiagem</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Categoria</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Custo Inicial</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px] text-center">Nível de Estoque</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px] text-center">Unidades Vendidas</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Margem Unit. Estimada</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px] text-right">Ajustar Quantidade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {products
                .filter(p => {
                  const matchSearch = p.name.toLowerCase().includes(stockSearch.toLowerCase());
                  const matchCat = categoryFilter === "Todos" || p.category === categoryFilter;
                  return matchSearch && matchCat;
                })
                .map(prod => {
                  const isLowStock = prod.stock <= prod.alertThreshold;
                  const sampleFee = 3.40;
                  const defaultNetProfit = 10.00 - prod.cost - sampleFee - 0.50;
                  const marginPercent = (defaultNetProfit / 10.00) * 100;

                  return (
                    <tr key={prod.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl bg-slate-100 p-1.5 rounded-lg shrink-0">{prod.imageUrl || "💄"}</span>
                          <div>
                            <p className="font-bold text-slate-800">{prod.name}</p>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">ID: {prod.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded-md">
                          {prod.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-bold text-slate-700 whitespace-nowrap">
                        R$ {prod.cost.toFixed(2)}
                      </td>
                      <td className="py-4 px-6 text-center whitespace-nowrap">
                        <span className={`inline-block font-bold px-2.5 py-1 rounded-full text-[10px] ${
                          isLowStock 
                            ? "bg-red-50 text-red-600 border border-red-100" 
                            : "bg-emerald-50 text-emerald-700"
                        }`}>
                          {prod.stock} un
                        </span>
                        {isLowStock && (
                          <p className="text-[9px] text-red-500 font-semibold mt-1">Abaixo do limite ({prod.alertThreshold})</p>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center font-semibold text-slate-600 whitespace-nowrap">
                        {prod.sold} un
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="font-bold text-pink-600">
                            R$ {defaultNetProfit.toFixed(2)} líquido
                          </span>
                          <span className="text-[10px] text-emerald-600 font-semibold">
                            {marginPercent.toFixed(0)}% margem
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end space-x-1">
                          <button
                            onClick={() => handleQuickStockAdjust(prod.id, -5)}
                            className="h-7 w-7 text-xs bg-slate-55 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                            title="Remover 5"
                          >
                            -5
                          </button>
                          <button
                            onClick={() => handleQuickStockAdjust(prod.id, -1)}
                            className="h-7 w-7 text-xs bg-slate-55 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                            title="Remover 1"
                          >
                            -1
                          </button>
                          <button
                            onClick={() => handleQuickStockAdjust(prod.id, 1)}
                            className="h-7 w-7 text-xs bg-slate-55 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                            title="Adicionar 1"
                          >
                            +1
                          </button>
                          <button
                            onClick={() => handleQuickStockAdjust(prod.id, 10)}
                            className="h-7 w-7 text-xs bg-pink-50 border border-pink-100 rounded-lg flex items-center justify-center font-bold text-pink-600 hover:bg-pink-100 cursor-pointer"
                            title="Adicionar 10"
                          >
                            +10
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

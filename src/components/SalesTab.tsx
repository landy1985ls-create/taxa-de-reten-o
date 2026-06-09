import React from "react";
import { Plus, Calendar } from "lucide-react";
import { Sale } from "../types";

interface SalesTabProps {
  sales: Sale[];
  salesPlatformFilter: string;
  setSalesPlatformFilter: (val: string) => void;
  setIsNewSaleModalOpen: (open: boolean) => void;
}

export default function SalesTab({
  sales,
  salesPlatformFilter,
  setSalesPlatformFilter,
  setIsNewSaleModalOpen
}: SalesTabProps) {
  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-sm font-bold text-slate-800">Registro Integrado de Vendas</h2>
            <p className="text-xs text-slate-500 mt-0.5">Analise o retorno real e faturamento deduzido das comissões de canal.</p>
          </div>
          
          <button
            onClick={() => setIsNewSaleModalOpen(true)}
            className="bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Registrar Nova Venda
          </button>
        </div>

        {/* Filters for platform */}
         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Filtrar por Canal</label>
            <select
              value={salesPlatformFilter}
              onChange={(e) => setSalesPlatformFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 outline-none rounded-xl py-2.5 px-3 text-xs text-slate-600 font-medium"
            >
              <option value="Todos">Todos os Canais</option>
              <option value="Mercado Livre">Mercado Livre</option>
              <option value="Shopee">Shopee</option>
            </select>
          </div>

          <div className="sm:col-span-2 text-right flex flex-col justify-end text-xs text-slate-400">
            <p>As taxas das plataformas no valor de R$ 10,00 por produto vendido são calculadas automaticamente.</p>
            <p className="font-semibold text-pink-600 mt-0.5">Despesas de postagem e gasolina inclusas no cálculo de Lucro Líquido Real.</p>
          </div>
        </div>

        {/* Minimalist table list of sales */}
        <div className="overflow-x-auto rounded-xl border border-slate-100">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-400 border-b border-slate-100">
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Venda / Data</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Cliente</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Maquiagem Vendida</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px] text-center">Quant.</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Canal</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Bruto</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Comissão Canal</th>
                <th className="py-3.5 px-6 font-semibold uppercase tracking-wider text-[10px]">Retorno Caixa Real</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {sales
                .filter(s => salesPlatformFilter === "Todos" || s.platform === salesPlatformFilter)
                .map(sale => {
                  const dateFormatted = new Date(sale.date).toLocaleDateString("pt-BR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  });

                  return (
                    <tr key={sale.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="py-4 px-6 whitespace-nowrap">
                        <p className="font-bold text-slate-800">{sale.id}</p>
                        <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5 font-normal">
                          <Calendar className="h-3 w-3" />
                          {dateFormatted}
                        </p>
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <p className="font-bold text-slate-800">{sale.customerName}</p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5 font-normal">{sale.customerId}</p>
                      </td>
                      <td className="py-4 px-6 text-slate-700 font-bold">
                        {sale.productName}
                      </td>
                      <td className="py-4 px-6 text-center font-bold text-slate-800 whitespace-nowrap">
                        {sale.quantity}x
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          sale.platform === "Mercado Livre"
                            ? "bg-yellow-50 text-yellow-800 border border-yellow-100"
                            : "bg-orange-50 text-orange-850 text-orange-800 border border-orange-100"
                        }`}>
                          {sale.platform === "Mercado Livre" ? "💛" : "🧡"}
                          {sale.platform}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-bold text-slate-700 whitespace-nowrap">
                        R$ {(sale.price * sale.quantity).toFixed(2)}
                      </td>
                      <td className="py-4 px-6 text-slate-400 whitespace-nowrap font-mono">
                        R$ {sale.platformFee.toFixed(2)}
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className="font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100/20">
                          R$ {sale.netProfit.toFixed(2)}
                        </span>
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

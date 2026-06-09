import React from "react";
import { Users, ChevronRight, MessageSquare, CheckCircle2, Copy, Send } from "lucide-react";

interface CohortsTabProps {
  cohorts: Array<{
    cohortMonth: string;
    newCustomersCount: number;
    monthsActive: { [key: number]: number };
    retentionRates: { [key: number]: number };
  }>;
  customers: Array<{
    id: string;
    name: string;
    phone?: string;
    engagementStatus: "Fiel (VIP)" | "Ativo (Frequente)" | "Em Risco (Lapsed)" | "Novo";
    purchasesCount: number;
    totalProfit: number;
  }>;
  selectedCustomer: any;
  setSelectedCustomer: (cust: any) => void;
  copiedText: boolean;
  setCopiedText: (copied: boolean) => void;
  generateEngagementMessage: (name: string, status: string) => string;
}

export default function CohortsTab({
  cohorts,
  customers,
  selectedCustomer,
  setSelectedCustomer,
  copiedText,
  setCopiedText,
  generateEngagementMessage
}: CohortsTabProps) {
  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
        <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 animate-pulse">
          <Users className="h-5 w-5 text-pink-605 text-pink-500" />
          Matriz de Retenção de Clientes (Cohorts Index)
        </h2>
        <p className="text-xs text-slate-500 mt-1.5 max-w-4xl leading-relaxed">
          Cada linha de coorte representa um grupo de clientes que fizeram a sua primeira compra no mesmo mês. 
          Rastreie a frequência percentual de recompra dessas consumidoras ao longo dos meses consecutivos. 
          Isso define a **taxa de lealdade pós-venda** vital para projetar o crescimento sem gastar mais com marketing.
        </p>
      </div>

      {/* Cohorts Heatmap Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm overflow-hidden">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Grelha de Retenção de Clientes por Mês</h3>
        
        <div className="overflow-x-auto rounded-xl border border-slate-100">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-400 border-b border-slate-100">
                <th className="py-3.5 px-6 font-semibold uppercase text-[10px] tracking-wider">Mês de Entrada (Coorte)</th>
                <th className="py-3.5 px-6 font-semibold text-center uppercase text-[10px] tracking-wider">Novos Clientes</th>
                <th className="py-3.5 px-6 text-center font-semibold uppercase text-[10px] bg-slate-100/50">Mês 0</th>
                <th className="py-3.5 px-6 text-center font-semibold uppercase text-[10px]">Mês 1</th>
                <th className="py-3.5 px-6 text-center font-semibold uppercase text-[10px]">Mês 2</th>
                <th className="py-3.5 px-6 text-center font-semibold uppercase text-[10px]">Mês 3</th>
                <th className="py-3.5 px-6 text-center font-semibold uppercase text-[10px]">Mês 4+</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {cohorts.map(coh => {
                const [year, month] = coh.cohortMonth.split("-");
                const monthName = new Date(Number(year), Number(month) - 1, 1).toLocaleDateString("pt-BR", {
                  month: "long",
                  year: "numeric"
                });

                const getBGColor = (rate: number, colIndex: number) => {
                  if (colIndex === 0) return "bg-pink-50 text-pink-600 font-bold border border-pink-100";
                  if (rate === 0) return "bg-slate-50 text-slate-300";
                  if (rate < 25) return "bg-pink-50/50 text-pink-600 font-semibold";
                  if (rate < 50) return "bg-pink-100/60 text-pink-700 font-bold";
                  return "bg-pink-200/80 text-pink-900 font-bold";
                };

                return (
                  <tr key={coh.cohortMonth} className="hover:bg-slate-50/20">
                    <td className="py-4 px-6 font-bold text-slate-800 capitalize whitespace-nowrap">
                      {monthName}
                    </td>
                    <td className="py-4 px-6 text-center whitespace-nowrap bg-slate-50 text-slate-750 text-slate-705 font-bold">
                      {coh.newCustomersCount} novos
                    </td>
                    {[0, 1, 2, 3, 4].map(idx => {
                      const rate = coh.retentionRates[idx] || 0;
                      const count = coh.monthsActive[idx] || 0;
                      return (
                        <td key={idx} className="py-4 px-3 text-center">
                          <div className={`py-2 px-1 rounded-xl text-center shadow-2xs ${getBGColor(rate, idx)}`}>
                            <span className="block text-[10.5px]">{rate.toFixed(0)}%</span>
                            <span className="block text-[8px] opacity-75 mt-0.5 font-light">{count} un</span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Heatmap Legend */}
        <div className="mt-4 flex items-center justify-end space-x-4 text-[9px] text-slate-400 font-bold uppercase tracking-wider">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 bg-slate-100 inline-block border border-slate-200 rounded"></span> Sem retorno
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 bg-pink-50 inline-block border border-pink-100/30 rounded"></span> 1% - 24%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 bg-pink-100 inline-block rounded"></span> 25% - 49%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 bg-pink-200 inline-block rounded"></span> 50%+ Fidelidade
          </span>
        </div>
      </div>

      {/* Split Row for Customer Selection Outreach */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Customer Directory */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col h-[490px]">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">Carteira de Clientes</h3>
          <p className="text-xs text-slate-400 mb-4">Escolha uma consumidora para disparar cupons e lembretes.</p>
          
          <div className="space-y-2 overflow-y-auto flex-1 pr-1">
            {customers.map(cust => {
              const statusColors = {
                "Fiel (VIP)": "bg-pink-50 text-pink-600 border border-pink-105 border-pink-100",
                "Ativo (Frequente)": "bg-emerald-50 text-emerald-700 border border-emerald-100",
                "Em Risco (Lapsed)": "bg-amber-50 text-amber-700 border border-amber-100",
                "Novo": "bg-blue-50 text-blue-700 border border-blue-100"
              };

              return (
                <button
                  key={cust.id}
                  onClick={() => {
                    setSelectedCustomer(cust);
                    setCopiedText(false);
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border flex items-center justify-between transition-all cursor-pointer ${
                    selectedCustomer?.id === cust.id
                      ? "bg-slate-900 border-slate-900 text-white shadow-md shadow-slate-100"
                      : "bg-white text-slate-700 hover:bg-slate-50/50 border-slate-100"
                  }`}
                >
                  <div className="min-w-0 flex-1 pr-2">
                    <p className="text-xs font-bold truncate">{cust.name}</p>
                    <p className={`text-[9px] mt-0.5 font-mono truncate ${selectedCustomer?.id === cust.id ? "text-slate-300" : "text-slate-400"}`}>
                      {cust.id}
                    </p>
                    <div className="flex items-center gap-1.5 mt-2">
                      <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                        selectedCustomer?.id === cust.id 
                          ? "bg-slate-800 border border-slate-700 text-pink-300 font-extrabold" 
                          : statusColors[cust.engagementStatus]
                      }`}>
                        {cust.engagementStatus}
                      </span>
                      <span className="text-[10px] opacity-75">{cust.purchasesCount} {cust.purchasesCount === 1 ? "pedido" : "pedidos"}</span>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-40 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Central de Pós-Venda Panel */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm lg:col-span-2 h-[490px] flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-4">Gerador de Mensagem & Integração Pós-Venda</h3>
            
            {selectedCustomer ? (
              <div className="space-y-4">
                
                {/* Profiles details */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="min-w-0">
                    <span className="text-[8px] text-slate-450 text-slate-400 font-bold uppercase tracking-wider block">Nome</span>
                    <span className="text-xs font-bold text-slate-800 truncate block mt-0.5">{selectedCustomer.name}</span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[8px] text-slate-450 text-slate-400 font-bold uppercase tracking-wider block">Identificador</span>
                    <span className="text-xs font-mono font-bold text-slate-600 truncate block mt-0.5">{selectedCustomer.id}</span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[8px] text-slate-450 text-slate-400 font-bold uppercase tracking-wider block">WhatsApp</span>
                    <span className="text-xs font-semibold text-slate-800 truncate block mt-0.5">{selectedCustomer.phone || "Não informado"}</span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[8px] text-slate-450 text-slate-400 font-bold uppercase tracking-wider block">Lucro Retornado</span>
                    <span className="text-xs font-bold text-emerald-600 block mt-0.5">R$ {selectedCustomer.totalProfit.toFixed(2)}</span>
                  </div>
                </div>

                {/* Textarea Template area */}
                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                    <MessageSquare className="h-4 w-4 text-pink-500" />
                    Sugestão de Script Fidelização
                  </h4>
                  <p className="text-[10px] text-slate-400 mb-3">
                    Personalize o nome e envie diretamente cupom dinâmico ou link de kit promocional do Mercado Livre e Shopee.
                  </p>

                  <textarea
                    readOnly
                    value={generateEngagementMessage(selectedCustomer.name, selectedCustomer.engagementStatus)}
                    className="w-full h-32 bg-slate-50 border border-slate-205 border-slate-200 outline-none rounded-2xl p-3.5 text-xs text-slate-600 leading-relaxed font-semibold resize-none scrollbar-none"
                  />

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generateEngagementMessage(selectedCustomer.name, selectedCustomer.engagementStatus));
                        setCopiedText(true);
                        setTimeout(() => setCopiedText(false), 2000);
                      }}
                      className="bg-slate-900 hover:bg-slate-850 hover:bg-slate-800 text-white text-xs font-bold py-2.5 px-4.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                    >
                      {copiedText ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Texto Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copiar Script</span>
                        </>
                      )}
                    </button>
                    
                    {selectedCustomer.phone && (
                      <a
                        href={`https://api.whatsapp.com/send?phone=55${selectedCustomer.phone.replace(/\D/g, "")}&text=${encodeURIComponent(
                          generateEngagementMessage(selectedCustomer.name, selectedCustomer.engagementStatus)
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-4.5 rounded-xl flex items-center gap-1.5 transition-all shadow-xs"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Disparar WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            ) : (
              <div className="text-center py-24 bg-slate-50 rounded-2xl border border-dashed border-slate-205 border-slate-200 flex flex-col items-center justify-center">
                <Users className="h-10 w-10 text-slate-300 mb-2" />
                <p className="text-xs text-slate-400 max-w-xs">Selecione qualquer cliente da carteira ao lado para carregar o disparador de pós-venda.</p>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}

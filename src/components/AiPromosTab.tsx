import React from "react";
import { Sparkles, RefreshCw, AlertTriangle, Building2, Users } from "lucide-react";
import { GeminiInsight } from "../types";

interface AiPromosTabProps {
  geminiInsights: GeminiInsight[];
  retentionTips: string[];
  isAiLoading: boolean;
  aiError: string | null;
  fetchGeminiPromotions: () => void;
}

export default function AiPromosTab({
  geminiInsights,
  retentionTips,
  isAiLoading,
  aiError,
  fetchGeminiPromotions
}: AiPromosTabProps) {
  return (
    <div className="space-y-6 animate-fade-in text-slate-800">
      
      {/* Indigo Banner header */}
      <div className="bg-indigo-600 rounded-2xl p-6 text-white relative shadow-md shadow-indigo-100">
        <div className="absolute top-0 right-0 p-6 opacity-[0.05]">
          <Sparkles className="h-24 w-24" />
        </div>

        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-1.5 bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold text-indigo-105 tracking-wider mb-4">
            <Sparkles className="h-3.5 w-3.5 text-pink-300" />
            <span>Modelo Ativo: Gemini Flash SDK</span>
          </div>
          <h2 className="text-lg font-bold">Assistente Inteligente de Promoções e Kits de Maquiagem</h2>
          <p className="text-xs text-indigo-100 mt-2 leading-relaxed">
            Ao correlacionar o custo unitário do lote, combustível de viagem, capital inicial limitado e comissão de venda (ex: R$ 3.40 Shopee, R$ 6.60 ML),
            o Gemini ajuda a formular estratégias de cupom ou promoções ideais com cálculo de margens unificadas de R$ 10.00.
          </p>

          <div className="mt-6">
            <button
              onClick={fetchGeminiPromotions}
              disabled={isAiLoading}
              className="bg-white hover:bg-slate-50 text-indigo-750 text-indigo-700 disabled:opacity-50 text-xs font-bold py-2.5 px-5 rounded-xl flex items-center gap-2 transition-all shadow-sm cursor-pointer"
            >
              {isAiLoading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin text-indigo-650 text-indigo-600" />
                  <span>Calculando Margens de Kit...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 text-indigo-600" />
                  <span>Gerar Novas Sugestões do Dia</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Error alert panel */}
      {aiError && (
        <div className="p-4 bg-red-50 rounded-xl border border-red-155 border-red-100 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-red-800">Falha ao chamar API de Inteligência</h4>
            <p className="text-[11px] text-red-700 mt-0.5 leading-relaxed">{aiError}</p>
          </div>
        </div>
      )}

      {/* Loading state indicator */}
      {isAiLoading ? (
        <div className="py-24 text-center">
          <p className="text-xs font-bold text-indigo-700 flex items-center justify-center gap-2 animate-pulse font-semibold">
            <Sparkles className="h-5 w-5 text-pink-500" />
            Analisando o faturamento bruto e taxa de retenção por canal de comissão...
          </p>
          <p className="text-[10px] text-slate-400 mt-1">Computando margem de lucro deduzida dos custos logísticos de R$ 0.50 rateados...</p>
        </div>
      ) : (
        <div className="space-y-6">
          
          {/* Insights dynamic grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {geminiInsights.map((insight, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col justify-between hover:border-slate-200 transition-colors">
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-pink-50 text-pink-600 uppercase tracking-wider">
                      {insight.tipo}
                    </span>
                    <span className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full ${
                      insight.impactoEstimado === "Alto" ? "bg-emerald-50 text-emerald-600 border border-emerald-100/30" : "bg-indigo-50 text-indigo-650"
                    }`}>
                      Impacto: {insight.impactoEstimado}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-800 mt-3">{insight.titulo}</h4>
                  
                  <p className="text-xs text-slate-450 text-slate-400 mt-2 leading-relaxed">
                    {insight.descricao}
                  </p>

                  <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block">Como Aplicar</span>
                    <p className="text-[11px] text-slate-655 text-slate-600 font-bold mt-0.5 leading-relaxed">{insight.detalhesPraticos}</p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-550 text-slate-500 font-semibold flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-slate-400" /> {insight.canal}
                  </span>
                  <span className="font-bold text-emerald-600">
                    Margem: {insight.margemProjetada}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Tips checklist card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-4 flex items-center gap-1.5 font-bold">
              <Users className="h-5 w-5 text-pink-500" />
              Conselhos de Pós-Venda Recomendados do Gemini
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {retentionTips.map((tip, index) => (
                <div key={index} className="flex gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100/40">
                  <span className="h-5 w-5 bg-pink-50 text-pink-600 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

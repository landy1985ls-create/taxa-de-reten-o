import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with custom User-Agent as instructed
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Gemini endpoint to generate promotion suggestions based on stock, sales history, margins, and goals
app.post("/api/promotions", async (req, res) => {
  try {
    const { products, sales, pickupCosts, initialInvestment } = req.body;

    // Safety check for Gemini API key
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      return res.status(400).json({
        error: "A chave de API do Gemini (GEMINI_API_KEY) não está configurada corretamente nos Secrets da plataforma."
      });
    }

    const systemPrompt = `Você é um analista de negócios e especialista em e-commerce (Mercado Livre e Shopee) focado no mercado de maquiagem popular de R$ 10,00 no Brasil.
Seu objetivo é sugerir promoções acionáveis, estratégias de engajamento e melhorias na taxa de retenção de clientes.
Considere as seguintes informações do negócio:
- Investimento Inicial total de R$ 1.000,00.
- Modelo de negócio: Maquiagem a preço fixo de venda de R$ 10,00.
- Canais de Venda: Mercado Livre e Shopee.
- Custos operacionais integrados (custo de reposição + taxas das plataformas + taxas de transporte para buscar no fornecedor).`;

    const prompt = `Analise os dados atuais do meu negócio e sugira as 3 melhores promoções ou ações baseadas nos dados reais abaixo:

PRODUTOS EM ESTOQUE:
${JSON.stringify(products, null, 2)}

HISTÓRICO DE VENDAS RECENTE:
${JSON.stringify(sales, null, 2)}

OUTROS DADOS OPERACIONAIS:
- Custos de Retirada do Fornecedor (Combustível/transporte): R$ ${pickupCosts || 0}
- Investimento Inicial Total: R$ ${initialInvestment || 1000}

Gere uma resposta em formato JSON contendo soluções práticas de marketing, sugestões de novos kits com preços, estratégias de fidelização e cupons de retenção sugeridos de acordo com o seguinte esquema JSON exato:

{
  "insights": [
    {
      "titulo": "Nome Curto e Atraente da Ação",
      "canal": "Mercado Livre / Shopee / Ambos",
      "tipo": "Kit/Desconto/Fidelidade",
      "descricao": "Descrição detalhada explicando o porquê e como aplicar.",
      "impactoEstimado": "Alto/Médio/Baixo",
      "margemProjetada": "Explicação curta da margem",
      "detalhesPraticos": "Exemplo prático de cupom ou combinação de produtos"
    }
  ],
  "dicasRetencao": [
    "Dica prática de pós-venda para reter clientes (ex: mensagem, brindes, cartões físicos)",
    "Estratégia para Shopee/ML focando em recorrência de compras"
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["insights", "dicasRetencao"],
          properties: {
            insights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["titulo", "canal", "tipo", "descricao", "impactoEstimado", "margemProjetada", "detalhesPraticos"],
                properties: {
                  titulo: { type: Type.STRING },
                  canal: { type: Type.STRING },
                  tipo: { type: Type.STRING },
                  descricao: { type: Type.STRING },
                  impactoEstimado: { type: Type.STRING },
                  margemProjetada: { type: Type.STRING },
                  detalhesPraticos: { type: Type.STRING }
                }
              }
            },
            dicasRetencao: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const textResponse = response.text;
    if (!textResponse) {
      throw new Error("Resposta de conteúdo gerada pelo Gemini está vazia");
    }

    res.json(JSON.parse(textResponse));
  } catch (error: any) {
    console.error("Erro na API de Promoções Gemini:", error);
    res.status(500).json({
      error: "Ocorreu um erro no processador de IA do Gemini.",
      details: error.message || String(error)
    });
  }
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

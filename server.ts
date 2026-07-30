import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Initialize Gemini AI Client lazily/safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "Mission Report AI Server" });
});

// AI Endpoint: Enhance missionary text / testimonies
app.post("/api/ai/enhance-text", async (req, res) => {
  try {
    const { originalText, targetAudience = "mantenedores e igreja enviadora", style = "edificante e claro" } = req.body;

    if (!originalText || typeof originalText !== "string") {
      return res.status(400).json({ error: "originalText is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key not configured. Returning original text.",
        enhancedText: originalText,
      });
    }

    const prompt = `Você é um editor sênior de publicações missionárias e jornalismo cristão.
Melhore e refine o seguinte relato do campo missionário. Mantenha a veracidade e o tom espiritual/empático, corrigindo a gramática, melhorando o fluxo de leitura e tornando o depoimento cativante para ${targetAudience}. O estilo deve ser ${style}.

Texto original:
"${originalText}"

Responda APENAS com o texto melhorado em português, sem explicações adicionais nem aspas em volta.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    const enhancedText = response.text ? response.text.trim() : originalText;
    res.json({ enhancedText });
  } catch (error: any) {
    console.error("Error in /api/ai/enhance-text:", error);
    res.status(500).json({
      error: "Failed to enhance text with AI",
      details: error.message,
    });
  }
});

// AI Endpoint: Generate titles, subtitles, and pull-quotes for magazine report
app.post("/api/ai/generate-titles", async (req, res) => {
  try {
    const { missionName, location, activitiesSummary } = req.body;

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key not configured.",
        suggestions: {
          mainTitle: `Relatório de Campo: ${missionName || "Missões"}`,
          subtitle: `Impactando vidas em ${location || "campo missionário"}`,
          pullQuotes: ["O amor em ação transforma histórias e comunidades."],
        },
      });
    }

    const prompt = `Você é um diretor de arte e redator de revistas missionárias profissionais.
Com base nas seguintes informações do campo:
- Nome/Família Missionária: ${missionName || "Missionário no Campo"}
- Localização/Campo: ${location || "Campo Missionário"}
- Resumo das Atividades: ${activitiesSummary || "Atividades evangelísticas, sociais e comunitárias"}

Gere sugestões de títulos e frases de impacto para a capa e matérias da revista.
Retorne um JSON com o seguinte formato:
{
  "mainTitle": "Título principal da capa (curto, forte e inspirador)",
  "subtitle": "Subtítulo explicativo com local ou período",
  "editorialQuote": "Uma citação marcante/espiritual para o editorial",
  "pullQuotes": ["Frase de destaque 1 para página interna", "Frase de destaque 2 para página interna"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mainTitle: { type: Type.STRING },
            subtitle: { type: Type.STRING },
            editorialQuote: { type: Type.STRING },
            pullQuotes: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["mainTitle", "subtitle", "editorialQuote", "pullQuotes"],
        },
      },
    });

    let jsonResult = {};
    if (response.text) {
      try {
        jsonResult = JSON.parse(response.text.trim());
      } catch (e) {
        console.error("Failed to parse JSON response:", response.text);
      }
    }

    res.json(jsonResult);
  } catch (error: any) {
    console.error("Error in /api/ai/generate-titles:", error);
    res.status(500).json({ error: "Failed to generate titles", details: error.message });
  }
});

// AI Endpoint: Auto-Diagram Magazine Layout Structure
app.post("/api/ai/layout-magazine", async (req, res) => {
  try {
    const { missionaryInfo, activities, prayerRequests } = req.body;

    const ai = getGeminiClient();

    const fallbackLayout = {
      themeName: "Editorial Clássico",
      headerVerse: "Grão de mostarda que cresce e dá frutos abundantes.",
      editorMessage: `Estimados parceiros e mantenedores, compartilhamos com alegria as realizações deste período no campo. Obrigado por estarem conosco nesta jornada.`,
      sections: (activities || []).map((act: any, idx: number) => ({
        id: act.id || `sec-${idx}`,
        activityId: act.id,
        layoutType: idx % 2 === 0 ? "two_columns_photo_right" : "full_width_photo_left",
        title: act.title,
        highlightText: act.description ? act.description.slice(0, 200) + "..." : "",
        photoAlignment: idx % 2 === 0 ? "right" : "left",
      })),
      prayerSectionTitle: "Motivos de Oração & Agradecimento",
      financialCalloutText: "Sua fidelidade em oração e contribuição financeira torna este trabalho possível no campo.",
    };

    if (!ai) {
      return res.json({ layout: fallbackLayout });
    }

    const prompt = `Você é um especialista em diagramação de revistas editoriais.
Com base na lista de atividades do missionário, crie uma estrutura harmoniosa de layout de revista.
Atividades fornecidas: ${JSON.stringify(activities || [])}
Missão: ${missionaryInfo?.name || "Missão"} em ${missionaryInfo?.fieldLocation || "Campo"}

Organize as matérias alternando o posicionamento visual das fotos (esquerda, direita, destaque central) para dar ritmo de leitura fluida.

Retorne em formato JSON:
{
  "themeName": "Nome do estilo",
  "headerVerse": "Versículo inspirador adequado ao tema das atividades",
  "editorMessage": "Carta ou mensagem curta do missionário de abertura",
  "sections": [
    {
      "activityId": "id da atividade correspondente",
      "layoutType": "one_column | two_columns_photo_right | full_width_photo_left | highlight_quote_grid",
      "title": "Título ajustado e marcante para esta página/matéria",
      "highlightText": "Resumo ou citação de destaque",
      "photoAlignment": "left | right | center | top"
    }
  ],
  "prayerSectionTitle": "Título para a seção de oração",
  "financialCalloutText": "Mensagem carinhosa de agradecimento e convite aos mantenedores"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            themeName: { type: Type.STRING },
            headerVerse: { type: Type.STRING },
            editorMessage: { type: Type.STRING },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  activityId: { type: Type.STRING },
                  layoutType: { type: Type.STRING },
                  title: { type: Type.STRING },
                  highlightText: { type: Type.STRING },
                  photoAlignment: { type: Type.STRING },
                },
                required: ["activityId", "layoutType", "title", "highlightText", "photoAlignment"],
              },
            },
            prayerSectionTitle: { type: Type.STRING },
            financialCalloutText: { type: Type.STRING },
          },
          required: ["themeName", "headerVerse", "editorMessage", "sections", "prayerSectionTitle", "financialCalloutText"],
        },
      },
    });

    let layoutResult = fallbackLayout;
    if (response.text) {
      try {
        layoutResult = JSON.parse(response.text.trim());
      } catch (e) {
        console.error("Failed to parse layout JSON:", response.text);
      }
    }

    res.json({ layout: layoutResult });
  } catch (error: any) {
    console.error("Error in /api/ai/layout-magazine:", error);
    res.status(500).json({ error: "Failed to create magazine layout", details: error.message });
  }
});

// AI Endpoint: Social Media Summary Generator
app.post("/api/ai/social-summary", async (req, res) => {
  try {
    const { reportTitle, missionaryName, activitiesCount, highlights } = req.body;

    const ai = getGeminiClient();
    if (!ai) {
      return res.json({
        summary: `🙌 confira o novo relatório de atividades da missão ${missionaryName || "no campo"}! ${highlights || "Deus tem feito coisas incríveis."} #Missões #MissionReportAI #ReinoEmAção`,
      });
    }

    const prompt = `Gere uma publicação resumida e engajadora para WhatsApp e Instagram sobre o novo relatório missionário:
- Título do Relatório: ${reportTitle || "Relatório do Campo"}
- Missionário: ${missionaryName || "Missionário"}
- Destaques do Período: ${highlights || "Atividades e evangelismo no campo"}

Inclua emojis, pontos-chave resumidos, pedido de oração e hashtags relevantes em português.
Responda APENAS com o texto da postagem pronto para copiar.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    const summary = response.text ? response.text.trim() : "";
    res.json({ summary });
  } catch (error: any) {
    console.error("Error in /api/ai/social-summary:", error);
    res.status(500).json({ error: "Failed to generate social summary", details: error.message });
  }
});

async function startServer() {
  // Vite integration for development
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
    console.log(`Mission Report AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

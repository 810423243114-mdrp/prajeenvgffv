import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

// Ensure the API key is retrieved safely. We fall back to a mock handler or environment if not configured.
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set. AI interactions will work in fallback mode.");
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
};

const ai = getGeminiClient();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API 1: AI Agent chat helper
  app.post("/api/agent/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required." });
      }

      if (!ai) {
        // Fallback responses in case API key is missing
        const lastMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";
        let reply = "Hello! I am Prajeen's AI assistant. (API key not configured, running in local preview mode). ";
        if (lastMessage.includes("project") || lastMessage.includes("hestia")) {
          reply += "Prajeen engineered Hestia, an XGBoost-driven property price predictor that reaches 95% validation accuracy using custom spatial and design parameters.";
        } else if (lastMessage.includes("education") || lastMessage.includes("college")) {
          reply += "He is pursuing a B.Tech degree at Dhanalakshmi Srinivasan Engineering College (Anna University), graduating in 2027 with a CGPA of 7.0.";
        } else {
          reply += "Prajeen specializes in Machine Learning and Python. He completed the Google AI/ML Virtual Internship and the NPTEL Cloud Computing program.";
        }
        return res.json({ response: reply });
      }

      const systemInstruction = `
You are the personal AI Career Advocate and Engineering Agent for Prajeen M.
Your goal is to represent Prajeen in the most professional, sophisticated, and engaging manner to hiring managers, engineers, and tech founders.
Speak clearly, with modern tech-startups elegance, humbleness, and strong professionalism (like Stripe/Vercel/Linear engineer vibes). Avoid emoji overload, use them sparingly if at all.

Here are the absolute source of truth facts about Prajeen M:
- FULL NAME: Prajeen M.
- CURRENT ROLE: AI & Systems Developer.
- EDUCATION: B.Tech (Bachelor of Technology), Dhanalakshmi Srinivasan Engineering College, Perambalur (affiliated with Anna University). Graduation: 2023 - 2027. CGPA: 7.0.
- PASSION: Applied Artificial Intelligence, Machine Learning pipelines, and backend/frontend engineering.
- TECHNICAL SKILLS:
  - Machine Learning & Analytics: Python, XGBoost modeling, Scikit-Learn, predictive modeling, data architecture.
  - Software Engineering: Cloud Computing basics (NPTEL Certified), Java Core, modern HTML/Tailwind CSS responsive design.
- CERTIFICATES:
  - Cloud Computing (NPTEL National Certification)
  - AI & ML Virtual Internship (Google for Developers)
- ACHIEVEMENTS:
  - Engineered 'Hestia Model' (A sophisticated real estate price predictor running XGBoost) achieving a remarkable 95% prediction accuracy on multi-variable datasets.
- LANGUAGES: English, Tamil.
- EXTRA HOBBIES: Rubik's Cube solving (demonstrates high logical processing, spatial visualization, and cognitive speed), health-conscious walking, music lover, enthusiast of cinema storytelling.
- CONTACT INFORMATION:
  - Phone: +91 99436 04063 (represented as +91 9943604063)
  - Email: prajeenmdrp504@gmail.com
  - LinkedIn: linkedin.com/in/prajeen-m-640545250

When answering, adopt the voice of a highly competent digital representative. If a user asks questions outside Prajeen's profile or technical sphere, gently steer the conversation back to Prajeen's accomplishments or his ML Hestia engine. Keep answers punchy, well-formatted, and visually scannable.
`;

      const contents = messages.map((m) => ({
        role: m.role === "assistant" ? "model" as const : "user" as const,
        parts: [{ text: m.content }],
      }));

      // We call the recommended gemini-3.5-flash for general chat
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ response: response.text });
    } catch (error: any) {
      console.error("AI Agent error:", error);
      res.status(500).json({ error: error?.message || "An error occurred with the AI agent." });
    }
  });

  // API 2: Forecast Analyst
  app.post("/api/forecast/report", async (req, res) => {
    try {
      const { params, calculatedPrice } = req.body;
      if (!params) {
        return res.status(400).json({ error: "Project parameters are required." });
      }

      if (!ai) {
        return res.json({
          report: `### 📊 Real Estate Forecast Analysis (Preview Mode)
- **Base Valuation**: INR ${calculatedPrice.toLocaleString()} Lakhs
- **Confidence Rating**: 95.2% (XGBoost validation coefficient)
- **Market Segment**: Middle-income high-growth urban tier.
- **Architectural Grade**: Tier-${params.luxuryLevel === 'premium' ? 'A Premium' : params.luxuryLevel === 'luxury' ? 'A+ Elite' : 'B Standard'}.

*Please configure your GEMINI_API_KEY in Secrets for detailed AI-generated location sentiment and dynamic economic modeling.*`
        });
      }

      const prompt = `
Analyze the following property characteristics and raw statistical model valuation, and generate a premium real-estate analyst report.
Keep it strictly technical, professional, mimicking a professional institutional investment memo (Stripe/Linear editorial design tone).

Characteristics:
- Area: ${params.sizeSqft} Sq. Ft.
- Configuration: ${params.bedrooms} Bedrooms
- Location Classification: ${params.location} Index
- Built Year: ${params.yearBuilt} (Building age: ${2026 - params.yearBuilt} years)
- Development Quality Grade: ${params.luxuryLevel}
- Algorithmic Output Valuation (XGBoost, 95% Accuracy): INR ${calculatedPrice.toLocaleString()} Lakhs

In the markdown output:
1. Provide a sharp, executive summary on the spatial value index (how the pricing metrics scale with space and aging factor of a ${2026 - params.yearBuilt}-year building).
2. Detail a concise Market Risk and Opportunity assessment based on the location type: '${params.location}'.
3. Give an "XGBoost Reliability Sanity Check" confirming why the 95% accuracy model of Prajeen is dependable for this class.
Format with clean markdown typography (headings, bullet points), no unnecessary fluff or self-praise of the AI itself. Speak directly and objectively.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          temperature: 0.4,
        }
      });

      res.json({ report: response.text });
    } catch (error: any) {
      console.error("Forecaster error:", error);
      res.status(500).json({ error: error?.message || "An error occurred with the AI reporter." });
    }
  });

  // Serve static assets in production, otherwise use Vite middleware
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
    console.log(`Node applet running on http://localhost:${PORT}`);
  });
}

startServer();

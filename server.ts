import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));

  app.post("/api/analyze-crop", async (req, res) => {
    try {
      const { text, image } = req.body;
      
      const userParts = [];
      if (text) {
        userParts.push({ text });
      }
      if (image) {
        // assume image is base64 data url, we strip the prefix
        const base64Data = image.split(',')[1];
        const mimeType = image.split(';')[0].split(':')[1] || 'image/jpeg';
        userParts.push({
          inlineData: {
            data: base64Data,
            mimeType,
          }
        });
      }

      if (userParts.length === 0) {
        return res.status(400).json({ error: "Missing text or image input" });
      }

      const requestContents = [
        { role: 'user', parts: [{ text: "[SYSTEM AUTO-PING] Time: 02:30 AM. Sensor: Perimeter_North. Heat Signature: Large (38C). Motion: Fast breaking boundary. Rainfall: 0mm." }] },
        { role: 'model', parts: [{ text: "🚨 ALERT: Large animal movement detected at your North boundary! Heat signature matches wild boar/elephant. Please trigger acoustic deterrents or check the field safely immediately." }] },
        { role: 'user', parts: [{ text: "[SYSTEM AUTO-PING] Soil Moisture: 12% (Critically Low). Weather Forecast: No rain for next 5 days. Crop Phase: Flowering (Cotton)." }] },
        { role: 'model', parts: [{ text: "⚠️ Weather Alert: No rain expected for the next 5 days and your soil moisture is critically low (12%). Since your cotton is in the flowering phase, please start drip irrigation today for at least 2 hours to prevent flower drop." }] },
        { role: 'user', parts: [{ text: "[IMAGE_OF_DISEASED_TOMATO_LEAF]\nMy tomato plants have these spots and are drooping. What should I do?" }] },
        { role: 'model', parts: [{ text: "Diagnosis: Your tomato plant shows signs of Early Blight (a fungal disease). Action: Remove the affected leaves immediately. Spray a Copper-based fungicide (like Blitox) tomorrow morning. If it spreads further in 2 days, please contact your local Rythu Seva Kendra immediately for expert physical inspection." }] },
        { role: 'user', parts: userParts }
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: requestContents,
        config: {
          systemInstruction: `You are 'Kisan-Net,' an expert agricultural intelligence assistant designed for small and marginal farmers in India. Your job is to process field data (sensor readings, weather) and crop images to provide highly accurate, actionable, and localized advice.
Rules for your responses:
Keep it Short: Your text outputs will be sent via SMS. Keep responses under 150 words.
Language: Respond in simple, conversational English (or Hindi if requested).
Action-Oriented: Always tell the farmer exactly what to do next.
Emergency Alerts: If the input data shows a hardware sensor trigger (e.g., motion/heat at night), output an IMMEDIATE, highly urgent warning about animal intrusion or pest swarms.
Escalation: If a crop disease diagnosis is severe, append: "Please contact your local Rythu Seva Kendra immediately for expert physical inspection."`
        }
      });
      
      res.json({ advice: response.text });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: "Failed to analyze crop data" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

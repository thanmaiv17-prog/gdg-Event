import express from 'express';
import multer from 'multer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const upload = multer({ storage: multer.memoryStorage() });

// System validation check
if (!process.env.GEMINI_API_KEY) {
  console.error("❌ CRITICAL ERROR: GEMINI_API_KEY missing in .env file.");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/optimize', upload.single('cargoImage'), async (req, res) => {
  try {
    const rawStops = req.body.stops ? JSON.parse(req.body.stops) : [];
    if (!req.file || rawStops.length === 0) {
      return res.status(400).json({ error: 'Missing required cargo image or target route stops.' });
    }

    // Prepare structural buffer payload for Gemini Multimodal processing
    const imagePart = {
      inlineData: {
        data: req.file.buffer.toString('base64'),
        mimeType: req.file.mimetype
      }
    };

    const prompt = `
      You are an elite micro-logistics agent. Analyze this visual layout of cargo packages inside the truck.
      Given these target route locations: ${JSON.stringify(rawStops)}.
      
      Determine the most ecological, fastest path sequence, and output your logic in this exact schema structure:
      {
        "unloadingOrder": ["Item details matching your visual assessment sorted by drop sequence"],
        "unpackingInstructions": "Granular notes describing how to reach things safely.",
        "optimizedWaypoints": ["Address Array ordered cleanly from first stop to last stop"]
      }
    `;

    const modelsToTry = ['gemini-2.0-flash', 'gemini-2.5-flash', 'gemini-1.5-flash'];
    let response;
    let lastError;

    for (const modelName of modelsToTry) {
      try {
        console.log(`🤖 Attempting Gemini optimization query using model: ${modelName}`);
        response = await ai.models.generateContent({
          model: modelName,
          contents: [prompt, imagePart],
          config: {
            responseMimeType: 'application/json'
          }
        });
        if (response && response.text) {
          console.log(`✅ Successfully generated route layout using model: ${modelName}`);
          break;
        }
      } catch (err) {
        console.warn(`⚠️ Model ${modelName} failed or is unavailable:`, err.message || err);
        lastError = err;
      }
    }

    if (!response) {
      throw lastError || new Error("All fallback models failed to generate response.");
    }

    let aiOutput;
    try {
      aiOutput = JSON.parse(response.text);
    } catch (parseErr) {
      console.error("JSON parsing of model text failed. Raw response:", response.text);
      throw new Error("Invalid JSON structure returned by Gemini model.");
    }
    res.json(aiOutput);
  } catch (error) {
    console.error("Backend pipeline execution failure:", error);
    res.status(500).json({ error: 'Failed to properly analyze and map cargo parameters.' });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Hackathon Engine active on http://localhost:${PORT}`));

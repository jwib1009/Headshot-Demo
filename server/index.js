const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const { GoogleGenAI } = require('@google/genai');

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Style prompts
const STYLE_PROMPTS = {
  "corporate-classic": "CRITICAL: You MUST preserve the exact identity of the person in this photo. Their face shape, eyes, nose, mouth, skin tone, glasses, facial hair, and all distinguishing features must remain identical. Do NOT change or idealize their appearance. The output must be clearly recognizable as the same person. Only change the background, lighting, and framing. Edit this photo to look like a professional corporate headshot. Replace the background with a clean, neutral solid color in light gray or soft white. Adjust the lighting to look like even, professional studio lighting with soft shadows. Keep the subject face, expression, glasses, and all features exactly as they are. Only make minimal skin touch-ups. Frame as a head-and-shoulders portrait.",
  "creative-professional": "CRITICAL: You MUST preserve the exact identity of the person in this photo. Their face shape, eyes, nose, mouth, skin tone, glasses, facial hair, and all distinguishing features must remain identical. Do NOT change or idealize their appearance. The output must be clearly recognizable as the same person. Only change the background, lighting, and framing. Edit this photo to look like a modern creative professional headshot. Replace the background with a subtly textured or softly gradient background with muted, contemporary tones. Apply soft, directional lighting with gentle warm color grading. Keep the subject face, expression, glasses, and all features exactly as they are. Make only minimal enhancements. Frame as a head-and-shoulders portrait.",
  "executive-portrait": "CRITICAL: You MUST preserve the exact identity of the person in this photo. Their face shape, eyes, nose, mouth, skin tone, glasses, facial hair, and all distinguishing features must remain identical. Do NOT change or idealize their appearance. The output must be clearly recognizable as the same person. Only change the background, lighting, and framing. Edit this photo to look like a premium executive portrait. Replace the background with a rich, dark color in deep charcoal or navy. Apply refined studio lighting with controlled highlights and deeper shadows for a dramatic look. Keep the subject face, expression, glasses, and all features exactly as they are. Make only minimal skin touch-ups for a natural, polished finish. Frame as a head-and-shoulders portrait.",
};

// Ensure directories exist
const uploadsDir = path.join(__dirname, 'uploads');
const generatedDir = path.join(__dirname, 'generated');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
if (!fs.existsSync(generatedDir)) fs.mkdirSync(generatedDir);

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadsDir));
app.use('/generated', express.static(generatedDir));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, and WebP are allowed.'));
    }
  },
});

// Detect mime type from extension
function getMimeType(filename) {
  const ext = path.extname(filename).toLowerCase();
  const types = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
  return types[ext] || 'image/jpeg';
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Upload endpoint
app.post('/api/upload', upload.single('photo'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded.' });
  }
  res.json({
    filename: req.file.filename,
    url: `/uploads/${req.file.filename}`,
  });
});

// Generate headshot with Gemini
app.post('/api/generate', async (req, res) => {
  const { filename, style } = req.body;
  if (!filename || !style) {
    return res.status(400).json({ error: 'Missing filename or style.' });
  }

  const prompt = STYLE_PROMPTS[style];
  if (!prompt) {
    return res.status(400).json({ error: 'Invalid style selected.' });
  }

  const filePath = path.join(uploadsDir, filename);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Uploaded file not found.' });
  }

  try {
    // Read the uploaded image as base64
    const imageData = fs.readFileSync(filePath);
    const base64Image = imageData.toString('base64');
    const mimeType = getMimeType(filename);

    // Call Gemini with image + prompt
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-image-preview',
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType,
                data: base64Image,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    // Extract generated image from response
    console.log("Gemini response:", JSON.stringify(response.candidates?.[0]?.content?.parts?.map(p => ({ text: p.text, hasImage: !!p.inlineData, mimeType: p.inlineData?.mimeType })), null, 2));
    const parts = response.candidates?.[0]?.content?.parts;
    if (!parts) {
      return res.status(500).json({ error: 'No response from AI. Please try again.' });
    }

    let generatedFile = null;
    for (const part of parts) {
      if (part.inlineData) {
        const buffer = Buffer.from(part.inlineData.data, 'base64');
        generatedFile = `headshot-${Date.now()}.png`;
        fs.writeFileSync(path.join(generatedDir, generatedFile), buffer);
        break;
      }
    }

    if (!generatedFile) {
      return res.status(500).json({ error: 'AI did not return an image. Please try a different photo or style.' });
    }

    res.json({ generatedUrl: `/generated/${generatedFile}` });
  } catch (err) {
    console.error('Gemini API error:', err);

    if (err.message?.includes('timeout') || err.code === 'ETIMEDOUT') {
      return res.status(504).json({ error: 'AI took too long to respond. Please try again.' });
    }
    if (err.status === 429 || err.message?.includes("429")) {
      return res.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' });
    }
    if (err.status === 400) {
      return res.status(400).json({ error: 'The image could not be processed. Please try a different photo.' });
    }

    res.status(500).json({ error: 'Something went wrong generating your headshot. Please try again.' });
  }
});

// Error handling for multer
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: err.message });
  }
  if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

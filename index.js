const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = process.env.PORT || 3000;

const OFFICIAL_EMAIL = "kashish0626.be23@chitkara.edu.in";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyBOA9CrCW_gfLPzy6rwg4eaQgBF0WJwrhA";

// Middleware
app.use(cors());
app.use(express.json());

// --- Utility Functions ---

function fibonacciSeries(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const series = [0, 1];
  for (let i = 2; i < n; i++) {
    series.push(series[i - 1] + series[i - 2]);
  }
  return series;
}

function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

function filterPrimes(arr) {
  return arr.filter(isPrime);
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

function computeLCM(arr) {
  return arr.reduce((acc, val) => lcm(acc, val));
}

function computeHCF(arr) {
  return arr.reduce((acc, val) => gcd(acc, val));
}

async function askAI(question) {
  if (!GEMINI_API_KEY) {
    throw new Error("AI service not configured");
  }
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  const prompt = `Answer the following question in exactly one word. Do not add any punctuation, explanation, or extra text. Just one word.\n\nQuestion: ${question}`;
  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  // Extract first word in case model returns more
  return text.split(/\s+/)[0].replace(/[.,!?;:]/g, "");
}

// --- Helper to build responses ---

function successResponse(data) {
  return {
    is_success: true,
    official_email: OFFICIAL_EMAIL,
    data,
  };
}

function errorResponse(message) {
  return {
    is_success: false,
    official_email: OFFICIAL_EMAIL,
    error: message,
  };
}

// --- Routes ---

// GET /health
app.get("/health", (_req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL,
  });
});

// POST /bfhl
app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json(errorResponse("Invalid request body"));
    }

    const keys = Object.keys(body);
    const validKeys = ["fibonacci", "prime", "lcm", "hcf", "AI"];
    const matchedKeys = keys.filter((k) => validKeys.includes(k));

    if (matchedKeys.length === 0) {
      return res
        .status(400)
        .json(
          errorResponse(
            "Missing required key. Must include one of: fibonacci, prime, lcm, hcf, AI"
          )
        );
    }

    if (matchedKeys.length > 1) {
      return res
        .status(400)
        .json(
          errorResponse(
            "Request must contain exactly one of: fibonacci, prime, lcm, hcf, AI"
          )
        );
    }

    const key = matchedKeys[0];
    const value = body[key];

    // --- fibonacci ---
    if (key === "fibonacci") {
      if (typeof value !== "number" || !Number.isInteger(value)) {
        return res
          .status(400)
          .json(errorResponse("fibonacci requires an integer value"));
      }
      if (value < 0) {
        return res
          .status(400)
          .json(
            errorResponse("fibonacci requires a non-negative integer value")
          );
      }
      return res.status(200).json(successResponse(fibonacciSeries(value)));
    }

    // --- prime ---
    if (key === "prime") {
      if (!Array.isArray(value)) {
        return res
          .status(400)
          .json(errorResponse("prime requires an array of integers"));
      }
      if (value.length === 0) {
        return res
          .status(400)
          .json(errorResponse("prime array must not be empty"));
      }
      for (const item of value) {
        if (typeof item !== "number" || !Number.isInteger(item)) {
          return res
            .status(400)
            .json(
              errorResponse("prime array must contain only integer values")
            );
        }
      }
      return res.status(200).json(successResponse(filterPrimes(value)));
    }

    // --- lcm ---
    if (key === "lcm") {
      if (!Array.isArray(value)) {
        return res
          .status(400)
          .json(errorResponse("lcm requires an array of integers"));
      }
      if (value.length === 0) {
        return res
          .status(400)
          .json(errorResponse("lcm array must not be empty"));
      }
      for (const item of value) {
        if (typeof item !== "number" || !Number.isInteger(item)) {
          return res
            .status(400)
            .json(errorResponse("lcm array must contain only integer values"));
        }
      }
      return res.status(200).json(successResponse(computeLCM(value)));
    }

    // --- hcf ---
    if (key === "hcf") {
      if (!Array.isArray(value)) {
        return res
          .status(400)
          .json(errorResponse("hcf requires an array of integers"));
      }
      if (value.length === 0) {
        return res
          .status(400)
          .json(errorResponse("hcf array must not be empty"));
      }
      for (const item of value) {
        if (typeof item !== "number" || !Number.isInteger(item)) {
          return res
            .status(400)
            .json(errorResponse("hcf array must contain only integer values"));
        }
      }
      return res.status(200).json(successResponse(computeHCF(value)));
    }

    // --- AI ---
    if (key === "AI") {
      if (typeof value !== "string" || value.trim().length === 0) {
        return res
          .status(400)
          .json(errorResponse("AI requires a non-empty string question"));
      }
      if (value.length > 1000) {
        return res
          .status(400)
          .json(
            errorResponse("AI question must be 1000 characters or fewer")
          );
      }
      const answer = await askAI(value);
      return res.status(200).json(successResponse(answer));
    }
  } catch (err) {
    console.error("Error in POST /bfhl:", err.message);
    return res.status(500).json(errorResponse("Internal server error"));
  }
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json(errorResponse("Route not found"));
});

// Global error handler
app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(500).json(errorResponse("Internal server error"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;

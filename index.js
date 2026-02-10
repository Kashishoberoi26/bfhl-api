const express = require("express");
const app = express();

app.use(express.json());

const EMAIL = "your_chitkara_email@chitkara.edu.in";

/* -------- Utility functions -------- */

function fibonacci(n) {
  if (n <= 0) return [];
  const arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr.slice(0, n);
}

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

/* -------- Routes -------- */

// GET /health
app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL,
  });
});

// POST /bfhl
app.post("/bfhl", (req, res) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input",
      });
    }

    if (body.fibonacci !== undefined) {
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: fibonacci(body.fibonacci),
      });
    }

    if (body.prime !== undefined) {
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: body.prime.filter(isPrime),
      });
    }

    if (body.lcm !== undefined) {
      const result = body.lcm.reduce((a, b) => lcm(a, b));
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: result,
      });
    }

    if (body.hcf !== undefined) {
      const result = body.hcf.reduce((a, b) => gcd(a, b));
      return res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: result,
      });
    }

    res.status(400).json({ is_success: false });
  } catch (err) {
    res.status(500).json({ is_success: false });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running");
});

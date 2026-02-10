# BFHL API - Bajaj Finserv Health Qualifier 1

REST API built with Node.js and Express for the Chitkara University 2026 Qualifier.

## Live URLs

- **POST /bfhl**: `https://bfhl-api-ashen-xi.vercel.app/bfhl`
- **GET /health**: `https://bfhl-api-ashen-xi.vercel.app/health`

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **AI Integration**: Google Gemini 2.5 Flash
- **Hosting**: Vercel

## API Endpoints

### GET /health

Returns server health status.

```json
{
  "is_success": true,
  "official_email": "kashish0626.be23@chitkara.edu.in"
}
```

### POST /bfhl

Accepts exactly one of the following keys per request:

| Key | Input | Output |
|-----|-------|--------|
| `fibonacci` | Integer | Fibonacci series of length n |
| `prime` | Integer array | Filtered prime numbers |
| `lcm` | Integer array | LCM of all values |
| `hcf` | Integer array | HCF of all values |
| `AI` | Question string | Single-word AI response |

#### Examples

**Fibonacci**
```bash
curl -X POST https://bfhl-api-ashen-xi.vercel.app/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'
```
```json
{ "is_success": true, "official_email": "kashish0626.be23@chitkara.edu.in", "data": [0,1,1,2,3,5,8] }
```

**Prime**
```bash
curl -X POST https://bfhl-api-ashen-xi.vercel.app/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2,4,7,9,11]}'
```
```json
{ "is_success": true, "official_email": "kashish0626.be23@chitkara.edu.in", "data": [2,7,11] }
```

**LCM**
```bash
curl -X POST https://bfhl-api-ashen-xi.vercel.app/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [12,18,24]}'
```
```json
{ "is_success": true, "official_email": "kashish0626.be23@chitkara.edu.in", "data": 72 }
```

**HCF**
```bash
curl -X POST https://bfhl-api-ashen-xi.vercel.app/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [24,36,60]}'
```
```json
{ "is_success": true, "official_email": "kashish0626.be23@chitkara.edu.in", "data": 12 }
```

**AI**
```bash
curl -X POST https://bfhl-api-ashen-xi.vercel.app/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital city of Maharashtra?"}'
```
```json
{ "is_success": true, "official_email": "kashish0626.be23@chitkara.edu.in", "data": "Mumbai" }
```

## Local Setup

```bash
npm install
GEMINI_API_KEY=your_key node index.js
```

Server starts on `http://localhost:3000`.

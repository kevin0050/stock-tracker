import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to fetch stock price
app.get('/api/quote/:symbol', async (req, res) => {
  const symbol = req.params.symbol.toUpperCase();
  try {
    const response = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1m&range=1d`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Yahoo Finance API: ${response.status}`);
    }
    const data = await response.json();
    if (!data.chart || !data.chart.result || data.chart.result.length === 0) {
      throw new Error("Invalid symbol or no data");
    }
    const price = data.chart.result[0].meta.regularMarketPrice;
    const returnedSymbol = data.chart.result[0].meta.symbol;
    if (price === undefined) {
      throw new Error("Price missing in API response");
    }
    res.json({ price, symbol: returnedSymbol });
  } catch (error) {
    console.error('Error fetching stock data:', error);
    res.status(500).json({ error: 'Failed to fetch stock data' });
  }
});

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL_ENV) {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

export default app;

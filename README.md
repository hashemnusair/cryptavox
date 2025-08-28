## Environment

To reduce CoinGecko rate-limit issues, you can add an API key:

1. Create a `.env` file in the project root with:

```
VITE_COINGECKO_API_KEY=your_key_here
```

2. Restart the dev server.

The app will gracefully fall back to cached data if the API is rate limited.



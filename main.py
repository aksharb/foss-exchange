from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware  # New Import
import yfinance as yf

app = FastAPI()

# Step 2: Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all websites (for now) to access your API
    allow_credentials=True,
    allow_methods=["*"],  # Allows all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],  # Allows all headers
)

@app.get("/api/forex")
def get_forex_data():
    ticker = yf.Ticker("INR=X")
    data = ticker.history(period="5y")
    prices = data["Close"].to_dict()
    formatted_data = {str(date.date()): price for date, price in prices.items()}
    return {"ticker": "INR=X", "history": formatted_data}

@app.get("/api/stock/{ticker}")
def get_stock_data(ticker: str):
    # For NSE stocks, we append '.NS' (e.g., RELIANCE.NS)
    full_ticker = f"{ticker.upper()}.NS"
    stock = yf.Ticker(full_ticker)
    data = stock.history(period="1y") # Let's look at 1 year for stocks
    
    prices = data["Close"].to_dict()
    formatted_data = {str(date.date()): price for date, price in prices.items()}
    
    return {"ticker": full_ticker, "history": formatted_data}
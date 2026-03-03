import yfinance as yf
import matplotlib.pyplot as plt

# Fetch 5 years of INR/USD data
ticker = yf.Ticker("INR=X")
data = ticker.history(period="5y")
data = data[["Close"]]
data.columns = ["INR per USD"]

# Plot it
plt.figure(figsize=(12, 5))
plt.plot(data.index, data["INR per USD"], color="blue", linewidth=1.5)
plt.title("INR vs USD — Last 5 Years")
plt.xlabel("Date")
plt.ylabel("INR per USD")
plt.grid(True)
plt.tight_layout()
plt.show()
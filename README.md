# Stock Tracker Web App

A clean, responsive dark-mode web application that tracks real-time stock prices. It allows users to search for any valid stock symbol (e.g., GOOGL, AAPL, MSFT) and fetches the latest market price seamlessly.

## Features

- **Real-Time Data**: Proxies Yahoo Finance API to reliably fetch stock prices without CORS issues.
- **Dynamic Search**: Instantly query different stock symbols using the built-in search bar.
- **Modern UI**: Polished dark mode aesthetic with smooth number counter animations and responsive CSS.

## Prerequisites

- [Node.js](https://nodejs.org/) (version 14 or higher recommended)

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd stock-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the application server:**
   ```bash
   npm start
   ```

4. **Access the Web App:**
   Open your browser and navigate to `http://localhost:8080` (or whichever port is assigned by your environment).

## Technologies Used

- **Frontend**: HTML5, Vanilla JavaScript, CSS3
- **Backend**: Node.js, Express

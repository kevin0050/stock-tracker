const priceElement = document.getElementById('stockPrice');
const refreshBtn = document.getElementById('refreshBtn');
const errorMsg = document.getElementById('errorMsg');
const searchForm = document.getElementById('searchForm');
const symbolInput = document.getElementById('symbolInput');
const stockTitle = document.getElementById('stockTitle');

let currentSymbol = 'GOOGL';

async function fetchPrice(symbolToFetch) {
    const targetSymbol = symbolToFetch || currentSymbol;
    if (!targetSymbol) return;

    priceElement.classList.add('loading');
    refreshBtn.classList.add('spinning');
    errorMsg.textContent = '';

    try {
        const response = await fetch(`/api/quote/${targetSymbol}`);
        if (!response.ok) {
            throw new Error('Failed to fetch data');
        }
        const data = await response.json();

        currentSymbol = data.symbol;
        if (currentSymbol === 'GOOGL') {
            stockTitle.textContent = 'Google (GOOGL)';
        } else {
            stockTitle.textContent = currentSymbol;
        }
        symbolInput.value = currentSymbol;

        const currentPriceText = priceElement.textContent;
        const startPrice = currentPriceText === '--.--' ? data.price * 0.99 : parseFloat(currentPriceText);

        animateValue(priceElement, startPrice, data.price, 800);
    } catch (err) {
        console.error(err);
        errorMsg.textContent = 'Error fetching stock data. Check symbol or try again.';
        priceElement.textContent = '--.--';
    } finally {
        priceElement.classList.remove('loading');
        refreshBtn.classList.remove('spinning');
    }
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = start + (end - start) * easeOut;

        obj.innerHTML = currentVal.toFixed(2);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = end.toFixed(2);
        }
    };
    window.requestAnimationFrame(step);
}

document.addEventListener('DOMContentLoaded', () => fetchPrice(currentSymbol));

refreshBtn.addEventListener('click', () => fetchPrice(currentSymbol));

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputVal = symbolInput.value.trim().toUpperCase();
    if (inputVal) {
        fetchPrice(inputVal);
    }
});

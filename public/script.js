async function fetchTickers() {
  try {
    const res = await fetch('/api/tickers');
    const data = await res.json();

    const container = document.getElementById('tickers');
    container.innerHTML = '';

    data.forEach(ticker => {
      const div = document.createElement('div');
      div.className = 'ticker';
      div.innerHTML = `
        <a href="${ticker.url}" target="_blank">${ticker.title}</a>
        <p>Score: ${ticker.score}</p>
      `;
      container.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    const container = document.getElementById('tickers');
    container.innerHTML = '<p>Failed to load tickers.</p>';
  }
}

fetchTickers();
setInterval(fetchTickers, 10000);

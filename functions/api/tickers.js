export async function GET() {
  try {
    // Fetch top 10 posts from r/asx_bets of the day
    const res = await fetch('https://www.reddit.com/r/asx_bets/top.json?limit=10&t=day');
    const data = await res.json();

    // Map the posts into a simple array of objects
    const tickers = data.data.children.map(post => ({
      title: post.data.title,
      url: `https://reddit.com${post.data.permalink}`,
      score: post.data.score
    }));

    return new Response(JSON.stringify(tickers), {
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: 'Failed to fetch tickers' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

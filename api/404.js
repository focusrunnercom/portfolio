/**
 * Vercel Serverless Function: /api/404
 * Catch-all 404 handler.
 *  - /api/* unknown paths  -> JSON { error: 'Not Found' } with 404
 *  - everything else        -> branded HTML page with 404
 * Registered in vercel.json rewrites as the LAST entry (source /:path*),
 * so it only applies when no file/function has the requested path.
 */

var HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, follow">
<title>Page Not Found — FocusRunner</title>
<meta name="description" content="The page you're looking for doesn't exist. Head back to FocusRunner — AI patient acquisition for med spas.">
<meta name="theme-color" content="#050508">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #050508; color: #d4e5d8; font-family: 'JetBrains Mono', monospace; min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 24px; }
  .wrap { max-width: 520px; }
  .code { font-size: 72px; font-weight: 700; color: #6eff8a; line-height: 1; margin-bottom: 16px; }
  h1 { font-size: 20px; color: #e8e8e8; margin-bottom: 12px; }
  p { font-size: 13px; color: #8a9a8d; margin-bottom: 24px; line-height: 1.7; }
  a { color: #6eff8a; text-decoration: none; font-size: 14px; border: 1px solid #2a3f33; border-radius: 8px; padding: 10px 22px; display: inline-block; margin: 0 4px; transition: border-color .2s; }
  a:hover { border-color: #6eff8a; }
</style>
</head>
<body>
  <div class="wrap">
    <div class="code">404</div>
    <h1>This page was never deployed.</h1>
    <p>The link may be outdated or mistyped. Everything that matters lives on the homepage and in the research journal.</p>
    <a href="/">Home</a>
    <a href="/blog/">Blog</a>
    <a href="/faq.html">FAQ</a>
    <a href="/audit">Free Audit</a>
  </div>
</body>
</html>`;

module.exports = function handler(req, res) {
  var url = (req.url || '').split('?')[0];
  if (url.indexOf('/api/') === 0) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Not Found' }));
    return;
  }
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(HTML);
};

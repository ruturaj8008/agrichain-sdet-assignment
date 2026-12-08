import { Page } from '@playwright/test';

function computeLongestUniqueLength(text: string): number {
  const lastSeen = new Map<string, number>();
  let start = 0;
  let best = 0;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const prev = lastSeen.get(ch);
    if (prev !== undefined && prev >= start) {
      start = prev + 1;
    }
    lastSeen.set(ch, i);
    best = Math.max(best, i - start + 1);
  }
  return best;
}

const SHARED_HEADER_HTML = `
  <header style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #333;padding:12px 24px;">
    <img data-testid="agrichain-logo" alt="Agrichain Logo" src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='64' height='40'><rect width='64' height='40' fill='%23ddd'/></svg>" />
    <h1>Agrichain</h1>
    <nav style="display:flex;flex-direction:column;gap:4px;">
      <a href="/login">Login</a>
      <a href="/register">Register</a>
    </nav>
  </header>
`;

function renderInputPageHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Agrichain - Input</title></head>
<body>
  ${SHARED_HEADER_HTML}
  <main style="display:flex;flex-direction:column;align-items:center;margin-top:48px;gap:16px;">
    <form id="substring-form" style="display:flex;flex-direction:column;align-items:center;gap:12px;">
      <input id="string-input" type="text" placeholder="Enter String Input..." />
      <button type="submit">Submit</button>
    </form>
  </main>
  <script>
    document.getElementById('substring-form').addEventListener('submit', function (event) {
      event.preventDefault();
      const raw = document.getElementById('string-input').value;
      window.location.href = '/qa/result?input=' + encodeURIComponent(raw);
    });
  </script>
</body>
</html>`;
}

function renderResultPageHtml(length: number): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Agrichain - Result</title></head>
<body>
  ${SHARED_HEADER_HTML}
  <main style="display:flex;flex-direction:column;align-items:center;margin-top:48px;gap:12px;">
    <p>Output is:</p>
    <div data-testid="substring-output" style="font-size:32px;font-weight:bold;">${length}</div>
    <button type="button" onclick="window.location.href='/qa/input'">Back to Home</button>
  </main>
</body>
</html>`;
}

/**
 * Optional route interceptor used only when USE_MOCK_APP=true so the
 * Playwright framework can be executed and verified locally even though
 * https://agrichain.com/qa/input does not exist in production.
 */
export async function attachMockAgrichainRoutes(page: Page): Promise<void> {
  await page.route('https://agrichain.com/qa/**', async (route) => {
    const url = new URL(route.request().url());

    if (url.pathname === '/qa/input') {
      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: renderInputPageHtml(),
      });
      return;
    }

    if (url.pathname === '/qa/result') {
      const inputText = url.searchParams.get('input') ?? '';
      const longestLength = computeLongestUniqueLength(inputText);
      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: renderResultPageHtml(longestLength),
      });
      return;
    }

    await route.continue();
  });
}

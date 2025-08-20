import type { FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  /*const res = await fetch('http://localhost:9222/json/version');
  const data = await res.json();
  const wsEndpoint = data.webSocketDebuggerUrl;*/
  const wsEndpoint = 'http://localhost:9222';

  // Store it in an env var for tests
  process.env.CDP_WS_ENDPOINT = wsEndpoint;
  // console.log('globalSetup', { wsEndpoint })
}

export default globalSetup;
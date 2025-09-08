import { apiBaseUrl } from "./constants.ts";
const url = new URL("/api/maybe-error", apiBaseUrl);

/**
 * OPPGAVE 7:
 * Implementer støtte for å prøve på nytt dersom noe går galt. Det skal være mulig å bestemme hvor mange ganger
 * det skal prøves på nytt
 */

try {
  const response = await fetchWithRetry(url, {
    retryCount: 2,
  });
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
} catch (error) {
  console.log("Beklager, men det skjedde uventet feil");
}

async function fetchWithRetry(
  url: string | URL | Request,
  options: RequestInit & {
    retryCount: number;
  },
): Promise<Response> {
  const { retryCount, ...rest } = options;
  const maxRequestCount = 1 + retryCount;
  for (let requests = 0; requests < maxRequestCount; requests++) {
    try {
      const response = await fetch(url, rest);
      if (!response.ok) {
        console.log("Response not ok!");
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      console.log("Got response!");
      return response;
    } catch (error) {
      if (requests === retryCount) {
        throw error;
      }
      console.log(`Retrying... (${requests + 1}/${retryCount + 1})`);
    }
  }
  // This should never be reached, but TypeScript needs this for type safety
  throw new Error("All retry attempts failed");
}

import { apiBaseUrl } from "./constants.ts";
const url = new URL("/api/say-hi", apiBaseUrl);

/**
 * OPPGAVE 5:
 * Bruk fetch til å POSTE en hilsen til endepunktet over
 */

try {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}.`);
  }
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.log("Beklager, men det skjedde en feil");
}

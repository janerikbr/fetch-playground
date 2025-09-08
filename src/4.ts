import { apiBaseUrl } from "./constants.ts";
const url = new URL("/api/user", apiBaseUrl);

/**
 * OPPGAVE 4:
 * Bruk fetch og få APIet til å svare med 200. Skriv ut resultatet
 */

try {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `HTTP error! status: ${response.status}. message: ${response.statusText}`,
    );
  }
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.log("Beklager, men det skjedde en feil", error);
}

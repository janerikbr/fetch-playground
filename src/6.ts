import { apiBaseUrl } from "./constants.ts";
const url = new URL("/api/slow", apiBaseUrl);

/**
 * OPPGAVE 4:
 * Sørg for at kallet til endepunktet over avbrytes / timer ut om det går mer enn 2 sekunder
 * før vi får en respons tilbake
 */

try {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  console.log("Parsing json ...");
  const data = await response.json();
  console.log("Got data!", data);
} catch (error) {
  console.log("Beklager, men det skjedde uventet feil");
}

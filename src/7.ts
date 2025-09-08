import { apiBaseUrl } from "./constants.js";
const url = new URL("/api/slow", apiBaseUrl);

/**
 * OPPGAVE 7:
 * Sørg for at kallene går i parallel, istedenfor sekvensielt
 */

try {
  console.time("Total time");
  const response1 = await fetch(url);
  const data1 = await response1.json();
  console.log("Got data for first request!", data1);

  const response2 = await fetch(url);
  const data2 = await response2.json();
  console.log("Got data for second request!", data2);
  console.timeEnd("Total time");
} catch (error) {
  console.log("Beklager, men det skjedde uventet feil");
}

import { apiBaseUrl } from "./constants.js";
// OPPGAVE 1
// Hent data fra API-endepunktet /api/json/ og logg resultatet til konsollen
const url = new URL("/api/data", apiBaseUrl);
const response = await fetch(url);
const data = await response.json();
console.log(data);

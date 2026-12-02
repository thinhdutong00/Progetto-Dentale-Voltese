export const BOOKING_SUMMARY_KEY = 'pdv-booking-summary-v1';

// Il riepilogo sulla pagina di ringraziamento era legato ai questionari delle landing,
// che questo sito non prevede: nessun dato del modulo viene conservato nel browser.
export function clearBookingSummary() {
  try { sessionStorage.removeItem(BOOKING_SUMMARY_KEY); } catch { /* Optional browser storage. */ }
}

export function rememberConfirmedBookingSummary() {
  clearBookingSummary();
}

export function consumeConfirmedBookingSummary() {
  clearBookingSummary();
  return null;
}

export function renderBookingSummary() {
  clearBookingSummary();
}

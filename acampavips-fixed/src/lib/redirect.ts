// Global navigation helper that preserves UTM/fbclid/gclid and any URL params.
export function redirectWithParams(destination: string): void {
  if (typeof window === "undefined") return;
  const currentParams = window.location.search;
  if (!currentParams) {
    window.location.href = destination;
    return;
  }
  if (destination.includes("?")) {
    window.location.href = destination + "&" + currentParams.substring(1);
  } else {
    window.location.href = destination + currentParams;
  }
}

/** Append current URL params to a destination href (for <a href> attributes). */
export function withParams(destination: string): string {
  if (typeof window === "undefined") return destination;
  const currentParams = window.location.search;
  if (!currentParams) return destination;
  return destination.includes("?")
    ? destination + "&" + currentParams.substring(1)
    : destination + currentParams;
}

export const WHATSAPP_NUMBER = "5515997884313";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

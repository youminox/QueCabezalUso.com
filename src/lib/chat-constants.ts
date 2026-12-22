export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quecabezaluso-chat";

export const OPEN_CHAT_EVENT = "qcu-open-chat";
export const SELECT_BRAND_EVENT = "qcu-select-brand";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function selectBrandInFinder(brandId: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(SELECT_BRAND_EVENT, {
      detail: { brandId },
    })
  );
  const el = document.getElementById("compatibilidad");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

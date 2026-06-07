/** تحويل الأرقام إلى الأرقام العربية الهندية */
export function toArabicNumerals(n: number): string {
  return n.toString().replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[parseInt(d, 10)]);
}

/** تهريب HTML لمنع XSS في محتوى ديناميكي */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** تمرير عنصر إلى منتصف نافذة العرض */
export function scrollToCenter(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  const targetY = window.scrollY + rect.top - window.innerHeight * 0.34 + rect.height / 2;
  window.scrollTo({ top: targetY, behavior: "smooth" });
}

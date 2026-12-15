import DOMPurify from "dompurify";

// Sanitizes admin-authored WOD HTML before it is rendered. Images are dropped
// (WOD images come from `imageUrl`) and inline font/color styles are removed so
// the site theme controls typography.
export function sanitizeWodHtml(html, { stripInlineStyles = false } = {}) {
  const clean = DOMPurify.sanitize(html || "", {
    FORBID_TAGS: ["img", "style", "form", "input", "button", "iframe"],
    FORBID_ATTR: ["srcset"],
  });
  if (!stripInlineStyles) return clean;
  return clean
    .replace(/style="[^"]*font-size:[^;"]*;?[^"]*"/gi, "")
    .replace(/style="[^"]*color:[^;"]*;?[^"]*"/gi, "")
    .replace(/style="[^"]*font-family:[^;"]*;?[^"]*"/gi, "");
}

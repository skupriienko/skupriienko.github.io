/**
 * Safe DOM helpers, strict URL/slug allowlists & frame check
 * (Zero-XSS: textContent + createElement only, zero inline CSSOM mutations).
 */

const REPO_SLUG_RE = /^[A-Za-z0-9._-]{1,80}$/;
const SKUPRIIENKO_URL_RE = /^https:\/\/github\.com\/skupriienko\/[A-Za-z0-9._-]+$/;

if (window.top !== window.self) {
  document.documentElement.dataset.framed = "true";
}

export function isValidRepoSlug(name) {
  return typeof name === "string" && REPO_SLUG_RE.test(name);
}

export function isValidSkupriienkoRepoUrl(rawUrl) {
  return typeof rawUrl === "string" && SKUPRIIENKO_URL_RE.test(rawUrl.trim());
}

export function safeJsonParse(rawText, maxChars = 512000) {
  if (typeof rawText !== "string" || rawText.length > maxChars) {
    return null;
  }
  return JSON.parse(rawText);
}

export function sanitizeUrl(rawUrl) {
  if (typeof rawUrl !== "string") {
    return "#";
  }
  const trimmed = rawUrl.trim();
  if (
    !trimmed ||
    /[\u0000-\u001f\u007f]/.test(trimmed) ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\") ||
    trimmed.startsWith("\\")
  ) {
    return "#";
  }
  if (
    trimmed.startsWith("#") ||
    (trimmed.startsWith("/") && !trimmed.startsWith("//") && !trimmed.startsWith("/\\"))
  ) {
    return trimmed;
  }
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    if (trimmed.includes("\\")) {
      return "#";
    }
    try {
      const rel = new URL(trimmed, window.location.origin);
      if (rel.origin === window.location.origin) {
        return trimmed;
      }
    } catch {
      return "#";
    }
    return "#";
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return "#";
  }
  return "#";
}

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) {
      continue;
    }
    if (key === "className") {
      node.className = String(value);
    } else if (key === "textContent") {
      node.textContent = String(value);
    } else if (key === "href") {
      node.setAttribute("href", sanitizeUrl(String(value)));
    } else if (key === "dataset" && typeof value === "object") {
      for (const [dKey, dVal] of Object.entries(value)) {
        node.dataset[dKey] = String(dVal);
      }
    } else {
      node.setAttribute(key, String(value));
    }
  }
  const childList = Array.isArray(children) ? children : [children];
  for (const child of childList) {
    if (child === null || child === undefined) {
      continue;
    }
    if (typeof child === "string") {
      node.appendChild(document.createTextNode(child));
    } else {
      node.appendChild(child);
    }
  }
  return node;
}

export function showToast(message) {
  const region = document.getElementById("toast-region");
  if (!region) {
    return;
  }
  const item = el("div", { className: "toast-msg", textContent: message });
  region.appendChild(item);
  window.setTimeout(() => {
    item.remove();
  }, 2600);
}

export async function copyToClipboard(text, successLabel = "Copied to clipboard") {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const area = el("textarea", { className: "sr-only", textContent: text });
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    showToast(successLabel);
  } catch {
    showToast("Copy failed — select and copy manually");
  }
}

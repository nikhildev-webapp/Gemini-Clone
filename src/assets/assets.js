// small SVG data URIs as placeholders
const svg = (content) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(content)}`;

export const assets = {
  user_icon: svg(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="12" r="6" fill="#ffb86b"/><rect x="6" y="20" width="20" height="8" rx="4" fill="#ffd6a5"/></svg>'
  ),
  compass_icon: svg(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="16" r="14" fill="#e6f7ff"/><polygon points="16,6 20,18 12,18" fill="#4aa3ff"/></svg>'
  ),
  bulb_icon: svg(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="12" r="8" fill="#fff7b2"/><rect x="12" y="20" width="8" height="4" rx="1" fill="#ffd166"/></svg>'
  ),
  message_icon: svg(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect x="3" y="6" width="26" height="18" rx="3" fill="#e6ffef"/><path d="M6 12h20" stroke="#20c997" stroke-width="2"/></svg>'
  ),
  code_icon: svg(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect x="4" y="6" width="24" height="20" rx="2" fill="#f3f4f6"/><path d="M11 16l-3 2 3 2" stroke="#6b7280" stroke-width="1.8" fill="none"/><path d="M21 16l3 2-3 2" stroke="#6b7280" stroke-width="1.8" fill="none"/></svg>'
  ),
  gallery_icon: svg(
    '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><rect x="2" y="4" width="24" height="18" rx="2" fill="#fff"/><circle cx="8" cy="10" r="3" fill="#c7f9cc"/></svg>'
  ),
  mic_icon: svg(
    '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><rect x="10" y="6" width="8" height="12" rx="4" fill="#ffd6d6"/><path d="M8 18h12" stroke="#ff6b6b" stroke-width="2"/></svg>'
  ),
  send_icon: svg(
    '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><path d="M3 13l18-8-8 18-3-7-7-3z" fill="#cfe9ff"/></svg>'
  ),
};

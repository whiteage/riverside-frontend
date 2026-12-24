export function validMailbox(value: string) {
  if (value.length > 254) return false;
  const [local, domain, extra] = value.split('@');
  if (!domain || extra !== undefined || local.length > 64 || !/^[\w+-]+(?:\.[\w+-]+)*$/.test(local)) return false;
  const labels = domain.split('.');
  return labels.length >= 2 && /^(?:[a-z]{2,63}|xn--[a-z0-9-]+)$/i.test(labels.at(-1)!)
    && labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

export function validPhone(value: string, allowLocal = false) {
  if (value.length > 32 || !/^\+?\d[\d ()-]*\d$/.test(value) || !/^[^()]*(?:\(\d{1,6}\)[^()]*)?$/.test(value)) return false;
  const number = value.replace(/[ ()-]/g, '');
  return /^(?:\+[1-9]\d{6,14}|[78]\d{10})$/.test(number) || (allowLocal && /^\d{6,15}$/.test(number));
}

export function validMailto(value: string) {
  const separator = value.indexOf('?');
  if (separator === -1) return validMailbox(value);
  if (!validMailbox(value.slice(0, separator))) return false;
  // Keep prefilled messages useful, but never let a link silently add other recipients.
  if (/\s|#|%(?![\da-f]{2})/i.test(value)) return false;
  const fields = new URLSearchParams(value.slice(separator + 1));
  return [...fields].every(([key, text]) => key === 'body' || (key === 'subject' && !/[\r\n]/.test(text)));
}

export function validUrl(value: string, local: boolean, allowHttp = false) {
  if (/[\s\x00-\x1f\x7f\\]|%(?![\da-f]{2})/i.test(value)) return false;
  // A language prefix can be stripped before navigation. Never turn /en//host into //host.
  if (local && value.startsWith('/')) {
    const [path] = value.split(/[?#]/, 1);
    return !/\/\/|%2f|%5c|(?:^|\/)(?:\.|%2e){1,2}(?:\/|$)/i.test(path);
  }
  if (!/^https?:\/\/[^/]/i.test(value) || !URL.canParse(value)) return false;
  const url = new URL(value);
  return (allowHttp || url.protocol === 'https:') && !!url.hostname && !url.username && !url.password;
}

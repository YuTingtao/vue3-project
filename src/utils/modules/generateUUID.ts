/**
 * 生成符合 RFC 4122 v4 标准的 UUID
 * 优先使用 crypto.randomUUID()，降级到 crypto.getRandomValues()，最后回退到 Math.random()
 */
export function generateUUID() {
  // 现代环境首选（Node.js 19+ / 主流浏览器）
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  // 安全随机数降级方案
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);

    // 设置版本为 4 (0100xxxx)
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    // 设置变体为 RFC 4122 (10xxxxxx)
    bytes[8] = (bytes[8] & 0x3f) | 0x80;

    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  // 最后回退（不推荐用于安全场景）
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

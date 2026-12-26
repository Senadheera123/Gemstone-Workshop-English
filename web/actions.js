// 浏览器不允许读写剪贴板时，保留可选中的原文。
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    window.prompt('Copy the text below', text);
    return false;
  }
}

export async function download(blob, name) {
  name = globalThis.workshopEnglish?.(name) ?? name;
  if (!blob?.size) throw new Error('Unable to create the file');
  if (blob.type === 'image/png' && (/iP(hone|ad|od)/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))) {
    const files = [new File([blob], name, {type: blob.type})];
    if (navigator.canShare?.({files})) {
      try { await navigator.share({ files }); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}

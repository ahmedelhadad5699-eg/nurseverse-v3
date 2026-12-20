import { watchForFilePickerCancel } from '../reliability/filePickerCancel';

/** Profile photo picker (web): choose image, centre-crop to 256x256 JPEG
 * data URL stored on-device in the profile. Returns null if cancelled /
 * unsupported (native has no picker bundled — honest null, no fake upload). */
export function pickProfilePhoto(): Promise<string | null> {
  if (typeof document === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    // v96: cancelling the dialog never fires onchange — resolve null
    // instead of leaving the button waiting forever.
    const stopWatching = watchForFilePickerCancel(input, () => resolve(null));
    input.onchange = () => {
      stopWatching();
      const file = input.files?.[0];
      if (!file) {
        resolve(null);
        return;
      }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const size = 256;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(null);
            return;
          }
          const side = Math.min(img.naturalWidth, img.naturalHeight);
          ctx.drawImage(
            img,
            (img.naturalWidth - side) / 2,
            (img.naturalHeight - side) / 2,
            side,
            side,
            0,
            0,
            size,
            size,
          );
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        } catch {
          resolve(null);
        } finally {
          URL.revokeObjectURL(url);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    };
    input.click();
  });
}

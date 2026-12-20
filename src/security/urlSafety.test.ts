import { isNonPublicHost, isSafePublicHttpsUrl, safePublicHttpsUrl } from './urlSafety';
import { validateImageUri } from '../community/social';

describe('safePublicHttpsUrl', () => {
  it('accepts ordinary public https URLs', () => {
    expect(safePublicHttpsUrl('https://example.org/a.png')).toBe('https://example.org/a.png');
    expect(isSafePublicHttpsUrl('https://cdn.example.co.uk/img/x.webp?v=2')).toBe(true);
    expect(isSafePublicHttpsUrl('https://8.8.8.8/a.png')).toBe(true);
  });

  it('rejects loopback, LAN, link-local and metadata hosts', () => {
    for (const bad of [
      'https://127.0.0.1/admin',
      'https://127.1/admin',
      'https://10.0.0.5/a.png',
      'https://172.16.0.1/a.png',
      'https://172.31.255.255/a.png',
      'https://192.168.1.1/router',
      'https://169.254.169.254/latest/meta-data/',
      'https://0.0.0.0/a.png',
      'https://[::1]/a.png',
      'https://[fe80::1]/a.png',
      'https://[::ffff:127.0.0.1]/a.png',
      'https://printer.local/a.png',
      'https://db.internal/a.png',
      'https://nas.lan/a.png',
    ]) {
      expect(safePublicHttpsUrl(bad)).toBeNull();
    }
  });

  it('rejects numeric/hex address encodings', () => {
    for (const bad of [
      'https://2130706433/a.png',
      'https://0x7f000001/a.png',
      'https://0x7f.1/a.png',
    ]) {
      expect(safePublicHttpsUrl(bad)).toBeNull();
    }
  });

  it('still rejects everything safeUrl rejects', () => {
    for (const bad of [
      'javascript:alert(1)',
      'data:image/svg+xml,<svg onload=alert(1)>',
      'http://example.org/a.png',
      'https://trusted.example@evil.example/a.png',
    ]) {
      expect(safePublicHttpsUrl(bad)).toBeNull();
    }
  });

  it('does not reject public neighbours of private ranges', () => {
    expect(isNonPublicHost('172.15.0.1')).toBe(false);
    expect(isNonPublicHost('172.32.0.1')).toBe(false);
    expect(isNonPublicHost('192.169.0.1')).toBe(false);
    expect(isNonPublicHost('example.org')).toBe(false);
  });
});

describe('validateImageUri (forum attachment wiring)', () => {
  it('rejects internal-host and svg/data-html images, accepts public https + raster data', () => {
    expect(validateImageUri('https://192.168.0.10/vent.png').ok).toBe(false);
    expect(validateImageUri('data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=').ok).toBe(false);
    expect(validateImageUri('data:text/html;base64,PHNjcmlwdD4=').ok).toBe(false);
    expect(validateImageUri('https://example.org/vent.png').ok).toBe(true);
    expect(validateImageUri('data:image/png;base64,iVBORw0KGgo=').ok).toBe(true);
  });
});

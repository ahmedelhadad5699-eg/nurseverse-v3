import * as fs from 'fs';
import * as path from 'path';
import { BRAND_LOGO_DATA_URI, BRAND_LOGO_SOURCE } from './brandLogo';

/**
 * The binary logo.png cannot reach gh-pages through the text-only
 * publish pipeline, so web must use the embedded data URI everywhere
 * the logo renders (boot/loading/owner gate, kit2 Logo, shell
 * header, store brand row). Guard against a caller regressing to a
 * direct binary require, which renders broken live.
 */
describe('brand logo web source', () => {
  it('embeds a real 440x330 PNG data URI', () => {
    expect(BRAND_LOGO_DATA_URI.startsWith('data:image/png;base64,')).toBe(true);
    const bytes = Buffer.from(BRAND_LOGO_DATA_URI.split(',')[1], 'base64');
    // PNG signature + IHDR width/height.
    expect([...bytes.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
    expect(bytes.readUInt32BE(16)).toBe(440);
    expect(bytes.readUInt32BE(20)).toBe(330);
    expect(bytes.length).toBeLessThan(32 * 1024);
  });

  it('exposes a usable image source', () => {
    expect(BRAND_LOGO_SOURCE).toBeTruthy();
  });

  it('no caller requires the binary logo directly', () => {
    const root = path.join(__dirname, '../..');
    for (const f of [
      'App.tsx',
      'src/ui/kit2.tsx',
      'src/components/DesignCanvas.tsx',
      'src/screens/StoreScreen.tsx',
    ]) {
      const text = fs.readFileSync(path.join(root, f), 'utf8');
      expect(text).not.toContain("require('../../assets/brand/logo.png')");
      expect(text).not.toContain("require('./assets/brand/logo.png')");
      expect(text).toContain('BRAND_LOGO_SOURCE');
    }
  });
});

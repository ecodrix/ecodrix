/** Run: npx tsx --test src/lib/track.test.ts */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isWhatsAppLink } from "./track";

describe("isWhatsAppLink", () => {
  it("matches WhatsApp hosts only", () => {
    for (const ok of ["https://wa.me/919999999999", "https://api.whatsapp.com/send?phone=1", "https://www.whatsapp.com/x", "https://whatsapp.com"])
      assert.equal(isWhatsAppLink(ok), true, ok);
    for (const bad of ["https://evilwa.me/x", "https://whatsapp.com.evil.io", "https://notwhatsapp.com", "mailto:a@b.c", "/pricing", ""])
      assert.equal(isWhatsAppLink(bad), false, bad);
  });
});

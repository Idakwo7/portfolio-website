// Character pool for the cipher animations. Mixing scripts makes the field read
// as genuinely encrypted rather than as scrambled English.
//
// Halfwidth katakana is used instead of the fullwidth block because it sits
// closer to a monospace advance width. Greek and Cyrillic are covered by
// JetBrains Mono; katakana falls back to a system font, which is fine here
// since every glyph is positioned individually on the canvas.
const LATIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";
const KATAKANA = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ";
const GREEK = "ΑΒΓΔΕΖΗΘΛΞΠΣΦΨΩ";
const CYRILLIC = "БГДЖЗИЛПФЦЧШЩЭЮЯ";

export const CIPHER_GLYPHS = LATIN + DIGITS + KATAKANA + GREEK + CYRILLIC;

export function randomGlyph() {
  return CIPHER_GLYPHS[(Math.random() * CIPHER_GLYPHS.length) | 0];
}

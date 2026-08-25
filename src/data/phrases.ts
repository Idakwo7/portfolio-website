// Hidden messages the cipher occasionally resolves into when a card is hovered.
// Keep them short-ish so they fit the width of the field on smaller screens.
export const decryptPhrases = [
  "ACCESS GRANTED",
  "WAKE UP, NEO",
  "IT WORKS ON MY MACHINE",
  "SHIP IT ANYWAY",
  "TRUST THE PROCESS",
  "HELLO, HUMAN",
  "99 BUGS IN THE CODE",
  "CODE. COFFEE. REPEAT.",
  "THERE IS NO BUG, ONLY FEATURE",
  "sudo make me a sandwich",
  "rm -rf /self-doubt",
  "git commit -m 'trust me'",
  "DECRYPTION COMPLETE",
  "YOU FOUND THE EASTER EGG",
  "STILL NOT A ROBOT",
  "HIRE THIS GUY",
  "CTRL YOUR DESTINY",
  "IT'S NOT A BUG",
];

export function randomPhrase() {
  return decryptPhrases[Math.floor(Math.random() * decryptPhrases.length)];
}

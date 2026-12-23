# Design

**One action:** someone arranging a group trip from Bengaluru sends date, head count and route on WhatsApp (or calls).

**Concept:** the route sheet. Numbered tours, stops in order, a seat count.

- Colour: from the logo. Brand #0b2a9c (actions), deep #081247 (dark bands), sky #7cc8ff (route lines only), warm paper #f7f4ee.
- Type: Newsreader (serif headings, one italic word) + Figtree (body), self-hosted.
- Layout: full-width photo hero per page, booking bar over the home hero, photo mosaic of tours.
- Icons: lucide-react. Only Menu, Phone, MessageCircle, ChevronDown, so imported directly.
- Signature: booking bar (tour number + vehicle size + 60-seat strip, filled-in WhatsApp message).
- Plain CSS with tokens in `src/styles.css`; no UI or CSS framework.

**Motion** (`src/motion.ts`, GSAP + Lenis; all off under reduced motion): hero words rise and photos crossfade
(CSS, with a pause button), headings reveal by line, the intro lights up word by word, destination names slide
with scroll, the tour rail pins and travels sideways on desktop, a plane flies the booking steps, a photo follows
the pointer over services. Accent #ffb224 is used for main actions only.

Directions considered: (1) route sheet, chosen: built from the brochure's real structure;
(2) editorial travel magazine (previous version): needs photography the client has not supplied;
(3) fleet-first: needs real vehicle photos.

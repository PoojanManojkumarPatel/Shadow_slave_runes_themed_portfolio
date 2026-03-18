# Shadow Portfolio

A dark, cinematic developer portfolio template inspired by the aesthetic of *Shadow Slave* — void black backgrounds, glowing amber runes, ancient-meets-tech energy.

**Built with pure HTML, CSS, and vanilla JS. No frameworks, no dependencies, no build step.**

![Shadow Portfolio Preview](preview.png)

---

## Features

- Animated rune sigil rings on the hero section
- Scroll-triggered reveal animations on every section
- Skill bars that animate in when scrolled into view
- Active nav highlighting via IntersectionObserver
- Subtle parallax effect on hero rings
- Floating Elder Futhark rune glyphs as ambient decoration
- Fully responsive — collapses cleanly on mobile
- Zero dependencies — just open `index.html` in a browser

---

## File Structure

```
shadow-portfolio/
├── index.html   ← markup + TODO comments for customisation
├── style.css    ← all styles, design tokens at the top
├── main.js      ← scroll reveal, skill bars, nav, parallax
└── README.md
```

---

## Quick Start

```bash
git clone https://github.com/yourusername/shadow-portfolio.git
cd shadow-portfolio
# Open index.html in your browser — no server needed
open index.html
```

Or deploy instantly to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or [GitHub Pages](https://pages.github.com) — it's static HTML.

---

## Customisation Guide

Search for `TODO` comments in `index.html` — every section that needs your content is marked. Here's a quick map:

### Identity
| What | Where |
|------|--------|
| Your initials (nav sigil + sigil frame) | `index.html` → `<a class="nav-sigil">` and `.sigil-initials` |
| Your name | `index.html` → `#hero .hero-name` |
| Your roles / tagline | `index.html` → `.hero-title` and `.hero-tagline` |
| Your city / country | `index.html` → `.hero-eyebrow` |
| Footer text | `index.html` → `<footer>` |

### About Section
- Replace the bio paragraphs in `#about .about-text`
- Update trait tags (`.trait-tag`) with your own keywords
- Edit the three stat boxes (`.stat-box`) — number and label

### Projects
- The first `.project-card.featured` is your headline project — give it the most detail
- Duplicate a `.project-card` block to add more projects
- Update `href` on `.project-link` to point to your GitHub / live demo
- Swap `.stack-tag` contents with your actual tech stack

### Skills
- Each `.skill-category` is a column — rename the title and skill items
- Set `data-width="N"` on each `.skill-bar-fill` where `N` is 0–100 (percentage)
- The JS reads this attribute and animates the bar on scroll

### Experience / Timeline
- Each `.timeline-item` is one role or degree
- Duplicate the block to add more entries, delete to remove
- Timeline line and markers are pure CSS — they auto-adjust

### Contact
- Replace `href="mailto:..."` with your email
- Replace LinkedIn and GitHub `href` values
- Update `/resume.pdf` to point to your actual resume file

---

## Theming

All colours are CSS custom properties at the top of `style.css`:

```css
:root {
  --void:       #04040a;   /* page background */
  --surface:    #131320;   /* card backgrounds */
  --rune-gold:  #c9a84c;   /* primary accent — the amber glow */
  --rune-bright:#f0d080;   /* brightest gold highlight */
  --rune-dim:   #7a6030;   /* muted gold for borders/tags */
  --glow:       rgba(201, 168, 76, 0.35); /* gold glow shadow */
  --text:       #e8e0d0;   /* primary text */
  --text-dim:   #9a9080;   /* secondary text */
  --text-faint: #4a4540;   /* borders, placeholders */
}
```

Change `--rune-gold` and `--glow` to retheme the entire accent colour system at once.

---

## Fonts

Loaded from Google Fonts (no install needed):

| Font | Use |
|------|-----|
| [Cinzel](https://fonts.google.com/specimen/Cinzel) | Headings, section titles, sigil |
| [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) | Labels, tags, nav, code-feel elements |
| [Crimson Text](https://fonts.google.com/specimen/Crimson+Text) | Body text, descriptions |

---

## Browser Support

Works in all modern browsers. The `clip-path` used on buttons degrades gracefully in very old browsers (just becomes a standard rectangle).

---

## License

MIT — use it, fork it, build on it. A credit or a star is appreciated but not required.

---

## Credits

Aesthetic inspired by the web novel *Shadow Slave* by Guiltythree.  
Template built by [Poojan Thakkar](https://github.com/yourusername).

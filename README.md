# 🎄 Intercambio Navideño

A web app for running a family Christmas gift exchange ("Secret Santa"). It draws who gives a gift to whom, respects household rules, and sends each person a private link to reveal their result on their phone.

✅ Used for a real family gift exchange with 10 participants across 6 households.

**[▶ Live demo](https://jcvidriales.github.io/intercambio-navideno/?c=QW5hfEx1aXM)** (sample data: Ana → Luis)

<img src="docs/screenshot.jpg" alt="Screenshot" width="300">

## How It Works

1. **The draw runs once** on the organizer's computer with `node sorteo.js`.
2. **Each person gets a private link** with their result hidden inside a code (`?c=...`).
3. **The organizer sends each link** to its owner (for example, by WhatsApp).
4. **Each person opens their link**, sees a greeting with their name, and taps a button to reveal who they give a gift to.

The organizer never sees the pairs: the script only prints the links.

## Draw Rules

- **Nobody gives a gift to themselves.**
- **Everyone gives exactly one gift and receives exactly one gift.**
- **Nobody gives a gift to someone in their own household** (useful for couples and families living together).

### The algorithm

The list is shuffled with the **Fisher–Yates algorithm** and arranged in a **circle**: each person gives a gift to the next one, and the last person gives to the first (`(i + 1) % length`). This guarantees the first two rules by design.

The household rule is enforced by **validating and retrying**: if anyone would give a gift to someone in their own household, the list is shuffled again until a valid draw is found.

## Privacy

- **Real names never reach GitHub.** Participants live in `participantes.js`, which is excluded with `.gitignore`. A sample file, `participantes.ejemplo.js`, shows the format.
- **Results are hidden in the link** with Base64 encoding, so nobody can read them by accident just by looking at a link.

> ⚠️ Base64 is encoding, not encryption. It is enough for a family exchange (like a folded piece of paper), but not for sensitive data.

## Technologies

- JavaScript (Node.js) for the draw and link generation
- HTML, CSS and the DOM for the reveal page
- URL parameters (`URLSearchParams`) and Base64
- GitHub Pages for free hosting
- Git & GitHub

## How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/jcvidriales/intercambio-navideno.git
   cd intercambio-navideno
   ```
2. Copy the sample participants file and edit it with your own names and households:
   ```bash
   cp participantes.ejemplo.js participantes.js
   ```
3. In `sorteo.js`, change `URL_PAGINA` to the address where your page is published.
4. Run the draw **once** and send each person their link:
   ```bash
   node sorteo.js
   ```

## Project Structure

```
intercambio-navideno/
├── index.html                  # Reveal page (HTML, CSS and JavaScript)
├── sorteo.js                   # Draw logic and link generation
├── participantes.ejemplo.js    # Sample participants file
├── participantes.js            # Real participants (not committed)
├── docs/screenshot.jpg         # Screenshot for this README
└── .gitignore                  # Keeps participantes.js out of the repository
```

## What I Learned

- Designing an algorithm that guarantees fair results (shuffle + circle)
- Validating results and retrying until constraints are met
- Separating private data from code with `module.exports`, `require` and `.gitignore`
- Rewriting a commit with `git commit --amend` before publishing it
- Building a mobile-friendly page with HTML, CSS and the DOM
- Passing data through URL parameters and handling invalid links
- Publishing a site with GitHub Pages
- Debugging silent errors (a typo in `length` that made every draw "valid")

## Possible Improvements

- Single link for everyone, with a name list and a personal PIN
- A backend (Node.js, Express and MongoDB) to store results privately
- Real encryption instead of Base64
- A form to enter participants from the browser instead of editing a file
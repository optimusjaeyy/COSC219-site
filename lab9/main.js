/*
  COSC 219 — Lab 9 · main.js
  The only file that touches the page.
*/

// import TRAIL_IDS from ./api.js
// import loadSome and uiState from ./app.js
import { TRAIL_IDS } from "./api.js";
import { loadSome, uiState } from "./app.js";

/* Collect the four state panels by id. */
const panels = {
  loading: document.querySelector("#loading"),
  error: document.querySelector("#error"),
  empty: document.querySelector("#empty"),
  loaded: document.querySelector("#loaded"),
};

/* show(state) — toggle d-none so exactly ONE panel is visible.

   Bootstrap's d-none is display:none, so this needs no CSS of your own:
     el.classList.toggle("d-none", name !== state);
*/
function show(state) {
  for (const [name, el] of Object.entries(tabs)) {
    el.classList.toggle("d-none", name !== state);
  }
}

/* card(trail) — one column holding a .card.

   You may build the card's shell with a template string, because it
   contains no data. The trail's name and description go in AFTERWARDS
   with textContent. Lab 7's rule has not changed. */

function card(trail) {
  const col = document.createElement("div");
  col.className = "col";

  const cardEl = document.createElement("div");
  cardEl.className = "card h-100";

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h2");
  title.className = "card-title h5";
  title.textContent = trail;

  body.append(title);
  cardEl.append(body);
  col.append(cardEl);

  return col;
}

/* load() — the sequence:

     1. show the loading state
     2. await the data
     3. work out the state with uiState, fill the grid if it is "loaded"
     4. show that state
     5. if anything throws, put the message in the error panel and show it
*/
async function load() {
  show("loading");
  try {
    const { loaded } = await loadSome(TRAIL_IDS);
    const state = uiState({ items: loaded });
    if (state === "loaded") {
      panels.loaded.replaceChildren(...loaded.map(card));
    }
    show(state);
  } catch (err) {
    panels.error.textContent = err.message;
    show("error");
  }
}
/* Wire the Load button, then call load() once so the page is not blank. */
document.querySelector("#load-btn").addEventListener("click", load);
load();

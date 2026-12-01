/*
  COSC 219 — Lab 10 · main.js
  Keep the Bootstrap page from Lab 9. Only the data source changes.
*/

// import withState from ./api.js
import { withState } from "./api.js";

const DATA_URL = "data/trails.json";

/* Collect the four state panels, as in Lab 9. */
const panels = {
  loading: document.querySelector("#loading"),
  error: document.querySelector("#error"),
  empty: document.querySelector("#empty"),
  loaded: document.querySelector("#loaded"),
};

/* show(state) — toggle d-none so exactly one panel is visible. */
function show(state) {
  for (const [name, el] of Object.entries(panels)) {
    el.classList.toggle("d-none", name !== state);
  }
}

/* card(trail) — one .col holding a .card.
   The name and the description go in with textContent. The data now comes
   from a file over HTTP, so this matters more, not less. */
function card(trail) {
  const col = document.createElement("div");
  col.className = "col";

  const cardEl = document.createElement("div");
  cardEl.className = "card h-100";

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h2");
  title.className = "card-title h5";
  title.textContent = trail.name;

  const text = document.createElement("p");
  text.className = "card-text";
  text.textContent = `${trail.km} km · ${trail.rating} · ${trail.gain} m gain`;

  body.append(title, text);
  cardEl.append(body);
  col.append(cardEl);

  return col;
}

/* load(url) — hand withState the four handlers:

     onLoading  show the spinner
     onLoaded   fill the grid, show it
     onEmpty    show the empty message
     onError    put the message in the alert, show it

   Then wire the Load button and call load("data/trails.json") once.

   Test it against all four files by changing the url:
     data/trails.json  data/empty.json  data/nope.json  data/broken.json
*/
async function load(url) {
  await withState(url, {
    onLoading: () => show("loading"),

    onLoaded: (trails) => {
      panels.loaded.replaceChildren(...trails.map(card));
      show("loaded");
    },

    onEmpty: () => show("empty"),

    onError: (message) => {
      panels.error.textContent = message;
      show("error");
    },
  });
}

document
  .querySelector("#load-btn")
  .addEventListener("click", () => load(DATA_URL));
load(DATA_URL);

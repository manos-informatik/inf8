"use strict";

// Je zwei aufeinanderfolgende Karten bilden wie in der Logseq-Abfrage eine Gruppe.
const cards = [
  "Rückgabetyp",
  "Datentyp des Rückgabewerts. void steht für eine Funktion ohne Rückgabewert.",
  "Funktionsname",
  "Name, unter dem die Funktion aufgerufen wird.",
  "Parameter",
  "Variablen im Funktionskopf. Sie erhalten beim Aufruf die Werte der Argumente und gelten im Funktionsrumpf (Gültigkeitsbereich wie eine lokale Variable).",
  "Rückgabe",
  "return beendet die Funktion und gibt den Rückgabewert zurück. Bei einem Rückgabetyp ungleich void muss jeder reguläre Ausführungspfad einen Wert zurückgeben.",
  "Rückgabewert",
  "Konkreter Wert, den die Funktion an die Aufrufstelle zurückgibt.",
  "Funktionsaufruf",
  "Ruft die Funktion auf. Nach dem Namen stehen die Argumente in Klammern, etwa verdopple(5)."
];
const ids = "ABCDEFGHIJKL";
const cookieName = "inf8-funktionen-fachbegriffe-v1";
const securePage = location.protocol === "https:";
const embedded = window.self !== window.top && securePage;
const progressCookie = embedded ? cookieName + "-embed" : cookieName;
const byId = id => document.getElementById(id);
const grid = byId("grid");
const download = byId("download");
let helpTimer;

function freshRound() {
  const order = [...ids];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { order, slots: Array(cards.length).fill(0), checked: false };
}

function readCookie(name) {
  return document.cookie.split("; ").find(entry => entry.startsWith(name + "="))?.slice(name.length + 1);
}

function restore() {
  try {
    const saved = readCookie(progressCookie) ?? (embedded ? readCookie(cookieName) : "");
    const parts = /^([A-L]{12})-([0-6]{12})-([01])$/.exec(saved);
    if (parts && new Set(parts[1]).size === cards.length) {
      return { order: [...parts[1]], slots: [...parts[2]].map(Number), checked: parts[3] === "1" };
    }
  } catch {
    // Bei gesperrten Cookies bleibt die Übung im laufenden Tab bedienbar.
  }
  return freshRound();
}

let state = restore();

function persist() {
  const value = state.order.join("") + "-" + state.slots.join("") + "-" + Number(state.checked);
  const path = new URL(".", location.href).pathname;
  let saved = false;
  try {
    const attributes = embedded ? "; SameSite=None; Secure; Partitioned" : "; SameSite=Lax" + (securePage ? "; Secure" : "");
    document.cookie = progressCookie + "=" + value + "; Path=" + path + "; Max-Age=31536000" + attributes;
    saved = readCookie(progressCookie) === value;
  } catch {
    // Manche Browser blockieren bereits den Zugriff auf document.cookie.
  }
  byId("storage-message").textContent = saved ? "" : "Cookies sind gesperrt. Dein Fortschritt bleibt nur in diesem Tab erhalten.";
}

function activeCard() {
  return state.order.find(id => state.slots[ids.indexOf(id)] === 0);
}

function isCorrect(index) {
  return state.slots[index] === Math.floor(index / 2) + 1;
}

function clearCopyMessage() {
  if (download.hasAttribute("href")) URL.revokeObjectURL(download.href);
  download.removeAttribute("href");
  download.hidden = true;
  byId("copy-message").textContent = "";
}

function update() {
  clearCopyMessage();
  byId("help").textContent = "";
  persist();
  const active = activeCard();
  const total = state.slots.filter(Boolean).length;
  const right = state.slots.filter((_, index) => isCorrect(index)).length;
  byId("counter").textContent = total + " / 12 zugeordnet";
  byId("instruction").textContent = active ? "Klicke auf die passende Nummer." : "Klicke zum Umordnen auf eine abgelegte Karte.";
  byId("current").hidden = !active;
  byId("current").textContent = active ? cards[ids.indexOf(active)] : "";
  byId("check").disabled = total === 0;
  for (const zone of grid.children) {
    const target = zone.firstElementChild;
    target.disabled = !active;
    zone.replaceChildren(target);
    const members = state.order.map(id => ids.indexOf(id)).filter(index => state.slots[index] === Number(target.value));
    members.sort((a, b) => a % 2 - b % 2);
    for (const index of members) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "placed";
      card.dataset.id = ids[index];
      card.textContent = cards[index];
      card.title = "Karte neu zuordnen";
      if (state.checked) {
        card.dataset.check = isCorrect(index) ? "richtig" : "falsch";
        card.setAttribute("aria-description", isCorrect(index) ? "Richtig zugeordnet." : "Falsch zugeordnet.");
      }
      zone.append(card);
    }
  }
  let feedback = "";
  if (state.checked) {
    feedback = right === cards.length ? "Prima, du hast die richtige Lösung gefunden."
      : right + " von " + total + " zugeordneten Karten richtig."
        + (right < total ? " Klicke zum Ändern auf eine rot umrandete Karte." : "");
  }
  const result = byId("result");
  result.classList.toggle("success", state.checked && right === total);
  if (result.textContent !== feedback) result.textContent = feedback;
}

for (let number = 1; number <= 6; number++) {
  const zone = document.createElement("div");
  zone.className = "zone";
  const target = document.createElement("button");
  target.type = "button";
  target.className = "target";
  target.value = number;
  target.textContent = "Nummer " + number;
  zone.append(target);
  grid.append(zone);
}

grid.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const target = button.parentElement.firstElementChild;
  if (button === target) {
    const id = activeCard();
    if (!id) return;
    state.slots[ids.indexOf(id)] = Number(target.value);
  } else {
    const id = button.dataset.id;
    state.order = [id, ...state.order.filter(other => other !== id)];
    state.slots[ids.indexOf(id)] = 0;
  }
  state.checked = false;
  update();
  (target.disabled ? byId("check") : target).focus({ preventScroll: true });
});

byId("check").addEventListener("click", () => {
  state.checked = true;
  update();
});
byId("reset").addEventListener("click", () => {
  state = freshRound();
  update();
  grid.querySelector(".target").focus();
});
document.querySelector(".exercise").addEventListener("click", event => {
  if (event.target.closest("button, a")) return;
  byId("help").textContent = activeCard()
    ? "Lies die Karte. Klicke dann auf das passende Feld von „Nummer 1“ bis „Nummer 6“."
    : state.checked ? "Klicke auf eine abgelegte Karte, um sie neu zuzuordnen."
      : "Alle Karten sind zugeordnet. Klicke auf „Zuordnung prüfen“.";
  clearTimeout(helpTimer);
  helpTimer = setTimeout(() => { byId("help").textContent = ""; }, 4000);
});

async function screenshot() {
  const canvas = await html2canvas(byId("worksheet"), {
    backgroundColor: "#0f172a",
    scale: 2,
    logging: false,
    onclone: doc => { doc.getElementById("worksheet").style.padding = "1.25rem"; }
  });
  return new Promise((resolve, reject) => canvas.toBlob(blob => {
    if (blob) resolve(blob);
    else reject(new Error("PNG konnte nicht erstellt werden."));
  }, "image/png"));
}

byId("copy").addEventListener("click", async () => {
  const copy = byId("copy");
  clearCopyMessage();
  copy.disabled = true;
  const png = screenshot();
  try {
    // Den Schreibzugriff direkt beim Klick anfordern, auch wenn das Bild noch rendert.
    if (!navigator.clipboard?.write || !window.ClipboardItem) throw new Error("Zwischenablage gesperrt");
    await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
    byId("copy-message").textContent = "Bild kopiert. Füge es in Logseq mit Strg+V oder ⌘V ein.";
  } catch {
    try {
      download.href = URL.createObjectURL(await png);
      download.hidden = false;
      byId("copy-message").textContent = "Die Zwischenablage ist nicht verfügbar. Lade das Bild herunter und ziehe es in Logseq.";
    } catch {
      byId("copy-message").textContent = "Das Bild konnte nicht erstellt werden. Versuche es erneut.";
    }
  } finally {
    copy.disabled = false;
  }
});

update();

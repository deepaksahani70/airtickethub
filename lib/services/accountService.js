/*
  ACCOUNT SERVICE (dummy today, API tomorrow). Keep the return shapes when you swap in fetch().

    saveProfile(patch)                -> { ok: true }
    getSavedItems(kind)               -> Item[]          kind: "addresses"
    saveSavedItems(kind, items)       -> { ok: true }
    submitSupportRequest(values)      -> { ok: true, ticketId }
  Saved items live in localStorage for now, so they only work in client components.
*/
const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));
const KEY = (kind) => `airtickethub-saved-${kind}`;

export async function saveProfile() {
    await wait();
    return { ok: true };
}

export async function getSavedItems(kind) {
    try {
        return JSON.parse(localStorage.getItem(KEY(kind))) ?? [];
    } catch {
        return [];
    }
}

export async function saveSavedItems(kind, items) {
    try {
        localStorage.setItem(KEY(kind), JSON.stringify(items));
        return { ok: true };
    } catch {
        return { ok: false };
    }
}

export async function submitSupportRequest() {
    await wait(700);
    return { ok: true, ticketId: `TKT${Date.now().toString().slice(-7)}` };
}
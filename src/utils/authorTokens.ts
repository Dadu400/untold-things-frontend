// Private author links. When a letter is sent, the server returns a secret token that lets only its
// author read the letter while it is pending or rejected. The token lives on this device
// (localStorage) and travels only in the X-Author-Token header, never in a URL the server sees.
// The private link puts it in the URL fragment (#k=...), which browsers never send to servers or
// in Referer headers; public/index.html moves it into storage before analytics loads.

const STORAGE_KEY = "authorTokens";
const TOKEN_FORMAT = /^[A-Za-z0-9_-]{43}$/;

type TokenMap = Record<string, string>;

declare global {
    interface Window {
        __authorToken?: { id: string; token: string };
    }
}

const memory: TokenMap = {};

const readAll = (): TokenMap => {
    try {
        const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
        return {};
    }
};

export const saveAuthorToken = (id: string, token: string) => {
    if (!TOKEN_FORMAT.test(token)) return;
    memory[id] = token;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readAll(), [id]: token }));
    } catch {
        // Private browsing without storage: the in-memory copy still works for this visit.
    }
};

export const getAuthorToken = (id: string): string | null => {
    const fromLink = window.__authorToken;
    const token = memory[id] ?? readAll()[id] ?? (fromLink?.id === id ? fromLink.token : undefined);
    return token && TOKEN_FORMAT.test(token) ? token : null;
};

export const privateLink = (id: string, token: string) =>
    `${window.location.origin}/post/${id}#k=${token}`;

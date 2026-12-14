import { getAuthorToken, privateLink, saveAuthorToken } from "./authorTokens";

const TOKEN = "A".repeat(42) + "z";

beforeEach(() => {
    localStorage.clear();
    delete window.__authorToken;
});

test("stores the token per letter and reads it back", () => {
    saveAuthorToken("14921", TOKEN);
    expect(getAuthorToken("14921")).toBe(TOKEN);
    expect(getAuthorToken("14922")).toBeNull();
    expect(JSON.parse(localStorage.getItem("authorTokens") || "{}")).toEqual({ "14921": TOKEN });
});

test("ignores malformed tokens", () => {
    saveAuthorToken("1", "short");
    saveAuthorToken("2", TOKEN + "!");
    expect(getAuthorToken("1")).toBeNull();
    expect(getAuthorToken("2")).toBeNull();
});

test("uses the token handed over from a private link", () => {
    window.__authorToken = { id: "77", token: TOKEN };
    expect(getAuthorToken("77")).toBe(TOKEN);
    expect(getAuthorToken("78")).toBeNull();
});

test("private link keeps the token in the fragment only", () => {
    const url = new URL(privateLink("5", TOKEN));
    expect(url.pathname).toBe("/post/5");
    expect(url.search).toBe("");
    expect(url.hash).toBe(`#k=${TOKEN}`);
});

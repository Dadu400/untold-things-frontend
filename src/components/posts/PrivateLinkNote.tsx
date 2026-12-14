import { useState } from "react";

import { getAuthorToken, privateLink } from "../../utils/authorTokens";

// Shown to the author only (it needs the token stored on this device) under the pending/rejected badge.
// The copied link carries the token in the #fragment; public share links never use it.
// Some in-app browsers (TikTok, Instagram) block the clipboard: then the link is shown to copy by hand.
function PrivateLinkNote({ id }: { id: string }) {
    const [copied, setCopied] = useState(false);
    const [showLink, setShowLink] = useState(false);
    const token = getAuthorToken(id);
    if (!token) return null;
    const link = privateLink(id, token);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(link);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            setShowLink(true);
        }
    };

    return (
        <div className="self-center max-w-[340px] flex flex-col items-center gap-2">
            <p className="text-center text-sm font-dejavu tracking-wide text-muted">
                ეს წერილი მხოლოდ შენ ჩანს. შეინახე პირადი ბმული, რომ მოგვიანებით ნახო სტატუსი:{" "}
                <button type="button" onClick={handleCopy} className="text-[#0078FE] underline-offset-4 hover:underline">
                    {copied ? "დაკოპირდა" : "ბმულის კოპირება"}
                </button>
            </p>
            {showLink && (
                <input
                    readOnly
                    value={link}
                    aria-label="პირადი ბმული"
                    onFocus={(e) => e.currentTarget.select()}
                    autoFocus
                    className="w-full rounded-lg border border-line bg-surface px-2 py-1 text-xs text-ink"
                />
            )}
        </div>
    );
}

export default PrivateLinkNote;

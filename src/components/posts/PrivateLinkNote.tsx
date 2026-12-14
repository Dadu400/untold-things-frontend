import { useState } from "react";

import { getAuthorToken, privateLink } from "../../utils/authorTokens";

// Shown to the author only (it needs the token stored on this device) under the pending/rejected badge.
// The copied link carries the token in the #fragment; public share links never use it.
function PrivateLinkNote({ id }: { id: string }) {
    const [copied, setCopied] = useState(false);
    const token = getAuthorToken(id);
    if (!token) return null;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(privateLink(id, token));
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            setCopied(false);
        }
    };

    return (
        <p className="self-center max-w-[340px] text-center text-sm font-dejavu tracking-wide text-muted">
            ეს წერილი მხოლოდ შენ ჩანს. შეინახე პირადი ბმული, რომ მოგვიანებით ნახო სტატუსი:{" "}
            <button type="button" onClick={handleCopy} className="text-[#0078FE] underline-offset-4 hover:underline">
                {copied ? "დაკოპირდა" : "ბმულის კოპირება"}
            </button>
        </p>
    );
}

export default PrivateLinkNote;

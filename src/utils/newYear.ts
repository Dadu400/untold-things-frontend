// Decides whether a letter gets the New Year look. Purely textual, so it also applies to
// letters that were written before the edition existed and needs nothing from the backend.

const NEW_YEAR_PATTERNS: RegExp[] = [
    // ახალი წელი, ახალ წელს, ახალი წლის, ახალ 2027 წელს, ახალწელს, საახალწლო — but not "ახალი წლევანდელი"
    /ახალ(?:ი|მა|ს)?[\s-]*(?:20\d\d[\s-]*)?წ(?:ელ|ლ(?!ევანდ))/u,
    // დამდეგს გილოცავ, გილოცავ დამდეგ წელს
    /დამდეგ\p{L}*\s+(?:გილოცავ|20\d\d|წელ)|გილოცავ\p{L}*\s+დამდეგ/u,
    // გილოცავ 2027, ბედნიერი 2027 — a bare year is usually just a memory
    /(?:გილოცავ\p{L}*|ბედნიერ\p{L}*)\s+20\d\d/u,
    // 2027 წელი იწყება, 2027 წელი მოდის
    /20\d\d\s+წელი\s+(?:იწყება|დაიწყ|მოდის|შემოდის|დგება)/u,
    /თოვლის\s+ბაბუ|მეკვლე/u,
    // axali weli, axal wels, akhali tseli, saaxalwlo
    /a(?:x|kh)ali?[\s-]*(?:20\d\d[\s-]*)?(?:w|ts)(?:el|l)/,
    /\bnew[\s-]*year(?:'?s)?\b(?![\s-]*old)/,
    /\bhappy\s+20\d\d\b/,
    /[🎄🎅]/u,
];

export function isNewYearLetter({ message, messageTo = "" }: { message: string; messageTo?: string }): boolean {
    // toLowerCase also folds Georgian Mtavruli capitals into the regular letters
    return [message, messageTo].some((value) => {
        const text = value.normalize("NFC").toLowerCase().replace(/\u2019/g, "'");
        return NEW_YEAR_PATTERNS.some((pattern) => pattern.test(text));
    });
}

export type NewYearEdition = {
    year: number;
    // written in the last hours of the old year (31 December, Tbilisi)
    sentBeforeMidnight: boolean;
};

type Letter = {
    message: string;
    messageTo: string;
    timestamp: number;
    // moderator's choice stored with the letter; null/undefined leaves it to the text
    newYearEdition?: boolean | null;
};

const TBILISI_DATE = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "numeric", day: "numeric", timeZone: "Asia/Tbilisi" });

// Everything the card and the share image need, or null for an ordinary letter.
export function getNewYearEdition({ message, messageTo, timestamp, newYearEdition }: Letter): NewYearEdition | null {
    if (!(newYearEdition ?? isNewYearLetter({ message, messageTo }))) return null;

    const parts = TBILISI_DATE.formatToParts(timestamp);
    const part = (type: string) => Number(parts.find((p) => p.type === type)?.value);
    const month = part("month");
    return {
        // January still belongs to the season that began in December
        year: month === 1 ? part("year") - 1 : part("year"),
        sentBeforeMidnight: month === 12 && part("day") === 31,
    };
}

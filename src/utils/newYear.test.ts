import { getNewYearEdition, isNewYearLetter } from "./newYear";

const check = (message: string, messageTo?: string) => isNewYearLetter({ message, messageTo });

describe("isNewYearLetter", () => {
    it.each([
        "გილოცავ ახალ წელს",
        "ახალი წელი უშენოდ მოდის",
        "ახალი წლის ღამეს შენზე ვფიქრობ",
        "ბედნიერ ახალ 2027 წელს გისურვებ",
        "საახალწლო სურვილი შენ იყავი",
        "ახალწელს გილოცავ",
        "ახალს წელს შემირიგდი",
        "2027 წელი იწყება",
        "ახალ\nწელს",
        "ᲐᲮᲐᲚ ᲬᲔᲚᲡ ᲒᲘᲚᲝᲪᲐᲕ",
        "დამდეგს გილოცავ",
        "გილოცავ 2027 წელს",
        "თოვლის ბაბუას შენი თავი ვთხოვე",
        "gilocav axal wels",
        "akhali tseli modis",
        "Happy New Year, wherever you are",
        "New Year’s Eve without you",
        "happy 2027",
        "მენატრები 🎄",
    ])("recognises %s", (message) => expect(check(message)).toBe(true));

    it.each([
        "",
        "მენატრები",
        "ახალი ცხოვრება დავიწყე",
        "2019 წელს გაგიცანი",
        "ერთი წელი გავიდა",
        "გილოცავ დაბადების დღეს",
        "ახალი წლევანდელი სიმღერა",
        "ბედნიერი ვიყავი შენთან",
        "I knew years ago",
        "a new day",
        "🎉❤️",
    ])("leaves %s alone", (message) => expect(check(message)).toBe(false));

    it("also looks at the recipient", () => {
        expect(check("კარგი იყავი", "ახალ წელს")).toBe(true);
        expect(check("კარგი იყავი", "ნინის")).toBe(false);
    });
});

describe("getNewYearEdition", () => {
    const at = (iso: string) => Date.parse(`${iso}+04:00`);
    const plain = { message: "მენატრები", messageTo: "ნინი", timestamp: at("2026-12-20T12:00:00") };
    const themed = { ...plain, message: "გილოცავ ახალ წელს" };

    it("follows the text when nothing was chosen by hand", () => {
        expect(getNewYearEdition(plain)).toBeNull();
        expect(getNewYearEdition({ ...plain, newYearEdition: null })).toBeNull();
        expect(getNewYearEdition(themed)).not.toBeNull();
        expect(getNewYearEdition({ ...themed, newYearEdition: null })).not.toBeNull();
    });

    it("lets the manual choice win in both directions", () => {
        expect(getNewYearEdition({ ...plain, newYearEdition: true })).not.toBeNull();
        expect(getNewYearEdition({ ...themed, newYearEdition: false })).toBeNull();
    });

    it.each([
        ["2026-12-30T23:59:59", 2026, false],
        ["2026-12-31T00:00:00", 2026, true],
        ["2026-12-31T23:59:59", 2026, true],
        ["2027-01-01T00:00:00", 2026, false],
        ["2025-12-31T20:00:00", 2025, true],
        ["2026-07-31T12:00:00", 2026, false],
    ])("%s in Tbilisi: edition %s, before midnight %s", (iso, year, sentBeforeMidnight) =>
        expect(getNewYearEdition({ ...themed, timestamp: at(iso) })).toEqual({ year, sentBeforeMidnight })
    );
});

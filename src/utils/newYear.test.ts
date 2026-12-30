import { isNewYearLetter } from "./newYear";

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

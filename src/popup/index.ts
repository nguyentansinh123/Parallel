export {};

const sourceLanguage = document.querySelector<HTMLSelectElement>("#source-language")!;
const targetLanguage = document.querySelector<HTMLSelectElement>("#target-language")!;

const codes = [
    "ar", "bg", "bn", "ca", "cs", "da", "de", "el", "en", "es", "fa", "fi", "fil", "fr",
    "he", "hi", "hr", "hu", "id", "it", "ja", "ko", "ms", "nl", "no", "pl", "pt", "ro",
    "ru", "sk", "sr", "sv", "sw", "ta", "th", "tr", "uk", "ur", "vi", "zh-Hans", "zh-Hant",
];

const names = new Intl.DisplayNames("en", { type: "language" });
const languages = codes
    .map((code) => ({ code, name: names.of(code) ?? code }))
    .sort((first, second) => first.name.localeCompare(second.name, "en"));

for (const { code, name } of languages) {
    sourceLanguage.add(new Option(name, code));
    targetLanguage.add(new Option(name, code));
}

targetLanguage.value = "no";

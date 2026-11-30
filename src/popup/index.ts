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

const storage = chrome.storage.local;

const { sourceLanguage: savedSourceLanguage } = await storage.get<{ sourceLanguage?: string }>("sourceLanguage");
const { targetLanguage: savedTargetLanguage } = await storage.get<{ targetLanguage?: string }>("targetLanguage");

sourceLanguage.value = savedSourceLanguage ?? "auto";
targetLanguage.value = savedTargetLanguage ?? "no";

sourceLanguage.addEventListener("change", () => {
    storage.set({ sourceLanguage: sourceLanguage.value }).catch(console.error);
});

targetLanguage.addEventListener("change", () => {
    storage.set({ targetLanguage: targetLanguage.value }).catch(console.error);
});

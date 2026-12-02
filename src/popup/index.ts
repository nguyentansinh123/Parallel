export {};

// Browser local storage
const storage = chrome.storage.local;

// The language Selection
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
    targetLanguage.add(new Option(name, code));
}

const { targetLanguage: savedTargetLanguage } = await storage.get<{ targetLanguage?: string }>("targetLanguage");

targetLanguage.value = savedTargetLanguage ?? "no";

targetLanguage.addEventListener("change", () => {
    storage.set({ targetLanguage: targetLanguage.value }).catch(console.error);
});

// the input key

let geminiInputButton = document.getElementById("gemini")
console.log(geminiInputButton);

const apiKey = document.querySelector<HTMLInputElement>("#api-key")!;
const toggleKey = document.querySelector<HTMLButtonElement>("#toggle-key")!;
toggleKey.addEventListener("click", () => {
    const reveal = apiKey.type === "password";
    apiKey.type = reveal ? "text" : "password";
    toggleKey.textContent = reveal ? "Hide" : "Show";
    toggleKey.setAttribute("aria-label", reveal ? "Hide API key" : "Show API key");
});

const apiKeyLabel = document.querySelector<HTMLLabelElement>("#api-key-label")!;
document.querySelector(".provider-options")!.addEventListener("change", (event) => {
    if (event.target instanceof HTMLInputElement) {
        apiKeyLabel.textContent = event.target.value === "deepseek" ? "DeepSeek API key" : "Gemini API key";
    }
});


// api key

const form = document.querySelector<HTMLFormElement>("#translation-settings")!;

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const provider = new FormData(form).get("provider");
    const key = provider === "deepseek" ? "deepSeekAPIKey" : "geminiAPIKey";
    storage.set({ [key]: apiKey.value }).catch(console.error);
});

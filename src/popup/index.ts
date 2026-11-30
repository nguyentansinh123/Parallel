export {};

const providers = {
    gemini: { label: "Gemini", keyName: "geminiApiKey" },
    deepseek: { label: "DeepSeek", keyName: "deepseekApiKey" },
} as const;

type Provider = keyof typeof providers;
type TranslationSettings = {
    sourceLanguage: string;
    targetLanguage: string;
    provider: Provider;
};

const defaults: TranslationSettings = {
    sourceLanguage: "auto",
    targetLanguage: "vi",
    provider: "gemini",
};

const languageCodes = [
    "ar", "bg", "bn", "ca", "cs", "da", "de", "el", "en", "es", "fa", "fi", "fil", "fr",
    "he", "hi", "hr", "hu", "id", "it", "ja", "ko", "ms", "nl", "no", "pl", "pt", "ro",
    "ru", "sk", "sr", "sv", "sw", "ta", "th", "tr", "uk", "ur", "vi", "zh-Hans", "zh-Hant",
];

const form = document.querySelector<HTMLFormElement>("#translation-settings")!;
const fields = document.querySelector<HTMLFieldSetElement>("#settings-fields")!;
const sourceLanguage = document.querySelector<HTMLSelectElement>("#source-language")!;
const targetLanguage = document.querySelector<HTMLSelectElement>("#target-language")!;
const gemini = document.querySelector<HTMLInputElement>("#gemini")!;
const deepseek = document.querySelector<HTMLInputElement>("#deepseek")!;
const keyLabel = document.querySelector<HTMLLabelElement>("#api-key-label")!;
const keyInput = document.querySelector<HTMLInputElement>("#api-key")!;
const toggleKey = document.querySelector<HTMLButtonElement>("#toggle-key")!;
const save = document.querySelector<HTMLButtonElement>("#save-settings")!;
const status = document.querySelector<HTMLParagraphElement>("#settings-status")!;

let selectedProvider: Provider = defaults.provider;
const apiKeys: Record<Provider, string> = { gemini: "", deepseek: "" };
const editedKeys = new Set<Provider>();

const languageNames = new Intl.DisplayNames("en", { type: "language" });
const languageOptions = languageCodes
    .map((code) => ({ code, name: languageNames.of(code) ?? code }))
    .sort((first, second) => first.name.localeCompare(second.name, "en"));

for (const { code, name } of languageOptions) {
    sourceLanguage.add(new Option(name, code));
    targetLanguage.add(new Option(name, code));
}

function showStatus(message: string, isError = false) {
    status.textContent = message;
    status.dataset.error = String(isError);
}

function setKeyVisibility(visible: boolean) {
    keyInput.type = visible ? "text" : "password";
    toggleKey.textContent = visible ? "Hide" : "Show";
    toggleKey.setAttribute("aria-label", visible ? "Hide API key" : "Show API key");
}

function showProvider(provider: Provider) {
    selectedProvider = provider;
    gemini.checked = provider === "gemini";
    deepseek.checked = provider === "deepseek";
    keyLabel.textContent = `${providers[provider].label} API key`;
    keyInput.value = apiKeys[provider];
    setKeyVisibility(false);
}

form.addEventListener("input", () => showStatus(""));
gemini.addEventListener("change", () => showProvider("gemini"));
deepseek.addEventListener("change", () => showProvider("deepseek"));

keyInput.addEventListener("input", () => {
    apiKeys[selectedProvider] = keyInput.value;
    editedKeys.add(selectedProvider);
});

toggleKey.addEventListener("click", () => setKeyVisibility(keyInput.type === "password"));

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (save.disabled) return;

    fields.disabled = true;
    save.disabled = true;
    showStatus("Saving…");

    const updates: Record<string, TranslationSettings | string> = {
        translationSettings: {
            sourceLanguage: sourceLanguage.value,
            targetLanguage: targetLanguage.value,
            provider: selectedProvider,
        },
    };
    for (const provider of editedKeys) {
        updates[providers[provider].keyName] = apiKeys[provider].trim();
    }

    try {
        await chrome.storage.local.set(updates);
        for (const provider of editedKeys) {
            apiKeys[provider] = apiKeys[provider].trim();
        }
        editedKeys.clear();
        showProvider(selectedProvider);
        showStatus("Settings saved.");
    } catch {
        showStatus("Couldn't save settings. Try again.", true);
    } finally {
        fields.disabled = false;
        save.disabled = false;
    }
});

async function loadSettings() {
    sourceLanguage.value = defaults.sourceLanguage;
    targetLanguage.value = defaults.targetLanguage;

    try {
        // Keep provider credentials accessible to extension pages and the service worker only.
        await chrome.storage.local.setAccessLevel({ accessLevel: "TRUSTED_CONTEXTS" });
        const stored = await chrome.storage.local.get({
            translationSettings: defaults,
            geminiApiKey: "",
            deepseekApiKey: "",
        });
        const settings: Partial<TranslationSettings> = stored.translationSettings ?? defaults;
        sourceLanguage.value = settings.sourceLanguage ?? defaults.sourceLanguage;
        targetLanguage.value = settings.targetLanguage ?? defaults.targetLanguage;
        if (!sourceLanguage.value) sourceLanguage.value = defaults.sourceLanguage;
        if (!targetLanguage.value) targetLanguage.value = defaults.targetLanguage;

        apiKeys.gemini = typeof stored.geminiApiKey === "string" ? stored.geminiApiKey : "";
        apiKeys.deepseek = typeof stored.deepseekApiKey === "string" ? stored.deepseekApiKey : "";
        showProvider(settings.provider === "deepseek" ? "deepseek" : "gemini");
        fields.disabled = false;
        save.disabled = false;
    } catch {
        showStatus("Couldn't load settings. Reopen the popup to try again.", true);
    }
}

void loadSettings();

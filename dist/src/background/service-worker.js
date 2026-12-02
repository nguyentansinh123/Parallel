import { freeTierFlashGemini } from "./geminiAPI_Beta.js";
// Need review
const workerRuntime = typeof browser !== "undefined" && browser.runtime ? browser.runtime : chrome.runtime;
workerRuntime.onMessage.addListener(async (message, sender) => {
    if (message?.action !== "REQUEST_TRANSLATION" || sender.id !== workerRuntime.id)
        return;
    const text = message.payload?.data;
    if (typeof text !== "string" || !text.trim()) {
        return Promise.reject(new Error("Expected non-empty text."));
    }
    const translatedText = await freeTierFlashGemini(text);
    return translatedText;
});

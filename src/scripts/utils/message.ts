
// need review

const requestTranslation = async (text: string): Promise<string> => {
  const goodText = text.trim();

  const response: unknown = await extensionRuntime.sendMessage(
    {
      action: "REQUEST_TRANSLATION",
      payload: { data: goodText },
    },
  );
  if (response && typeof response === "object" && "error" in response && typeof response.error === "string") {
    throw new Error(response.error);
  }
  if (typeof response !== "string") throw new Error("Expected a translation string");
  return response;
};

const LOCALE_SCRIPT = `
(function () {
  try {
    document.documentElement.lang = "en";
  } catch (e) {}
})();
`;

/**
 * Sets <html lang> to English before first paint.
 */
export function LocaleScript() {
  return <script dangerouslySetInnerHTML={{ __html: LOCALE_SCRIPT }} />;
}

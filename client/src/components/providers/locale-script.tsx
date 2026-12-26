const LOCALE_SCRIPT = `
(function () {
  try {
    var segment = location.pathname.split("/")[1];
    document.documentElement.lang = segment === "ta" ? "ta" : "en";
  } catch (e) {}
})();
`;

/**
 * Sets <html lang> from the URL's locale segment before first paint. The
 * root layout can't read the [locale] route param itself, so this mirrors
 * ThemeScript's early-inline-script approach instead.
 */
export function LocaleScript() {
  return <script dangerouslySetInnerHTML={{ __html: LOCALE_SCRIPT }} />;
}

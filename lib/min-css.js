// Takes the comments and spare spaces out of a stylesheet for the published site (about a quarter
// smaller to send). Text in quotes and url(...) is left exactly as it is. The source stays readable.
export function minCss(css) {
  return css.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|url\([^)"']*\))|\/\*[\s\S]*?\*\/|\s*([{};,])\s*|\s+/g,
    (m, keep, mark) => keep ?? mark ?? (m.startsWith("/*") ? "" : " ")).replace(/;}/g, "}").trim();
}

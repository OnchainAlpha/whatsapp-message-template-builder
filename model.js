function sampleTemplate() {
  return {
    template:
      "Hi {{name}}, your {{workshop}} workshop is on {{date}}. Would you like the materials list? Say stop if you prefer no more reminders.",
    values: { name: "Jo", workshop: "block printing", date: "Friday at 10:00" },
    optOut: false,
  };
}

function previewTemplate({ template, values, optOut }) {
  const hold = (issue) => ({ text: "", issue });
  if (optOut === true) return hold("Opted out. No draft available.");
  if (optOut !== false) return hold("Confirm the contact preference.");
  if (typeof template !== "string" || !template.trim()) return hold("Enter a template.");
  const pattern = /\{\{\s*([a-zA-Z][a-zA-Z0-9_]*)\s*\}\}/gu;
  const keys = [...new Set(Array.from(template.matchAll(pattern), (match) => match[1]))];
  if (/[{}]/u.test(template.replace(pattern, ""))) return hold("Check the placeholder braces.");
  if (!keys.length) return hold("Include at least one named variable.");
  const unknown = keys.filter((key) => !["name", "workshop", "date"].includes(key));
  if (unknown.length) return hold("Unknown variables: " + unknown.join(", ") + ".");
  const missing = keys.filter(
    (key) =>
      !values ||
      !Object.hasOwn(values, key) ||
      typeof values[key] !== "string" ||
      !values[key].trim(),
  );
  if (missing.length) return hold("Missing values: " + missing.join(", ") + ".");
  const text = template.trim().replace(pattern, (_, key) => values[key].trim());
  if (/[{}]/u.test(text)) return hold("Remove unresolved braces from field values.");
  return { text, issue: "" };
}

if (typeof module !== "undefined") module.exports = { previewTemplate, sampleTemplate };

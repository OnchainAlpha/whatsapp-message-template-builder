const test = require("node:test");
const assert = require("node:assert/strict");
const { previewTemplate, sampleTemplate } = require("./model.js");

test("replaces repeated variables literally", () => {
  const sample = sampleTemplate();
  sample.template = "Hi {{ name }} and {{name}}";
  sample.values.name = "$&";
  assert.equal(previewTemplate(sample).text, "Hi $& and $&");
});
test("withholds partial previews for missing, unknown or malformed placeholders", () => {
  const sample = sampleTemplate();
  for (const template of ["{{role}}", "Hi {name}", "{{name}", "", "{{constructor}}"])
    assert.equal(previewTemplate({ ...sample, template }).text, "");
  sample.values.date = "  ";
  assert.equal(previewTemplate(sample).issue, "Missing values: date.");
  sample.values.date = "{{name}}";
  assert.equal(previewTemplate(sample).text, "");
});
test("an opt-out takes precedence and an unknown preference stays blocked", () => {
  assert.match(previewTemplate({ optOut: true }).issue, /Opted out/);
  assert.equal(previewTemplate({ ...sampleTemplate(), optOut: null }).text, "");
});

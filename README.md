# WhatsApp Message Template Builder and Variable Preview

**[Try the live demo →](https://onchainalpha.github.io/whatsapp-message-template-builder/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Turn a fictional workshop reminder into a personalized WhatsApp draft. Test missing values, check permission and see what happens if the recipient opts out.

![A template with name, workshop and date variables beside a draft and two unchecked review controls](preview.png)

## Try it in your browser

1. The local example supports three named fields, `{{name}}`, `{{workshop}}` and `{{date}}`. Select **Remove date**. The preview stays hidden until the missing value is restored.
2. Reset the example and check both review boxes. Edit one word of the template. The review state clears immediately.
3. Enable **Recipient opted out**. The draft disappears and review is disabled, even with complete values.

The demo uses its own simple placeholder format. Repeated fields are allowed. Unknown names, malformed braces and unresolved values block the preview. The decline sentence is part of the default fictional copy.

Named variables are a local teaching format. This simulation cannot check platform acceptance or authorize contact. Keep permission and exact wording under human review. This independent Wirebrain simulation uses fictional examples. It has no official affiliation with WhatsApp. It connects to no messaging account and sends no messages. Your edits stay in the page.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { previewTemplate, sampleTemplate } = require("./model.js");
const sample = sampleTemplate();
sample.values.date = "";
console.log(previewTemplate(sample).issue); // Missing values: date.
```

[Download the demo](https://github.com/OnchainAlpha/whatsapp-message-template-builder/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20whatsapp-message-template-builder) to request access. Mention `whatsapp-message-template-builder` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)

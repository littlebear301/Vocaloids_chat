# Sekai Chat (fan-made demo)

A small fan-made Vocaloid and Project SEKAI character chat. It uses SmolLM2-360M-Instruct, an openly licensed model, directly in the browser through Transformers.js. No API key or AI server is used.

## Try it

Open this project from a web server (for example, GitHub Pages) in a modern browser. Because it uses JavaScript modules, opening the file directly with `file://` may not work. The first AI use needs Wi-Fi to download the model files; this can be a large download. After the model is cached, replies are generated on the device. AI support and speed depend on the browser and device. An older or low-memory iPad may not be able to run it.

## Privacy and safety

The app does not send chat messages to an AI service: generation happens in the browser. The model files are downloaded from Hugging Face when needed. Chat history is stored in this browser's local storage, separately for each character; **New chat** erases the selected character's saved history. Anyone who can use this browser profile may be able to see that local history. Don't enter your name, address, school, passwords, or other private details.

AI rules are not a guarantee of safety or correctness. This app is not a trusted adult, therapist, or emergency service. If a conversation worries you, stop and tell a trusted adult. The app is a fan project and the character portrayals are unofficial.

## About the model and copyright

The app uses the `onnx-community/SmolLM2-360M-Instruct` model. SmolLM2 is released under the Apache-2.0 license, a permissive open-source license; it is **not** accurate to say the model is “copyright-free”—software and model files can still have copyright and license terms. See the [model card and license](https://huggingface.co/onnx-community/SmolLM2-360M-Instruct) and [Transformers.js](https://huggingface.co/docs/transformers.js). This is a general-purpose model, not a model specially trained on these characters.

## Files

- `index.html` — page structure and character list
- `styles.css` — colors and layout
- `app.js` — browser AI, chat history, and local fallback replies

## License

This app's source code is available under the repository's MIT license. The AI model and its dependencies have their own licenses; see their respective project pages.

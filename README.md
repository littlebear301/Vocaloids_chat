# Sekai Chat (fan-made demo)

A small fan-made Vocaloid and Project SEKAI character chat. It uses SmolLM2-360M-Instruct, an openly licensed model, directly in the browser through Transformers.js. No API key or AI server is used.

## Safety filter

A basic filter now checks both the user's message and the AI's reply. It blocks many obvious profanity, bullying, sexual, violent, weapon, and self-harm phrases and replaces unsafe output with a kind, non-graphic response.

This filter is **not a guarantee**: spelling tricks, euphemisms, new phrases, and language variations can bypass it. AI can still make mistakes. Use the app with a trusted adult nearby, do not share private information, and stop if a reply worries you.

## Try it

Open this project from a web server (for example, GitHub Pages) in a modern browser. Because it uses JavaScript modules, opening the file directly with `file://` may not work. The first AI use needs a Wi-Fi connection to download model files. Later uses may use browser cache.

## Privacy

The app does not send chat messages to an AI service: generation happens in the browser. Model files are downloaded from Hugging Face when needed. Chat history is stored in this browser's local storage and can be cleared with **New chat**.

AI rules are not a guarantee of safety or correctness. This app is not a trusted adult, therapist, or emergency service. If a conversation worries you, stop and tell a trusted adult.

## About the model and copyright

The app uses `onnx-community/SmolLM2-360M-Instruct`. Apache-2.0 is a permissive open-source license, but that does not mean training data or every generated phrase is necessarily copyright-free. The app's source code is MIT-licensed.

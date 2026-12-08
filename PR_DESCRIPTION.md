# @littlebear301/Vocaloids_chat: Add a basic safety filter

## Summary

Adds local filtering for obvious unsafe language and topics in both user prompts and generated AI replies.

## Safety behavior

- Blocks many obvious profanity, bullying, sexual, violent, weapon, and self-harm phrases
- Replaces unsafe AI replies with a kind, safe fallback
- Keeps the existing chat history feature
- Keeps generation in the browser

## Limitations

A word filter cannot guarantee complete safety. Obfuscation and unfamiliar language can get through. Adult supervision and trusted-person support are still required.

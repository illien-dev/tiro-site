# Product

<!-- impeccable:product-schema 1 -->

## Platform

web (the product site, `site/`). The product itself is a desktop app for Windows and macOS.

## Stack

Astro with TypeScript and Tailwind, static output, deployed by Cloudflare at `tiro.illien.dev` on every push to `main` of a separate site repository mounted here as the `site` submodule.

## Users

People who write all day and would rather speak: writers, office workers, support and sales people, developers. The site's visitor is often not technical: they searched for "dictado por voz para Windows", "voice typing for Mac", "Wispr Flow alternative" and must understand in seconds what Tiro does and that installing it is safe and simple.

## Product Purpose

Tiro replaces the keyboard with the microphone: press a shortcut, speak, and clean text is written where the cursor is, in any app. Success for the site is a visitor who understands the before/after and downloads the installer for their system.

## Positioning

Everything runs on the user's computer: no cloud, no account, no word limit, free and open source (AGPL-3.0). Cleanup removes filler words, repetitions and changes of mind without ever answering what was dictated. A review step (Insert / Discard) shows the text before it is written.

## Operating Context

Windows 10 (1809+) and 11, 64-bit; macOS 14+ on Apple Silicon. Shortcut Ctrl+Alt+Space (Mac: Control+Option+Command+Space). 1.3 GB voice models, optional 5 GB cleanup model. Downloads come from the latest GitHub release (`-setup.exe`, `-macos.zip`).

## Capabilities and Constraints

Works in any app where text can be pasted; live words while speaking with a second, careful pass; review before writing; history; custom words and saved snippets ("mi correo"); voice edits ("cambia martes por jueves", "hazlo más corto"); spoken keys ("pulsa enter"); 33 recognised languages, quality measured in Spanish and English; app UI in Spanish and English. Out of scope, and never to be promised: meeting recording, audio/video file transcription, an assistant that answers.

## Brand Commitments

Identity from kothar in `brand/`: the symbol (a T in the gesture of the Tironian note ⁊ with a dot before it), lime `#cfe05a`, ink `#14161a`, paper `#f8fafd` (white with a blue cast), dark lime `#6f7d12` for text on paper; lime never as line or text on light. Name in Space Grotesk 700 lowercase; text Inter; labels JetBrains Mono. References: dot-matrix recorder (dots as the unit, graphite ground), "Stop listening" card (rounded tiles, one warm accent), Voice Memos (two-tone flatness), Ardex heat grid (the grid). Dislikes: beige, and the sound-wave / microphone / speech-bubble / sparkle / gradient-orb clichés of the category. Site must have light and dark themes, Spanish and English, constant motion and animated background shapes, pointer-appropriate cursors.

## Evidence on Hand

Real before/after cleanup examples (README); comparison table with Windows dictation, Mac Dictation, Wispr Flow, Superwhisper, checked December 2026; models named (Nemotron 3.5 ASR Streaming, Parakeet Ultra, Gemma 4). No testimonials, user counts or benchmarks exist: do not invent them.

## Product Principles

1. Show the before/after; it is the whole argument.
2. Your words stay on your computer; say it plainly, prove it with what is not needed (account, internet, payment).
3. One job: writing by voice. Never imply meetings, files or an assistant.
4. Speak to a non-technical person first; technical detail is available, never in the way.

## Accessibility & Inclusion

Constant motion must respect `prefers-reduced-motion` and offer a pause control; text contrast follows the brand's measured pairs.

# Project: Type Master (Monkeytype Clone)

## Overview

Build on the **Type Master** starter code implemented in class using **HTML**, **CSS**, and **Vanilla JavaScript**. Your goal is to fix the edge cases in the existing DOM logic and expand it into a full, real-time typing test inspired by Monkeytype.

## What You Already Have (Starter Code)

* **HTML (`index.html`):** A single hardcoded word (`Welcome`) split into `<span class="letter">` elements, with `.current` on the first letter and an `<input type="text" id="input-field">`.

* **CSS (inside `<style>`):** Basic visual states for `.correct` (green), `.incorrect` (red), and `.current` (underline).

* **JS (`script.js`):**

  * Selects `allLetters` via `document.querySelectorAll('.letter')` and `inputField` via `#input-field`.

  * Listens to the `input` event on `inputField`.

  * Uses `updateLetterDetails(input)` to move `.current` forward and apply `.correct` or `.incorrect` to the previous letter.

## Required Tasks & Upgrades

### 1. Fix Existing Edge Cases

* **Handle `Backspace` properly:** Currently, deleting a character still moves `.current` forward and leaves `.correct`/`.incorrect` classes behind. Update `updateLetterDetails(input)` to re-evaluate the letters or handle `Backspace` via the `keydown` event so classes are cleanly removed when deleting.

* **Prevent Out-of-Bounds Errors:** Stop the code from throwing a `TypeError` when `input.length` reaches or exceeds `allLetters.length` (when the user finishes the word).

* **Handle Empty Input:** Ensure `previousLetterIndex` is not `-1` when the user clears the input field.

### 2. Dynamic Words & Sentences

* Instead of hardcoding `<span>` tags in HTML, store an array of words or quotes in `script.js`.

* Write a function to dynamically create `<span class="letter">` elements and append them to the container using `document.createElement`.

* Make sure to re-select `allLetters` after rendering a new word/sentence.

### 3. Timer, Stats & Reset

* **Timer:** Start a countdown timer (e.g., 30s or 60s) using `setInterval` on the **first** keystroke.

* **Stats:** Calculate and display **WPM** (Words Per Minute) and **Accuracy %** when the timer ends or the text is completed.

* **Reset Button:** Add a button with a `click` event listener to clear `#input-field`, reset the timer, and load a fresh word/sentence.

## Key DOM Events to Practice

* **`input`** – Already used in your starter code to track the text inside `#input-field`.

* **`keydown`** – Useful for detecting `Backspace`, `Escape`, or `Tab` + `Enter` shortcuts.

* **`click`** – Trigger the Reset button or timer mode buttons (15s / 30s / 60s).

* **`focus` / `blur`** – Highlight or dim the typing area when the user clicks in or out of `#input-field`.

* **`DOMContentLoaded`** – Render the initial word/sentence automatically when the page loads.

## Bonus Challenges

* **Rebuild with Tailwind CSS:** Replace the custom `<style>` block with **Tailwind CSS** (via CDN or CLI) to build a sleek, responsive, Monkeytype-inspired dark UI (e.g., slate/zinc background, yellow accent caret, muted untyped letters).
* **Smooth Blinking Caret:** Replace the underline on `.current` with a smooth blinking vertical caret (`|`) animation that slides cleanly from letter to letter.
* **Test Modes & Toggles:** Add Monkeytype-style mode selectors to switch between:
  * **Time mode:** 15s / 30s / 60s / 120s
  * **Words mode:** 10 / 25 / 50 / 100 words
  * **Modifiers:** Toggle *punctuation* and *numbers* on or off.
* **Keyboard Shortcuts:** Implement Monkeytype's quick-restart shortcuts (`Tab` + `Enter` or `Esc`) using `keydown` events.
* **Detailed Results Screen:** After the test ends, display **Raw WPM**, **Net WPM**, **Accuracy %**, **Characters** (correct/incorrect/extra), and a **Consistency** stat.
* **Theme Switcher:** Add a dropdown or button to switch between popular Monkeytype themes (e.g., *Serika Dark*, *Dracula*, *Nord*, *Light*).
* **Personal Best with `localStorage`:** Save and display the user's highest WPM score per mode using `localStorage`.
* **Sound Effects (Optional):** Play subtle mechanical keyboard click sounds on keystrokes (and an error sound on mistakes) using the Web Audio API or `<audio>` tags, with a mute toggle.
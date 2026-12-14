# Calculator

A client-side arithmetic calculator built with HTML, CSS, and vanilla JavaScript featuring a safe recursive-descent expression evaluator, keyboard shortcuts, and a dark/light theme toggle.

**Live Demo:** [https://rishav-raj-genx.github.io/Calculator/](https://rishav-raj-genx.github.io/Calculator/)

## Features

- **Safe Expression Evaluation:** Uses a custom tokenizer and recursive-descent parser (`evaluateExpression`) instead of `eval()`, supporting `+`, `-`, `*`, `/`, `%`, unary negation, decimals, and nested parentheses `( )`.
- **Keyboard & Button Input:** Supports clicks and keyboard shortcuts (`0-9`, operators, `(`, `)`, `Enter`/`=`, `Backspace`, `Escape`/`C`).
- **Error Handling:** Catches division by zero, malformed decimals, and unbalanced parentheses gracefully by displaying `Error`.
- **Dark / Light Mode Toggle:** Switches CSS custom property themes cleanly via the top-left sun/moon toggle button.

## Tech Stack

- HTML5 & CSS3 (CSS Grid keypad, CSS variables)
- Vanilla JavaScript (`ES6+`, recursive-descent parser)
- Font Awesome 7 icons (via cdnjs)

## Project Structure

```text
Calculator/
├── index.html   # Two-line display and 4-column button grid
├── Cal.css      # Dark/light theme variables and responsive keypad styles
├── Cal.js       # Safe tokenizer/parser, keyboard bindings, and theme switcher
└── LICENSE      # MIT License
```

## Running Locally

No build step is required. Open `index.html` or serve the directory over HTTP:

```bash
python3 -m http.server 8080
```

## Limitations

- Single calculation memory (`expression` resets on `Error`); calculation history tape and scientific functions (`sin`, `cos`, `sqrt`) are not included.
- No automated test suite is configured; expression evaluation cases are verified via Node smoke checks and browser interaction.

## License

Licensed under the [MIT License](LICENSE).

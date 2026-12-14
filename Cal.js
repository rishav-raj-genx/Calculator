const input = document.querySelector(".inpute");
const display = document.querySelector(".display");
const keysContainer = document.querySelector(".keys");
const themeIcon = document.querySelector("#color i");

let expression = "";
let isDark = true;

function tokenize(expr) {
  const tokens = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    if ("+-*/%()".includes(ch)) {
      tokens.push({ type: "op", value: ch });
      i += 1;
      continue;
    }

    if (/[0-9.]/.test(ch)) {
      let numStr = "";
      let dotCount = 0;
      while (i < expr.length && /[0-9.]/.test(expr[i])) {
        if (expr[i] === ".") dotCount += 1;
        if (dotCount > 1) throw new Error("Invalid decimal");
        numStr += expr[i];
        i += 1;
      }
      const parsed = Number(numStr);
      if (!Number.isFinite(parsed) || numStr === ".") throw new Error("Invalid number");
      tokens.push({ type: "num", value: parsed });
      continue;
    }

    throw new Error("Invalid token");
  }

  return tokens;
}

function evaluateExpression(expr) {
  const tokens = tokenize(expr);
  if (tokens.length === 0) return "";
  let pos = 0;

  function peek() {
    return tokens[pos];
  }

  function consume() {
    const tok = tokens[pos];
    pos += 1;
    return tok;
  }

  function parseExpression() {
    let left = parseTerm();
    while (peek() && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  function parseTerm() {
    let left = parseUnary();
    while (peek() && (peek().value === "*" || peek().value === "/" || peek().value === "%")) {
      const op = consume().value;
      const right = parseUnary();
      if ((op === "/" || op === "%") && right === 0) {
        throw new Error("Division by zero");
      }
      if (op === "*") left *= right;
      else if (op === "/") left /= right;
      else left %= right;
    }
    return left;
  }

  function parseUnary() {
    if (peek() && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const val = parseUnary();
      return op === "-" ? -val : val;
    }
    return parsePrimary();
  }

  function parsePrimary() {
    const tok = peek();
    if (!tok) throw new Error("Unexpected end");

    if (tok.type === "num") {
      consume();
      return tok.value;
    }

    if (tok.value === "(") {
      consume();
      const val = parseExpression();
      if (!peek() || peek().value !== ")") {
        throw new Error("Unbalanced parentheses");
      }
      consume();
      return val;
    }

    throw new Error("Unexpected token");
  }

  const result = parseExpression();
  if (pos !== tokens.length || !Number.isFinite(result)) {
    throw new Error("Malformed expression");
  }

  return Number(result.toPrecision(12)).toString();
}

function toggleTheme() {
  isDark = !isDark;
  document.body.classList.toggle("light-theme", !isDark);
  if (themeIcon) {
    themeIcon.className = isDark ? "fa-regular fa-sun" : "fa-regular fa-moon";
  }
}

function clearAll() {
  expression = "";
  input.value = "";
  display.value = "";
}

function backspace() {
  expression = expression.slice(0, -1);
  input.value = expression;
}

function calculate() {
  if (!expression) return;
  try {
    const result = evaluateExpression(expression);
    display.value = result;
    expression = result;
    input.value = "";
  } catch {
    display.value = "Error";
    expression = "";
    input.value = "";
  }
}

function appendToken(token) {
  expression += token;
  input.value = expression;
  display.value = "";
}

keysContainer.addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;

  if (btn.id === "color") {
    toggleTheme();
    return;
  }

  const key = btn.dataset.key;
  if (!key) return;

  if (key === "=") calculate();
  else if (key === "C") clearAll();
  else if (key === "backspace") backspace();
  else appendToken(key);
});

document.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;

  if (["/", "*", "-", "+", "%", "(", ")", "."].includes(event.key) || /^[0-9]$/.test(event.key)) {
    event.preventDefault();
    appendToken(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    calculate();
  } else if (event.key === "Backspace") {
    event.preventDefault();
    backspace();
  } else if (event.key === "Escape" || event.key.toLowerCase() === "c") {
    clearAll();
  }
});

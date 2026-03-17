const sourceCode = document.getElementById("sourceCode");
const analyzeBtn = document.getElementById("analyzeBtn");
const clearBtn = document.getElementById("clearBtn");
const tokensTableBody = document.getElementById("tokensTableBody");
const summary = document.getElementById("summary");

const reservedWords = new Set([
  "if", "else", "for", "while", "do", "switch", "case", "break", "continue",
  "return", "function", "const", "let", "var", "true", "false", "null"
]);

const delimiters = new Set(["(", ")", "{", "}", "[", "]", ";", ",", "."]);
const operators = new Set(["+", "-", "*", "/", "%", "=", "==", "===", "!=", "!==", ">", "<", ">=", "<=", "&&", "||", "!"]);
const symbols = new Set(["@", "#", "$", "?", ":"]);

function isLetter(char) {
  return /[a-zA-Z_]/.test(char);
}

function isDigit(char) {
  return /[0-9]/.test(char);
}

function isWhitespace(char) {
  return /\s/.test(char);
}

function tokenize(input) {
  const tokens = [];
  let i = 0;

  while (i < input.length) {
    const char = input[i];

    if (isWhitespace(char)) {
      i++;
      continue;
    }

    const threeChars = input.slice(i, i + 3);
    const twoChars = input.slice(i, i + 2);

    if (operators.has(threeChars)) {
      tokens.push(threeChars);
      i += 3;
      continue;
    }

    if (operators.has(twoChars)) {
      tokens.push(twoChars);
      i += 2;
      continue;
    }

    if (operators.has(char) || delimiters.has(char) || symbols.has(char)) {
      tokens.push(char);
      i++;
      continue;
    }

    if (isDigit(char)) {
      let number = char;
      i++;

      while (i < input.length && /[0-9.]/.test(input[i])) {
        number += input[i];
        i++;
      }

      tokens.push(number);
      continue;
    }

    if (isLetter(char)) {
      let identifier = char;
      i++;

      while (i < input.length && /[a-zA-Z0-9_]/.test(input[i])) {
        identifier += input[i];
        i++;
      }

      tokens.push(identifier);
      continue;
    }

    tokens.push(char);
    i++;
  }

  return tokens;
}

function classifyToken(token) {
  if (reservedWords.has(token)) return "palabra reservada";
  if (operators.has(token)) return "operador";
  if (delimiters.has(token)) return "delimitador";
  if (symbols.has(token)) return "símbolo";
  if (/^\d+(\.\d+)?$/.test(token)) return "número";
  if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(token)) return "identificador";
  return "desconocido";
}

function render(tokens) {
  tokensTableBody.innerHTML = "";

  if (tokens.length === 0) {
    summary.textContent = "No se encontraron tokens.";
    return;
  }

  summary.textContent = `Se encontraron ${tokens.length} tokens.`;

  tokens.forEach((token, index) => {
    const tokenType = classifyToken(token);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td><code>${token.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></td>
      <td><span class="badge tipo-${tokenType.replace(/\s+/g, "-")}">${tokenType}</span></td>
    `;

    tokensTableBody.appendChild(row);
  });
}

analyzeBtn.addEventListener("click", () => {
  const input = sourceCode.value;
  const tokens = tokenize(input);
  render(tokens);
});

clearBtn.addEventListener("click", () => {
  sourceCode.value = "";
  tokensTableBody.innerHTML = "";
  summary.textContent = "";
  sourceCode.focus();
});

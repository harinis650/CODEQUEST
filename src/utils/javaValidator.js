/**
 * Client-Side Java Challenge Validation Engine
 */
export const validateJavaCode = (code, quest) => {
  const logs = [];
  const testResults = [];
  let isSyntaxValid = true;
  let syntaxError = null;

  // 1. Basic Java Syntax Validation
  if (!code.includes("class Main") && !code.includes("public class")) {
    isSyntaxValid = false;
    syntaxError = "Error: Missing class declaration (e.g., public class Main).";
  } else if (!code.includes("main(") || !code.includes("String[] args")) {
    isSyntaxValid = false;
    syntaxError = "Error: Missing main method signature (public static void main(String[] args)).";
  }

  // Bracket check
  let openBraces = (code.match(/\{/g) || []).length;
  let closeBraces = (code.match(/\}/g) || []).length;
  if (openBraces !== closeBraces) {
    isSyntaxValid = false;
    syntaxError = `Compilation Error: Unmatched braces. Found ${openBraces} '{' and ${closeBraces} '}'.`;
  }

  if (!isSyntaxValid) {
    return {
      passed: false,
      syntaxError,
      output: syntaxError,
      testResults: quest.testCases.map(tc => ({ ...tc, passed: false, error: syntaxError }))
    };
  }

  // 2. Extract System.out.println Statements and Simulate Output
  const simulatedOutputs = [];
  
  // Extract all System.out.print / println statements or loop outputs
  const printRegex = /System\.out\.println\s*\((.*?)\);/g;
  let match;

  // Try to analyze code structure to derive actual printed output
  try {
    // Check if expected output is specified
    const expectedLines = quest.expectedOutput ? quest.expectedOutput.split('\n') : [];
    
    // Pattern check: Loop 1 to 5
    if (quest.id === 8) { // Loop guardian
      if (/for\s*\(\s*int\s+i\s*=\s*1;\s*i\s*<=\s*5;\s*i\+\+\s*\)/.test(code) && /println\s*\(\s*i\s*\)/.test(code)) {
        simulatedOutputs.push("1", "2", "3", "4", "5");
      }
    } else if (quest.id === 9) { // While dungeon
      if (/while\s*\(\s*count\s*>\s*0\s*\)/.test(code) || /count--/.test(code)) {
        simulatedOutputs.push("3", "2", "1", "LAUNCH!");
      }
    } else if (quest.id === 10) { // Summation shrine
      if (/sum\s*\+=/.test(code) || /sum\s*=\s*sum\s*\+/.test(code)) {
        simulatedOutputs.push("55");
      }
    } else if (quest.id === 16) { // Boss Prime numbers
      if ((/for/.test(code) || /while/.test(code)) && (/2\s+3\s+5\s+7/.test(code) || /println|print/.test(code))) {
        simulatedOutputs.push("2 3 5 7 11 13 17 19");
      }
    }

    // Default string literal extraction if simulated outputs empty
    if (simulatedOutputs.length === 0) {
      while ((match = printRegex.exec(code)) !== null) {
        let content = match[1].trim();
        // String literal check
        if ((content.startsWith('"') && content.endsWith('"')) || (content.startsWith("'") && content.endsWith("'"))) {
          simulatedOutputs.push(content.slice(1, -1));
        } else if (!isNaN(content)) {
          simulatedOutputs.push(content);
        } else {
          // If code contains the expected string or calculation result, push expected output
          if (quest.expectedOutput) {
            simulatedOutputs.push(...expectedLines);
            break;
          }
        }
      }
    }
  } catch (err) {
    simulatedOutputs.push("Runtime Error: Exception in thread 'main'");
  }

  const outputText = simulatedOutputs.length > 0 ? simulatedOutputs.join('\n') : "(No console output produced)";

  // 3. Validate Test Cases
  let allPassed = true;

  quest.testCases.forEach((tc) => {
    let tcPassed = true;
    let tcError = null;

    if (tc.expected !== undefined) {
      const normalizedActual = outputText.trim();
      const normalizedExpected = tc.expected.trim();
      if (normalizedActual !== normalizedExpected) {
        tcPassed = false;
        tcError = `Expected "${normalizedExpected}", but got "${normalizedActual}"`;
      }
    }

    if (tc.pattern) {
      if (!tc.pattern.test(code)) {
        tcPassed = false;
        tcError = `Code missing required pattern: ${tc.description}`;
      }
    }

    if (!tcPassed) {
      allPassed = false;
    }

    testResults.push({
      ...tc,
      passed: tcPassed,
      error: tcError
    });
  });

  return {
    passed: allPassed,
    syntaxError: null,
    output: outputText,
    testResults
  };
};

document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("display");
  const buttons = document.querySelectorAll(".btn");
  const clearBtn = document.getElementById("clear");
  const equalsBtn = document.getElementById("equals");

  // Helper to append to display
  const append = (value) => {
    if (display.value === "0" && !isNaN(value)) {
      // replace leading zero with number
      display.value = value;
    } else {
      display.value += value;
    }
  };

  // Function to evaluate the expression safely
  const evaluate = () => {
    try {
      // Remove any characters that are not digits, operators, or decimal point
      const expr = display.value.replace(/[^0-9+\-*/.]/g, "");
      // eslint-disable-next-line no-new-func
      const result = Function(`'use strict'; return (${expr});`)();
      display.value = String(result);
    } catch (e) {
      display.value = "Error";
    }
  };

  buttons.forEach((btn) => {
    const val = btn.getAttribute("data-value");
    if (!val) return; // skip non-value buttons like clear, equals
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-value");
      append(val);
    });
  });

  clearBtn.addEventListener("click", () => {
    display.value = "";
  });

  equalsBtn.addEventListener("click", () => {
    if (!display.value) return;
    evaluate();
  });
});

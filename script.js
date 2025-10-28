const numbers = Math.floor(Math.random() * 100 + 1);
// console.log(numbers);
const form = document.querySelector("form");
const guess = document.querySelector("#guess");
const submit = document.querySelector("#submit");
const message = document.querySelector("#message");
const reset = document.querySelector("#reset");
const required = document.querySelector("#required");
const guessNumber = document.querySelector("#guessNumber");

let attempt = [];
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const val = parseInt(guess.value);

  if (val === "" || val < 0 || isNaN(val)) {
    // console.log("error");
    required.style.display = "inline-block";
  } else {
    attempt.push(val);
    if (attempt.length < 10) {
      // console.log(parseInt(val));
      // console.log(attempt);
      guessNumber.append(attempt.toString());
      if (val === numbers) {
        submit.style.display = "none";
        reset.style.display = "inline-block";
        // console.log(attempt.toString());
        message.append(
          `You guess the correct one! and your previous guesses are ${attempt.toString()}`
        );
      } else if (val < numbers) {
        message.append(`📉 Too low! Try a higher number.`);
      } else if (val > numbers) {
        message.append(`📈 Too high! Try a lower number.`);
      }
    } else {
      submit.style.display = "none";
      reset.style.display = "inline-block";
      guess.value = "";
      message.append(
        `You exceed the maximum trial. correct number is ${numbers}`
      );
    }
  }
  guess.blur();
});
guess.addEventListener("focus", (e) => {
  guess.value = "";
  message.innerHTML = "";
  guessNumber.innerHTML = "";
  required.style.display = "none";
});

reset.addEventListener("click", () => {
  window.location.reload();
});

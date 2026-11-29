// Task 7: helloButton (Easy)
// Show a message when the button is clicked.
//
// - Use addEventListener with "click".
// - Change the text only after the click.
//
// Expected result:
// Before the click the paragraph shows "...".
// After the click it shows "Hello, student!".

// your code
const btn = document.querySelector("#hello-btn");
const mes = document.querySelector("#message");

btn.addEventListener("click", () => {
    mes.textContent = "Hello, student!";
})


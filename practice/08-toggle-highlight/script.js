// Task 8: toggleHighlight (Easy)
// Every click turns the highlight of the card on or off.
//
// - Use classList.toggle with the class "highlight".
//
// Expected result:
// First click: the card turns yellow.
// Second click: the card is white again.

// your code

const bigCard = document.getElementById("card");
const btn = document.querySelector("#toggle-btn"); 

    btn.addEventListener("click", () => {
        bigCard.classList.toggle("highlight");

    });

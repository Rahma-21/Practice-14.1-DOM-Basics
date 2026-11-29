// Task 1: changeTitle (Easy)
// Change the heading and the paragraph on the page.
//
// - Select the heading by its id "title" with getElementById.
// - Select the paragraph by its id "subtitle".
// - Change both texts with textContent.
//
// Expected result:
// The heading shows "Summer Sale".
// The paragraph shows "Everything is cheaper this week".

// your code

const chHeaing = document.getElementById("title");
chHeaing.textContent = "Summer Sale";

const chParagraph = document.querySelector("#subtitle");
chParagraph.textContent = "Everything is cheaper this week";

// const chHeaing = document.getElementById("title").chHeaing.textContent = "Summer Sale";
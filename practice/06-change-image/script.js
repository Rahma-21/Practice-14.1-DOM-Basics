// Task 6: changeImage (Easy)
// Change attributes of an image and a link.
//
// - Set the image src to "images/mouse.svg" and alt to "Mouse".
// - Set the link href to "https://developer.mozilla.org" and its text to "Read more".
//
// Expected result:
// The page shows the green picture with the word Mouse.
// The link says "Read more" and opens MDN.

// your code
const imgCh = document.getElementById("photo");
const linkCh = document.getElementById("link");

imgCh.src = "images/mouse.svg";
imgCh.alt = "Mouse";

linkCh.href = "https://developer.mozilla.org";
linkCh.textContent = "Read more";
// linkCh.setAttribute("href", "https://developer.mozilla.org");
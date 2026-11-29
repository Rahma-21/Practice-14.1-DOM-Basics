// Task 12: nextImage (Medium)
// The button shows the next picture. After the last one it starts again.
//
// - Keep the current index in a variable.
// - Change src and alt, and show "1 / 3" style text.
// - After the last picture go back to index 0.
//
// Expected result:
// First click: Mouse and "2 / 3".
// Second click: Monitor and "3 / 3".
// Third click: Keyboard and "1 / 3".

const images = [
  { src: "images/keyboard.svg", alt: "Keyboard" },
  { src: "images/mouse.svg", alt: "Mouse" },
  { src: "images/monitor.svg", alt: "Monitor" },
];

// your code
const imgCh = document.getElementById("photo");
const positionCh = document.getElementById("position");
const btn = document.getElementById("next");

let indx = images[0];
let cont = 1;


  btn.addEventListener("click", () => {
    if (cont <= 2 ){
      imgCh.src = images[cont].src;
      imgCh.alt = images[cont].alt;
      ++cont;
      positionCh.textContent = `${cont} / 3`
      }
      
      else { 
      imgCh.src = images[0].src;
      imgCh.alt = images[0].alt;
      cont = 1;
      positionCh.textContent = "1 / 3"}
    })







  // imgCh.src = "images/keyboard.svg";
  //     imgCh.alt = "Mouse";


//   if (cont <= 3 ){
//   btn.addEventListener("click", () => {
//       imgCh.src = images[cont].src;
//       imgCh.alt = images[cont].alt;
//       ++cont;
//       positionCh.textContent = `${cont} / 3`
      
//     })
// }

// else { cont = 0;}


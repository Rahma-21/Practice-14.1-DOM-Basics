// Task 2: productCard (Easy)
// Show the data of the product object inside the card.
//
// - Select the elements with querySelector.
// - Do not change the product object.
// - The price text is the number, a space and "OMR".
//
// Expected result:
// The card shows "Keyboard", "12 OMR" and "In stock: 5".

const product = { name: "Keyboard", price: 12, stock: 5 };

// your code
const card = document.querySelector(".card");

const cardName = card.querySelector(".name");
const cardprice = card.querySelector(".price");
const cardstock = card.querySelector(".stock");

cardName.textContent = product.name;
cardprice.textContent = `${product.price} OMR`;
cardstock.textContent = product.stock;

// حل اخر 
//  document.querySelector(".name").cardName.textContent= product.name;
//   document.querySelector(".price").cardprice.textContent= `${product.price} OMR`;
//    document.querySelector(".stock").cardstock.textContent=product.stock;

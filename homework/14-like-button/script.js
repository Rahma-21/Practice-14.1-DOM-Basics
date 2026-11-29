// Task 14: likeButton (Medium)
// The user can like and unlike the post.
//
// - The post starts with 10 likes.
// - A click on a not liked post adds 1, the class "liked" and the text "Liked".
// - A click on a liked post removes 1, removes the class and shows "Like".
//
// Expected result:
// Click: 11 likes, red button "Liked".
// Click again: 10 likes, button "Like".

// your code
const btn = document.querySelector("#like-btn");
const likess = document.querySelector("#likes");

let cont = 10;

btn.addEventListener("click", () => {

    if( btn.classList.contains("liked")){
        --cont;
        likess.textContent = cont;
        btn.textContent ="Like";
        btn.classList.remove("liked");
        
      
    }
    else{

    ++cont;
    likess.textContent = cont;
    btn.textContent ="Liked";
    btn.classList.add("liked");
}
   
})



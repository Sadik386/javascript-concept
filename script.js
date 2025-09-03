// let button = document.getElementById("btn");
// // List of all mouse events 
// // https://developer.mozilla.org/en-US/docs/Web/API/Element#mouse_events


// button.addEventListener("dblclick", ()=>{
//    alert("double click detected")})

//    button.addEventListener("click", ()=>{
  document.getElementById("btn").addEventListener("click", () => {
    console.log("Outer DIV clicked");
  }, true); // Capturing

  document.getElementById("outer").addEventListener("click", (e) => {
      console.log("parent DIV clicked");
   }); // Capturing
   document.getElementById("inside").addEventListener("click", (e) => {
    e.stopPropagation(); // Prevents the event from bubbling up to parent elements
      console.log("Inside DIV clicked");
   }); // Capturing

//    PROJECT 1
//    querySelectorAll + child control


var items = document.querySelectorAll(".menu li");

items.forEach(function(item){

  item.addEventListener("mouseenter", function(){

    items.forEach(function(li){
      li.classList.remove("active");
    });

    item.classList.add("active");

  });

});

// PROJECT 2
//    wheel event sticky navbar

var nav = document.querySelector("nav");

window.addEventListener("wheel", function(e){

  if(e.deltaY > 0){
    nav.style.top = "-80px";
  }
  else{
    nav.style.top = "0";   
  }

});

//  PROJECT 3
//    querySelectorAll + mousemove


var cards = document.querySelectorAll(".card");

cards.forEach(function(card){

  card.addEventListener("mousemove", function(){

    card.style.transform = "scale(1.1)";
    card.style.backgroundColor = "lightblue";

  });

  card.addEventListener("mouseleave", function(){

    card.style.transform = "scale(1)";
    card.style.backgroundColor = "white";

  });

});

let box = document.getElementById("box");

let position = 0;

let animation;
document.getElementById("rightBtn").addEventListener("click", function() {

    clearInterval(animation);

    animation = setInterval(function() {

        if (position >= 500) {
            clearInterval(animation);
        }
        else {
            position++;
            box.style.left = position + "px";
        }

    }, 5);

});
document.getElementById("leftBtn").addEventListener("click", function() {

    clearInterval(animation);

    animation = setInterval(function() {

        if (position <= 0) {
            clearInterval(animation);
        }
        else {
            position--;
            box.style.left = position + "px";
        }

    }, 5);

});
document.getElementById("colorBtn").addEventListener("click", function() {

    box.style.backgroundColor = "red";

});
document.getElementById("resetBtn").addEventListener("click", function() {

    clearInterval(animation);

    position = 0;

    box.style.left = "0px";

    box.style.backgroundColor = "blue";

});

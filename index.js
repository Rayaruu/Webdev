let index=0;
let colors=["cornflowerblue","lavender","sage","yellow","pink","peachpuff","lightblue","lightgreen"];

let myButton=document.getElementById("btn");
let myContainer = document.getElementsByClassName("container")[0];

myButton.addEventListener('click', function() {
	myContainer.style.background = colors[index];
    index++;
    if (index > colors.length - 1) {
        index = 0;
    }
});
let closeBtn = document.getElementById("close-button");
let openBtn = document.getElementById("open-popup");
let popup = document.getElementById("popup");
let popupParagraph = document.getElementById("popupParagraph");
let popuph2 = document.getElementById('popupH2');

let h2input = document.getElementById("titlePopUpInput");
let pinput = document.getElementById("contentPopUpInput");
let buttoninput = document.getElementById("buttonPopUpInput");

let content = document.getElementById("main-content");

openBtn.addEventListener("click", openPopUp)
closeBtn.addEventListener("click", function() {
    content.style.filter = "blur(0)";
    popup.style.visibility = "hidden";
    content.style.visibility = "visible";
})

function openPopUp() {
    let h2Text = h2input.value || "Default Title";
    let pText = pinput.value || "This is the default content of the pop-up.";
    let buttonText = buttoninput.value || "Close";

    for (const input of [h2input, pinput, buttoninput]) {
        input.value = "";
    }
    content.style.filter = "blur(1.5rem)";

    popuph2.textContent = h2Text;
    closeBtn.textContent = buttonText;
    popupParagraph.textContent = pText;
    popup.style.visibility = "visible";
    content.style.visibility = "hidden";
}
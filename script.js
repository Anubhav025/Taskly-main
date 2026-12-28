const buttons = document.querySelectorAll('[data-bs-target="#exampleDialog"]');

buttons.forEach(function (button, key) {
    if(localStorage.getItem(key)){
        button.closest(".card").remove();
    }
  button.addEventListener("click", function (event) {
    event.stopPropagation();
       button.closest(".card").remove();
       localStorage.setItem(key , value,);
  });
});

const dialog = document.getElementById('exampleDialog1');

const template = document.querySelector(".card-translucent").cloneNode(true);

const save = dialog.querySelector(".dialog-footer .theme-primary");

save.onclick = function() {
    let title = document.getElementById('fieldText').value;
    let notes = document.getElementById('fieldTextarea').value;
    let lists = document.getElementById('exampleFormControlSelect2');
    let card = template.cloneNode(true);

    card.querySelector(".card-title").firstChild.textContent = title;
    card.querySelector(".card-text").textContent = notes;
    document.querySelectorAll(".grid-col-1")[lists.selectedIndex].appendChild(card);

    dialog.close();

}









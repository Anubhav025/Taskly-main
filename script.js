const buttons = document.querySelectorAll('[data-bs-target="#exampleDialog"]');

buttons.forEach(function (button,index) {
    if(localStorage.getItem("task" + index)){
        button.closest(".card").remove();
    }
  button.addEventListener("click", function (event) {
    event.stopPropagation();
       button.closest(".card").remove();
       localStorage.setItem("task" + index, "deleted");
  });
});

const dialog = document.getElementById('exampleDialog1');

const template = document.querySelector(".card-translucent").cloneNode(true);

const save = document.getElementById('save-btn')

save.onclick = function() {
    let title = document.getElementById('taskTitleInput').value;
    let notes = document.getElementById('taskNotesInput').value;
    let lists = document.getElementById('lists').value;
    let card = template.cloneNode(true);

    card.querySelector(".card-title").firstChild.textContent = title;
    card.querySelector(".card-text").textContent = notes;
    document.querySelectorAll(".grid-col-1")[lists.selectedIndex].appendChild(card);

    dialog.closest();

}









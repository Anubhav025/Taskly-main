// const buttons = document.querySelectorAll('[data-bs-target="#exampleDialog"]');

// buttons.forEach(function (button, key) {
//     if(localStorage.getItem(key)){
//         button.closest(".card").remove();
//     }
//   button.addEventListener("click", function (event) {
//     event.stopPropagation();
//        button.closest(".card").remove();
//        localStorage.setItem(key , value,);
//   });
// });

const buttons = document.querySelectorAll('[data-bs-target="#exampleDialog"]');

buttons.forEach(function (button) {
  const card = button.closest(".card");
  const uniqueKey = `dismissed_${card.dataset.id}`;

  if (localStorage.getItem(uniqueKey)) {
    card.remove();
  }

  button.addEventListener("click", function (event) {
    event.stopPropagation();
    card.remove();
    localStorage.setItem(uniqueKey, "true");
  });
});


const dialog = document.getElementById('exampleDialog1');
const template = document.querySelector(".card-translucent").cloneNode(true);
const save = dialog.querySelector(".dialog-footer .theme-primary");


save.onclick = function() {
    let title = document.getElementById('fieldText').value;
    let notes = document.getElementById('fieldTextarea').value;
    let badge = document.querySelector('#btn-grp input:checked')?.value || '';
    let lists = document.getElementById('exampleFormControlSelect2');
    let date = document.getElementById('datepicker2').value;
    let card = template.cloneNode(true);


    card.querySelector(".card-title").firstChild.textContent = title;
    card.querySelector(".card-text").textContent = notes;
    card.querySelector(".badge").textContent = badge; 
    card.querySelector(".card-footer").textContent = "Due " + date;
    document.querySelectorAll(".grid-col-1")[lists.selectedIndex].appendChild(card);

    dialog.close();

}



const key = "asdfgh";
const list = [
    
        
	{
		id:1,
        title: "Frontend",
        Description: "My name is Anubhav Raj",
        Dates: "24 DEC 2026",
        priority: "high"
	},
	{
		id:2,
        title: "Backend",
        Description: "My name is Anubhav Raj",
        Dates: "24 DEC 2026",
        priority: "high"
	},
	{
		id:3,
        title: "Python",
        Description: "My name is Anubhav Raj",
        Dates: "24 DEC 2026",
        priority: "high"
	},
	{
		id:4,
        title: "HTML",
        Description: "My name is Anubhav Raj",
        Dates: "24 DEC 2026",
        priority: "high"
	},
	{
		id:5,
        title: "JavaScript",
        Description: "My name is Anubhav Raj",
        Dates: "24 DEC 2026",
        priority: "high"
	}

    
]

let lists = JSON.parse(localStorage.getItem(key)) || list

function same(){
    localStorage.setItem(key,JSON.stringify(lists));
}
same();

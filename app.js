const currencyHolder = document.getElementById("currency")

const balanceHolder = document.getElementById("balance")
const tnxNameHolder = document.getElementById("name")
const tnxAmountHolder = document.getElementById("amount")



const income  = document.getElementById("income")
const expense  = document.getElementById("expense")


const saveButton = document.getElementById("save");

const displayList = document.getElementById("list_of_transactions");

let symbol = "$";
let listOfTransactions =[]
let currentBalance = 0;



function loadData() {
    const data = localStorage.getItem("list");
    if (data) {
        listOfTransactions = JSON.parse(data);
    }
}


const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");


    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        toggleBtn.innerText = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        toggleBtn.innerText = "🌙";
 
    }
});


function edit(i){

}

function del(i){
 listOfTransactions = listOfTransactions.filter((e,index) => i !== index)
 render();
}

function saveData() {
    localStorage.setItem(symbol , symbol);
    localStorage.setItem("balance" , currentBalance);
   localStorage.setItem("list", JSON.stringify(listOfTransactions));
}
    



function render() {
    let currentBalance = listOfTransactions.reduce((total, value) => {return value.type === "income" ? total + value.amount : total - value.amount} ,0);



displayList.innerHTML = "";

if(listOfTransactions.length === 0){
    displayList.innerHTML += "No Transaction Found!"
}

else{
    listOfTransactions.forEach((e, i) => {
        displayList.innerHTML += `
         <li class="transaction ${e.type}">
                    <p>${e.name}</p>
                    <div class="right_side">
                        <p>${e.amount}</p>
                        <button onclick="edit(${i})"><i class="fa-solid fa-pen-to-square"></i></button>
                        <button onclick="del(${i})"><i class="fa-solid fa-trash"></i></i></button>
                    </div>
                </li>
        `;
    })
}
currencyHolder.innerHTML = symbol;

balanceHolder.innerHTML = currentBalance;



}

saveButton.addEventListener("click", () => {
    const val = Number(tnxAmountHolder.value);
   if(tnxNameHolder.value === "" ||  Number(tnxAmountHolder.value) <= 0) {
    alert("Can't Do That!!");
    return;
   }
   
    let transaction = {
        name: tnxNameHolder.value,
        amount: val,
        type: income.checked? "income" : "expense"
    };

    tnxNameHolder.value = ""; 
    tnxAmountHolder.value = "";

    saveData();
    render();
    console.log(transaction);
    listOfTransactions.push(transaction);
    saveData();
    render();
})


loadData();
 render();




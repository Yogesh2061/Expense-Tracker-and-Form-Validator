const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");

let transactions= JSON.parse(localStorage.getItem("transactions")) || []; //local storage ma save xa vaney vaney dekhauna pryo and taking transaction as array

transactionFormEl.addEventListener("submit",addTransaction);


function addTransaction(e){
    e.preventDefault();

    //get form Values

    const description = descriptionEl.value.trim();
    const amount = parseFloat(amountEl.value.trim());//changing the string to number using parseFloat

    transactions.push({
      id:Date.now(),  //unique id
        description:description,
        amount:amount
    })   //array.push property
    localStorage.setItem("transactions",JSON.stringify(transactions)); //local storage ma save garna ko lagi
    
    updateTranscationList();
    updateSumary()

    transactionFormEl.reset(); //value push vaisakesi reset

}

function updateTranscationList(){
     transactionListEl.innerHTML=""; //clear the list(i.e tyo cell ma pahila ko values aayera baseko huncha) before updating 
    const sortedTransactions =[...transactions].reverse(); //spread operator le array ko copy banauxa
    
    sortedTransactions.forEach((transaction)=>{
     const transactionElement = createTransactionElement(transaction); //function
     transactionListEl.appendChild(transactionElement);
    })

}
function createTransactionElement(transaction){
    //creating list items for newly added transcations
    const li = document.createElement("li");//list item created which contains the following
    li.classList.add("transaction")
    li.classList.add(transaction.amount >0 ? "income":"expense"); //conditional class addition
    li.innerHTML=`
       <span>${transaction.description}</span>
       <span>${transaction.amount}
       <button class="delete-btn" onclick="removeTransaction(${transaction.id})">X</button>

       </span>
 `;
 return li;
}

function updateSumary(){
    const balance =  transactions.reduce((acc,transcation) =>acc + transcation.amount ,
    0); //initial value 0 ,newer values gets added to it (acc=0) then acc+transcation will be new acc value
   
    const income = transactions.filter((transcation) => transcation.amount >0) //filter garera, get greater than 0 vako values 
    .reduce((acc,transcation) => acc + transcation.amount ,0); //then use the reduce method to total them up

    const expenses =transactions
    .filter((transcation) => transcation.amount <0)     //simillar logic for expenses
    .reduce((acc,transcation) => acc + transcation.amount ,0);

   //update ui
   balanceEl.textContent=balance;
    incomeAmountEl.textContent=income;   
    expenseAmountEl.textContent=expenses;
}

//initial Render
updateSumary()
updateTranscationList();

function removeTransaction (id){
    transactions=transactions.filter(transaction=> transaction.id !== id)
    localStorage.setItem("transactions",JSON.stringify(transactions))
    updateSumary();
    updateTranscationList()


}

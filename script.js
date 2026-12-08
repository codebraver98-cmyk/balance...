const balance = document.getElementById('balance')
const inflow= document.getElementById('income')
const outflow = document.getElementById('expense')
const form = document.getElementById('form')
const text= document.getElementById('text')
const amount=document.getElementById('amount')
const list=document.getElementById('list')
let transactions=JSON.parse(localStorage.getItem('transactions')) ||[]
function addtransactions(e){
    e.preventDefault();
    if (text.value.trim() === "" || amount.value.trim() === ""){
        document.getElementById("error_msg").innerHTML="<span>Error:Please enter description and amount!</span>"
    
    setTimeout(() => { 
        document.getElementById('error_msg').innerHTML=""
    }, 5000);
    }
    else{
        const transaction={
            id:generateId(),
            text:text.value,
            amount:+amount.value
        }
        transactions.push(transaction);
        addtransactionDOM(transaction){
            const sign= transaction.amount<0? "-":"+";
            const item=document.createElement('li');
            item.classList.addtransactions.amount<0? "minus":"plus";
            item.innerHTML=`$(transaction.text) $(sign) $(Math.abs(transaction.amount))
            <button class="delete-btn"></button>`
        }
        updatestorage()
        text.value="";
        amount.value="";
    }

}


function generateId(){
    return Math.floor(Math.random*1000)
}
function updatestorage(){
    localStorage.setItem('transactions',JSON.stringify('transactions'))
}
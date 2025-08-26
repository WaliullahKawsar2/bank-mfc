
//Universal Constants
const amountToshow = idToElement("balance");
var balance = Number(document.getElementById("balance").innerText);
const userPinNumber = 1;
const logOut = idToElement("log-out");
const transactionData = [];


function idToInnerText(id){
    return document.getElementById(id).innerText
}

function idToElement(id){
    return document.getElementById(id);
}


document.getElementById("log-out").addEventListener("click",function(){
    window.location.href="./index.html"
})
// select a feature
function disableAllOptions(){
    const forms = document.querySelectorAll(".form");
    for(const form of forms){
        if(!form.classList.contains("hidden")){
            form.classList.add("hidden")
        }
    }
}

disableAllOptions()

function enableOption(id){
    disableAllOptions()
    id.classList.remove("hidden");
}

// features const
const addMoneyForm = idToElement("add-money-section");
const cashOutForm = idToElement("cashout-section");
const transferForm = idToElement("transfer-section")
const couponForm =idToElement("get-bonus-section");
const payBillForm =idToElement("pay-bill-section");
const transactionForm =idToElement("transaction-section");

function removeClasslist(){
    for(const every of features){
        every.classList.remove("bg-[#c4862a2a]","border-[#634922]","text-[#5c431d80]");
    }
}


const features = document.querySelectorAll(".features");
for(const feature of features){
    feature.addEventListener("click",function(){
        removeClasslist();
        if(!(feature.classList.contains("bg-[#c4862a2a]","border-[#634922]","text-[#5c431d80]"))){
         feature.classList.add("bg-[#c4862a2a]","border-[#634922]","text-[#5c431d80]")
        }
        const idChecker = feature.id;

        switch (idChecker) {
            case "add-money":
                enableOption(addMoneyForm);
                break;
            case "cashout":
                enableOption(cashOutForm);
                break;
            case "transfer":
                enableOption(transferForm);
                break;
            case "get-bonus":
                enableOption(couponForm);
                break;
            case "pay-bill":
                enableOption(payBillForm);
                break;
            case "transaction":
                enableOption(transactionForm);
                displayTransiction()
                break;
            
            default:
                break;
        }

    })
}

// Add Money

document.getElementById("money-added-btn").addEventListener("click", function(){
    const bankAcountNumberField = idToElement("bank-acount-number")
    const addedMoneyField = idToElement("added-money")
    const pinNumberField = idToElement("pin-number")
    const addMoneyresultField = idToElement("add-money-result");
    const addedMoney = Number(addedMoneyField.value)
    const pinNumber = Number(pinNumberField.value)


    if(pinNumber === userPinNumber && addedMoney > 0){
        balance+=addedMoney;
        amountToshow.innerText = balance;
        const data = {
            name: "Add Money",
            change: addedMoney,
            time : new Date().toLocaleTimeString()
        }
        transactionData.push(data)
        addMoneyresultField.innerText = "transaction Succesful";
    }
    else 
        addMoneyresultField.innerText = "Invalid Credantials"

    addedMoneyField.value = ' ';
    pinNumberField.value = ' ';
    bankAcountNumberField.value = ' ';
})

// Withdraw

document.getElementById("withdraw-btn").addEventListener("click",function(){
    const agentNumberField = idToElement("agent-number")
    const withdrawAmountField = idToElement("withdraw-money")
    const pinNumberField = idToElement("pin-number-wd")
    const cashOutresultField = idToElement("cashout-result")
    const pinNumber = Number(pinNumberField.value)
    const withdrawAmount = Number(withdrawAmountField.value)

    if(pinNumber === userPinNumber && balance - withdrawAmount >= 0){
        balance-=withdrawAmount;
        amountToshow.innerText = balance;
        const data = {
            name: "Withdraw",
            change : - withdrawAmount,
            time : new Date().toLocaleTimeString()
        }
        transactionData.push(data)
        cashOutresultField.innerText = "Transaction Succesful"; 
    }
    else 
        cashOutresultField.innerText = "Invalid Credantials";
    agentNumberField.value = ' ';
    withdrawAmountField.value = ' ';
    pinNumberField.value = ' ';
})

// Transfer

document.getElementById("transfer-btn").addEventListener("click",function(){
    const UserAccountNumberField = idToElement("user-account-number")
    const TransferAmountField = idToElement("transfer-money")
    const pinNumberField = idToElement("pin-number-tf")
    const TransferresultField = idToElement("transfer-result")
    const pinNumber = Number(pinNumberField.value)
    const TransferAmount = Number(TransferAmountField.value)

    if(pinNumber === userPinNumber && balance - TransferAmount >= 0){
        balance-=TransferAmount;
        amountToshow.innerText = balance;
        const data = {
            name: "Money Transfar",
            change: - TransferAmount,
            time : new Date().toLocaleTimeString()
        }
        transactionData.push(data)
        TransferresultField.innerText = "Transaction Succesful"; 
    }
    else 
        TransferresultField.innerText = "Invalid Credantials";
    UserAccountNumberField.value = ' ';
    TransferAmountField.value = ' ';
    pinNumberField.value = ' ';
})


// Pay bill

document.getElementById("pay-bill-btn").addEventListener("click", function(){
    const billerAcountNumberField = idToElement("biller-acount-number")
    const payMoneyField = idToElement("pay-money")
    const pinNumberField = idToElement("pin-number-pay")
    const payBillresultField = idToElement("pay-bill-result");
    const payBill = Number(payMoneyField.value)
    const pinNumber = Number(pinNumberField.value)

    if(pinNumber === userPinNumber && balance - payBill > 0){
        balance-=payBill;
        amountToshow.innerText = balance;
        const data = {
            name: "Pay Bill",
            change : - payBill,
            time : new Date().toLocaleTimeString()
        }
        transactionData.push(data)
        payBillresultField.innerText = "transaction Succesful";
    }
    else 
        payBillresultField.innerText = "Invalid Credantials"

    billerAcountNumberField.value = ' ';
    pinNumberField.value = ' ';
    payMoneyField.value = ' ';
})


//Coupon

document.getElementById("coupon-btn").addEventListener("click",function(){
    const couponResultField = idToElement("coupon-result");
    const couponNumberField = idToElement("coupon-number");
    const couponValue = couponNumberField.value;
    if(couponValue == "kawsar"){
        couponResultField.innerText = "Your are Goat!"

    }
    else
        couponResultField.innerText = "Coupon is invalid"
    couponNumberField.value = ' ';
})



function displayTransiction(){
    const htmlContent = document.getElementById("history")
    const div =  document.createElement("div");
    for(data of transactionData){
        div.innerHTML = `<div class="flex justify-between bg-white p-3 items-center rounded-2xl">
                        <div class="flex justify-center items-center">
                            <div class="bg-[#F4F5F7] p-3 rounded-full mr-2">
                                <img src="assets/wallet1.png" alt="wallet" class="h-6">
                            </div>
                            <div>
                                <h3 class="font-bold">${data.name}</h3>
                                <p class="text-xs">Today ${data.time}</p>
                            </div>
                        </div>
                        <span class="mr-2">৳ ${data.change}</span>
                       
                    </div>`
        htmlContent.appendChild(div)
    }
}

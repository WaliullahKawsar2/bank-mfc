


document.getElementById("log-in-btn").addEventListener("click",function(){
    const userMobileNumber = "1";
    const userPinNumber = "1";

    const mobileNumber = document.getElementById("mobile-number").value;
    const pinNumber = document.getElementById("pin-number").value;
    const invalid = document.getElementById("invalid");

    if(mobileNumber === userMobileNumber && pinNumber === userPinNumber){
        window.location.href="./home.html"
    }
    else{
        invalid.innerText = "Invalid credantials."
    }
})

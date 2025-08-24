document.getElementById("loginButton").addEventListener('click',function(event){
    const phoneNumber = 01609767487;
    const pinNumber = 1234;

    const phoneNumberValue = document.getElementById('phone_number').value;
    const pinNumberValue = document.getElementById('pin_number').value;
    const phoneNumberConverted = parseInt(phoneNumberValue);
    const pinNumberConverted = parseInt(pinNumberValue);
    
    if(phoneNumberConverted === phoneNumber && pinNumberConverted === pinNumber){
         window.location.href = "./home.html"
    }else{
       alert("invalid");
    }
})
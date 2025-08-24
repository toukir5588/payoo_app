document.getElementById("add_money_btn").addEventListener("click", function () {
  const bank = document.getElementById("bank").value;

  const accountNumber = document.getElementById("add_account_number").value;
  const amount = parseInt(document.getElementById("add_amount").value);

  const yourPin = 12345;

  const pinNumber = parseInt(document.getElementById("add_pin").value);

  const availableBalance = parseInt(
    document.getElementById("available_balance").innerText
  );

  if (accountNumber.length < 11) {
    alert("please provide valid account number");
    return;
  }

  if (pinNumber !== yourPin) {
    alert("please provide valid pin number ");
    return;
  }
  const newAvailable_balance = amount + availableBalance;

  document.getElementById("available_balance").innerText = newAvailable_balance;
});



document.getElementById("add_money_card").addEventListener("click", function(){

    document.getElementById("cash_out").style.display = "none"
    document.getElementById("transfer_money").style.display = "none"
    document.getElementById("get_bonus_money").style.display = "none"
    document.getElementById("pay_bill_money").style.display = "none"

    document.getElementById("add_money").style.display = "block"
})


document.getElementById("cash_out_card").addEventListener("click", function(){

    document.getElementById("add_money").style.display = "none"
    document.getElementById("transfer_money").style.display = "none"
    document.getElementById("get_bonus_money").style.display = "none"
    document.getElementById("pay_bill_money").style.display = "none"

    document.getElementById("cash_out").style.display = "block"
})

document.getElementById("transfer_money_card").addEventListener("click", function(){

    document.getElementById("add_money").style.display = "none"
    document.getElementById("cash_out").style.display = "none"
    document.getElementById("get_bonus_money").style.display = "none"
    document.getElementById("pay_bill_money").style.display = "none"

    document.getElementById("transfer_money").style.display = "block"
})

document.getElementById("get_bonus_card").addEventListener("click", function(){

    document.getElementById("add_money").style.display = "none"
    document.getElementById("cash_out").style.display = "none"
    document.getElementById("transfer_money").style.display = "none"
    document.getElementById("pay_bill_money").style.display = "none"

    document.getElementById("get_bonus_money").style.display = "block"
})

document.getElementById("pay_bill_card").addEventListener("click", function(){

    document.getElementById("add_money").style.display = "none"
    document.getElementById("cash_out").style.display = "none"
    document.getElementById("transfer_money").style.display = "none"
    document.getElementById("get_bonus_money").style.display = "none"

    document.getElementById("pay_bill_money").style.display = "block"
})


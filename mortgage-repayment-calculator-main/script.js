const amountInput = document.getElementById("amount");
const rateInput = document.getElementById("rate");
const termInput = document.getElementById("term");
const form = document.querySelector("form");
const monthlyPaymentH1 = document.getElementById("monthly-repayment-h1");
const termRepayment = document.getElementById("term-payment");
const resultContainer = document.querySelector(".baba");
const resultDisplay = document.querySelector(".result-shown");
let mortgageType = "";
const numberInputs = document.querySelectorAll("input[type=number]");

for (let i = 0; i < numberInputs.length; i++) {
	const input = numberInputs[i];
	const signSpan = input.parentElement.querySelector("span");
	input.oninput = function() {
	if(input.value !== ""){
		input.parentElement.style.border = "1px solid hsl(61, 70%, 52%)";
		signSpan.style.backgroundColor = "hsl(61, 70%, 52%)";
		signSpan.style.color = "#000";
		
		input.parentElement.nextElementSibling.style.display = "none";
	}
}
	input.onblur = function(){
		input.parentElement.style.border = "1px solid hsl(200, 26%, 54%)";
		signSpan.style.backgroundColor = "hsl(202, 86%, 94%)"
	}
}
form.onsubmit = function(e) {
        e.preventDefault();
		const amount = amountInput.value;
		const rate = rateInput.value;
		const term = termInput.value;

		for (let i = 0; i < numberInputs.length; i++){
			const input = numberInputs[i];
			if(!input.value || parseInt(input.value)===0){
				input.parentElement.style.border = "1px solid red";
				const signSpan = input.parentElement.querySelector("span");
				signSpan.style.backgroundColor = "red";
				signSpan.style.color = "white";
				
				input.parentElement.nextElementSibling.style.display = "block";
			}
			
		}
		const numerator = (rate / 1200) * Math.pow((1 + (rate/1200)),(12 * term));
		const denominator = Math.pow((1 + (rate / 1200)), (12 * term)) - 1;
		const monthlyPayment = amount * (numerator / denominator);

		resultContainer.style.display = "none";
		resultDisplay.style.display = "block";

		if (mortgageType === "interest") {
			const actualRepayment = amount/term/12;
			monthlyPaymentH1.innerHTML = "£" + (monthlyPayment - actualRepayment).toLocaleString();
			termRepayment.innerHTML = "£" + ((monthlyPayment *12*term)- amount).toLocaleString();
		} else {
			monthlyPaymentH1.innerHTML = "£" + monthlyPayment.toLocaleString();
			termRepayment.innerHTML = "£" + (monthlyPayment *12*term).toLocaleString();
		}
	}

		const radioInputs = document.querySelectorAll("input[type=radio]");
		for (let i=0; i < radioInputs.length; i++){
			const radio = radioInputs[i];
			radio.onchange = function() {
				mortgageType = radio.value;
			}
		}
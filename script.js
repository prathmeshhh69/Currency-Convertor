const BASE_URL = "https://api.frankfurter.app/latest";


const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select")
const toCurr=document.querySelector(".to select")
const msg=document.querySelector(".msg");

/*for (code in countryList)  {
    console.log(code, countryList[code]);
}
/*/

for (let select of dropdowns){
    for(currCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if(select.name==="from" && currCode==="USD"){
            newOption.selected="selected";
        }
        else if(select.name==="to" && currCode==="INR"){
            newOption.selected="selected";
        

        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt)=>{
        updateflag(evt.target);
    })
}


const updateflag=(element)=>{
    let currCode=element.value;
    let countrycode=countryList[currCode];
    let newSrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
}

btn.addEventListener("click", async(evt)=>{
    evt.preventDefault();
    let amount= document.querySelector(".amount input");
    let amtval=amount.value;
    if(amtval==="" || amtval<1){
        alert("Please input valid values")
        amtval=100;
        amount.value="100"
    }
    //console.log(fromCurr.value, toCurr.value)
    const URL = `https://api.frankfurter.app/latest?amount=${amtval}&from=${fromCurr.value}&to=${toCurr.value}`;



    let response=await fetch(URL);
    let data=await response.json();
    let rate = data.rates[toCurr.value];
    let finalAmount = rate.toFixed(2);

msg.innerText = `${amtval} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

    
    console.log("==== DEBUG ====");
console.log("From =", fromCurr.value);
console.log("To   =", toCurr.value);
console.log("URL =", URL);
console.log("API =", data);
console.log("================");


})


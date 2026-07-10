const submit = document.getElementById("submit"); 

let userFirstName = document.getElementById("first-name");
let userLastName = document.getElementById("last-name");
let userMessage = document.getElementById("message");
let form = document.getElementById("form-validation");
// console.log("userFirstName",userFirstName);

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const userfirstname = userFirstName.value;
    if(userfirstname.length < 3){
        alert("User first name should be more than or equal to 3 characters");
    }
    const userlastname = userLastName.value;
    if(userlastname.length < 3){
        alert("User last name should be more than or equal to 3 characters");
    }
    const message = userMessage.value;
    if(message.length < 10){
        alert("please enter at least 10 letters");
    }
})

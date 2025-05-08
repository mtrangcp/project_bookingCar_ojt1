const username = document.querySelector("");
const password = document.querySelector("");
const usernameError = document.querySelector("");
const passwordError = document.querySelector("");
const accountLocals = JSON.parse(localStorage.getItem(account)) || [];
function check(){
    if(accountLocals.length != 0){
        if(accountLocals.some(account => account.username == username)){
            
        }
        if(accountLocals.some(account => account.password == password)){

        }
    }
}
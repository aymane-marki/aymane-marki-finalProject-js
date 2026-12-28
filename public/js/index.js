
// ## 3 - Instructions:
// - Account Creation and Management:
//     + Allow the user, via prompts, to choose between signing up, logging in, or changing the password.
//     + If the user only writes "exit," they exit the current process, and the choice question is asked again.

class BankUsers {
    static Users = []
    constructor(){
        BankUsers.Users.push(this)
    }
}
// let user1 = new BankUsers()
class SingUp {
    constructor(name,email,pass){
        this.name = name
        this.email = email
        this.pass = pass
         BankUsers.Users.push(this)
    }
}
class LogIn {
    constructor(email,password){
        this.email = email
        this.password = password
       
    }
}
class ChangePassword {

}
class AskedAgain {

}
const  checkName = (fullName) =>  {
    let space = fullName.split(` `)
    // console.log(`t7ydat space flwl wlkhr ila kant`);
    if(fullName != fullName.trim()){
        console.log(`ma dkhl walo fl input wla dar space fjnab`);
        return false
    }else if(fullName.charAt(0).toUpperCase() != fullName.charAt(0) && fullName.slice(1).toLowerCase() != fullName.slice(1) ){
        console.log(`dkhl l7ar lwl sghir`);
        return false
    }else if(space.length > 0)
        for (let i = 0; i < space.length; i++) {
            if(space[i].charAt(0).toUpperCase() != space[i].charAt(0) && space[i].slice(1).toLowerCase() != space[i].slice(1)){
                console.log(`dar space w ma bdach b 7arf kbir`);
           return false
       }
    }else if(fullName.replace(` `,``).length < 5 ){
        console.log(`dar smiya 9al mn 5`);
        return false
    
    }else if(/[a-zA-Z]/.test(fullName)){
        console.log(`kolchi howa hadak`);
        return true
    }
}
const  checkEmail = (email) =>  {
    email = email.toLowerCase()
    console.log(`rj3 kolchi ila lower case`);
    if(email != email.trim()){
        console.log(`ma dkhl walo fl input`);
        return false
    }else if(email.includes(` `) ){
        console.log(`dayr space fl input`);
        return false
    }else if(email.replace(` `,``).length < 10 ){
        console.log(`lmail fih 9al mn 10 charachters`);
        return false
    }else if(!(email.includes(`@`))){
        console.log(`makinach @`);
        return false
    }else if(BankUsers.Users.some(e => e.email == email)){
        console.log(`dar email mst3ml`);
        alert(`had l email kayn 3dna`)
        return false
    }
    else{
        console.log(`kolchi howa hadak`);
        return true
    }
}

const checkAge = (age) => {
    if(age != age.trim()){
        console.log(`ma dkhl walo fl input wla dar space fjnab`);
        return false
    }else if(age.includes(` `) ){
        console.log(`dayr space fl input`);
        return false
    }else if(/^[0-9]+$/.test(age)){
        console.log(`dkhl chi haja mn ghir numbers fl input`);
    }else if(age.length < 2 || age <= 0){
        console.log(`dar zero wla fat 2 numbers`);
    }
}
const checkPassword = (password) => {
    if(password != password.trim()){
        console.log(`ma dkhl walo fl input`);
        return false
    }else if(password.includes(` `) ){
        console.log(`dayr space fl input`);
        return false
    }else if(password.replace(` `,``).length < 10 ){
        console.log(`lmail fih 9al mn 10 charachters`);
        return false
    }else if(!(password.includes(`@`) || password.includes(`#`) || password.includes(`-`) || password.includes(`+`) || password.includes(`*`) || password.includes(`/`))){
        console.log(`makin hta symbol fl password`);
        return false
    }else if(password.length < 8){
        console.log(`dar 9al mn 8 fl password`);
        return false
    }
    else{
        console.log(`kolchi howa hadak`);
        return true
    }
}
//             # Password_confirmed:
//             - The user must re-enter their exact password; otherwise, they are blocked.

//         * If the user chooses to log in, here are the details they must enter:
//             # Email:
//             - Check if the email exists in our Database.
const checkLoginEmail = (loginEmail) => {
    if(BankUsers.Users.some(e => e.email !== loginEmail)){
        console.log(`dkhl email makinch f database`);
        return false
    }else{
        console.log(`dkhl email kayn f database`);
        return true
    }
}

//             # Password:
//             - Check if the entered password is associated with the previously entered email.

const checkLoginPassword = (loginPassword) => {
    if(BankUsers.Users.some(e => e.password !== loginPassword)){
        console.log(`dkhl password makinch f database`);
        return false
    }else{
        console.log(`dkhl password kayn f database`);
        return true
    }
}

//         * If the user chooses to change the password:
//             - They must enter their existing Email in the Database.

//         * After the user logs in, display the amount they have in their bank (user's choice) and offer them services:
//             # Logout:
//             - If the user chooses this option, they are logged out and offered the option, as at the beginning, to sign up, log in, or change the password.
let userName 
let age
let emailSingUp 
let passwordSingUp 
let user
let choose
while(true){

    choose = prompt(`khtar ach bghiti dir`)

    if(choose == `exit`){
        alert(`ok`)
        break
    }
    else if(choose == `signup`){
    userName = prompt(`dkhl smitk`)
    if(checkName(userName)){
        age = prompt(`chhal endk mn 3am`)
        if(checkAge(age)){
            emailSingUp = prompt(`dkhl email`)
            if(checkEmail(emailSingUp)){
                passwordSingUp = prompt(`dkhl password`)
                if(checkPassword(passwordSingUp)){
                    alert(`mrhba a ${userName}`)
                     user = new SingUp(userName,emailSingUp,passwordSingUp)
                    console.log(BankUsers.Users);
                }else{
                    alert(`chi haja mahiyach fl password`)
                }
            }else{
                alert(`chi haja mahiyach fl email`)
            }
        }else{
            alert(`chi haja mahiyach fl age`)
        }
    }else{
        alert(`smiya mahiyach`)
    }
}else if(choose == `login`){

}
}
            
//             # Withdraw Money:
//             - If the user chooses this option, they can withdraw an amount from their bank (not exceeding the available amount).
            
//             # Deposit Money:
//             - If the user chooses this option, they can deposit the desired amount (not exceeding 1000 dirhams).
            
//             # Take a Loan:
//             - If the user chooses this option, they can take a loan up to 20% of what they already have.
//             - They receive an additional 20%, but lose 10% with each login until reaching the amount of their loan.
            
//             # Invest:
//             - If the user chooses this option, they can invest any amount in the bank.
//             - Upon the next login, they will receive 20% of their investment each time until reaching 120% (earning 20% on each investment).
            
//             # History:
//             - Ability to view the entire transaction history.
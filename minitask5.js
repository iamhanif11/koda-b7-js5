let account = {
    keyId : 123,
    userName :"hanif",
    password :"123456789",
}

let password = "ubah123456789";
if (password.length >= 5){
    let changePassword = {...account,password};
    console.log("Your Account: ", changePassword)
}else {
    console.log("Password minimal 5 karakter")
}
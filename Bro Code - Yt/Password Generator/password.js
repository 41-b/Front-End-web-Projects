function generatePassword(length, lowerCase, upperCase, numbers, symbols){
    const lowerCaseChars = "abcdefghijklmnopqrstuvwxyz";
    const upperCaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolchars= "!@#$%^&*()_+-=";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowerCase? lowerCaseChars : "";
    allowedChars += includeUpperrCase? upperCaseChars : "";
    allowedChars += includeNumbers? numberChars : "";
    allowedChars += includesymbols? symbolchars : "";

    if(length<=0 ){
        return `password length must be at least 1`;
    }
    if(allowedChars.length === 0){
        return `At least 1 set of character needs to be selected`;  
    }
    for(let i = 0; i< length; i++){
        const randIndex = Math.floor(Math.random()*allowedChars.length);
        password += allowedChars[randIndex];
    }
    

    return password;
}

const passwordLength = 12;
const includeLowerCase = true;
const includeUpperrCase = true;
const includeNumbers = true;
const includesymbols = true;

const password = generatePassword(passwordLength,
                                 includeLowerCase, includeUpperrCase, includeNumbers, includesymbols);
console.log(`Generated password: ${password}`);
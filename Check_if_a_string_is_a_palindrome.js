// Check if a string is a palindrome
function palindrome(str) {
    let i=str.length-1;
    let newstr=""
    while(i>=0){
        newstr+=str[i];
        i--
    }
    if(newstr===str){
        return true
    }


    return false    
}
console.log(palindrome("madami"));

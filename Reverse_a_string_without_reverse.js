// Reverse a string without reverse().
// function reverseString(str) {
//   str = str.split("");
//   let i = 0;
//   let j = str.length - 1;
//   while (i < j) {
//     let temp = str[i];
//     str[i] = str[j];
//     str[j] = temp;
//     i++;
//     j--;
//   }
//   return str.join("");
// }
function reverseString(str) {
    let newstr=""
    for(let i=str.length-1;i>=0;i--){
        newstr+=str[i]
    }

  return newstr;
}
console.log(reverseString("sumitrawat"));

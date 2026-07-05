// Find duplicate elements.
// function deublicateElement(arr){
//     let newArr=[]
//     for(let i=0;i<arr.length;i++){
//         for(let j=i+1;j<arr.length;j++){
//             if(arr[i]==arr[j]){
//                 newArr.push(arr[i])
//             }
//         }
//     }
//     return newArr

// }
// console.log(deublicateElement([34,56,56,7,8,9,9,8,7,0]))
function deublicateElement(arr){
    let index=0;
    for(let i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]==arr[j]){
                arr[index]=arr[i];
                index++
            }
        }
    }
    arr.length=index
    return arr

}
console.log(deublicateElement([34,56,56,7,8,9,9,8,7,0]))
// Remove duplicate elements
function removeDublicate(arr){
    let newArr=[]
    for(let i=0;i<arr.length;i++){
    let bool=false
        for(let j=0;j<newArr.length;j++){
            if(arr[i]==newArr[j]){
               bool=true
            }
        }
        if(!bool){
            newArr[newArr.length]=arr[i]
        }
    }
    return newArr
}
console.log(removeDublicate([43,43,56,56,78,90,5,6,7,89]))

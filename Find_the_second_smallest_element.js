// Find the second smallest element
function secondMin(arr){
    let first=Infinity
    let second=Infinity
    for(let i=0;i<arr.length;i++){
        if(arr[i]<first){
            second=first;
            first=arr[i]
        }else if(arr[i]<second && first!==second){
            second=arr[i]

        }
    }
    return second
    
}
console.log(secondMin([34,35,354567578,,789,778,8,7,867,68,78,68]))
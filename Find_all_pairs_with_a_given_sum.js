// Find all pairs with a given sum
function givenSUm(arr,k){
    let newarr=[]
    for(let i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]+arr[j]==k){
                newarr.push({i:arr[i],j:arr[j]})
            }
        }
    }
    return newarr
}
console.log(givenSUm([1,2,3,4,5,6,7,8],9))
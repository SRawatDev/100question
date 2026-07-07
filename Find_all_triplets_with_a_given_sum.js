// Find all triplets with a given sum
function givenSUm(arr,d){
    let newarr=[]
    for(let i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
           for(let k=j+1;k<arr.length;k++){
            if(arr[i]+arr[j]+arr[k]==d){
                newarr.push({i:arr[i],j:arr[j],k:arr[k]})
            }
           }
        }
    }
    return newarr
}
console.log(givenSUm([1,4,4,4,5,6,7,8],9))
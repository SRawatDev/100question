// Find the third largest element.
function thirdLargestNumber(arr){

    let first=-Infinity;
    let second=-Infinity;
    let third=-Infinity;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>first){
            third=second;
            second=first;
            first=arr[i]
        }else if(arr[i]>second && first!==second){
            second=arr[i]
        }else if(arr[i]>third && first!==second && second!==third){
            
            third=arr[i]
        }
    }
    return {third:third,second:second,first:first}
}
console.log(thirdLargestNumber([67,878,45,678,3567,6843,35,454656,57,767]))
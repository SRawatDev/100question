// Move all negative numbers to the beginning
function moveNegatice(arr){
    let j=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]<0){
            let temp=arr[i];
            arr[i]=arr[j]
            arr[j]=temp;
            j++;
        }
    }
    return arr

}
console.log(moveNegatice([1,2,3,4,5,-9,-7,567,-7,-45,-67]))
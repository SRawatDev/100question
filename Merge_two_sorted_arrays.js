// Merge two sorted arrays.
function mergeSort(arr1,arr2){
    let i=0;
    let j=0;
    let newArr=[]
    while(i<arr1.length && j<arr2.length){
        console.log("-------------",arr1[i],arr2[j])
        if(arr1[i]<=arr2[j]){
            newArr.push(arr1[i])
            i++;
        }else{
            newArr.push(arr2[j])
            j++;
        }
    }
    while(i<arr1.length){
        newArr.push(arr1[i])
        i++;
    }
    while(j<arr2.length){
        newArr.push(arr2[j])
        j++;
    }

    return newArr
}
console.log(mergeSort([1,2,3,4,9],[1,7,8,9,10]))
// Rotate an array right by K positions
function rotateArray(arr, k) {
  k = k % arr.length;
  console.log(k);
  let newArr = [];
  for (let i = arr.length - k; i < arr.length; i++) {
    newArr.push(arr[i]);
  }
    for (let i = 0 ; i <arr.length-k; i++) {
      newArr.push(arr[i]);
    }
  return newArr;
}
console.log(rotateArray([23, 45, 67, 89, 90, 78, 67], 7));
// 23,45,67,89,90,78,67
// 78,67,23,45,67,89,90

//67,

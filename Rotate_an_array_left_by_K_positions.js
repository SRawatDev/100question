function rotateArray(arr, k) {
  let newArr = [];
  k = k % arr.length;
  console.log("--------",k)
  for (let i = k; i < arr.length; i++) {
    newArr.push(arr[i]);
  }
  for (let i = 0; i <k; i++) {
    newArr.push(arr[i]);
  }
  return newArr
}
console.log(rotateArray([23, 45, 67, 89, 90, 78, 697], 4));
// 23,45,67,89,90,78,67
// 67,89,90,78,67,23,45


//67,
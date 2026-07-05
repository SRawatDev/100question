// Move all zeros to the end.
// function moveAllzeros(arr) {
//   let start = 0;
//   let end=arr.length-1
//   while (start < end) {
//     if (arr[start] == 0) {
//       let temp = arr[start];
//       arr[start] = arr[end];
//       arr[end] = temp;
//     }
//     start++;
//     end--;
//   }
//   start=0
//   while (start <=end) {
//       let temp = arr[start];
//       arr[start] = arr[end];
//       arr[end] = temp;
    
//     start++;
//     end--;
//   }
//   return arr
// }

function moveAllzeros(arr) {
  let j = 0;
  for(let i=0;i<arr.length;i++){
    if(arr[i])
  }
  return arr
}
console.log(moveAllzeros([0, 0, 0, 0, 0, 78, 90, 5, 6, 7, 89]));

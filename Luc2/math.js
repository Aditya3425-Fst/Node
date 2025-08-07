function sum (...nums){
  return nums.reduce((curr , acc) => (curr + acc))
}
function product (...nums){
  return nums.reduce((curr , acc) => (curr * acc))
}

// export default {
//   sum , product
// }
export default {
  sum,product
}
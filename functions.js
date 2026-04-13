function reverseString(str) {
  return str.split('').reverse().join('');  
}
function countcharacters(str) {
  return str.length; 
}
function capitalizewords(str) {
  let words=str.split('');
  for (let i=0; i<words.length; i++) {
    words[i]=words[i] [0].toUpperCase()+words[i].slice(1);
  }
  return words.join('');  
}
function findmax(arr) {
  return Math.max(...arr);  
}
function findMin(arr) {
  return Math.min(...arr);  
}
function sumArray(arr) {
  let sum=0;
  for (let i=0; i<arr.length; i++) {
    sum+=arr[i];
  }
  return sum;
}
function filterArray(arr) {
  return arr.filter(num=>num>5);  
}
function factorial(n) {
  let result=1;
  for (let i=1; i<=n; i++) {
    result*=i;
  }
  return result;  
}
function is prime(n) {
  if (n<=1) return false;
  for (LET I+2. i<n; i++) {
    if (n%i===0) return;
  }
  return true;
{
  function fibonacci(n) {
  let fib=[0,1];
  for (let i=2; i<n; i++) {
    fib[i]=fib[i-1]+fib[i-2];
  }
  return fib;
}   
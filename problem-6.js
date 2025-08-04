/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

firstYear = 1 ; 
while(firstYear<=experience){
    startingSalary+=startingSalary*5/100
    firstYear++;
}
console.log(startingSalary.toFixed(2))
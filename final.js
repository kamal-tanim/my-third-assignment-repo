/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var result = area / 2;
console.log(result)



/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if(money >= 25000){
    console.log('Laptop');
}
else if(money >= 10000){
    console.log('Cycle');
}
else if (money <= 9999){
    console.log('Chocolate')
}



/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
var firstDay= 1;
while(firstDay <= lastDay){
    if(firstDay %3 === 0){
        console.log(firstDay,'-medicine')
    }
    else{
        console.log(firstDay,'-rest')
    }
    firstDay++;
}



/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
if(fileName.includes("#") || fileName.includes(".pdf") || fileName.includes(".docx")){
    console.log("Store")
}
else{
    console.log("Delete")
}



/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var result = student.name + student.roll+ "." + student.department + "@ph" + "." + "ac" + "." + "bd";
console.log(result)



/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
firstYear = 1 ; 
while(firstYear <= experience){
    startingSalary += startingSalary * 5/100
    firstYear++;
}
console.log(startingSalary.toFixed(2))
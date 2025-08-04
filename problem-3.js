/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
var firstDay=1;
while(firstDay<lastDay){
    
    if(firstDay%3===0){
        console.log(firstDay,'-medicine')
    }
    else{
        console.log(firstDay,'-rest')
    }
    firstDay++;
}




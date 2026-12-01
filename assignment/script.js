
function monthgetter(){
var a=document.getElementById("mnum").value;
var b=document.getElementById("screen");
/* if (a==1){
alert("January");
} else if (a==2){
alert("February");
} 
this can also be used then set the function name to unchange*/
/*
if (a==1){
b.innerHTML="January";
} else if (a==2){
b.innerHTML="February";
} else if (a==3){
b.innerHTML="March";
} else if (a==4){
b.innerHTML="April";
} else if (a==5){
b.innerHTML="May";
} else if (a==6){
b.innerHTML="June";
} else if (a==7){
b.innerHTML="July";
} else if (a==8){
b.innerHTML="August";
} else if (a==9){
b.innerHTML="September";
} else if (a==10){
b.innerHTML="October";
} else if (a==11){
b.innerHTML="November";
} else if(a==12){
b.innerHTML="December";
}
}
*/


switch(a){
case "1":b.innerHTML="January";
break;
case "2":b.innerHTML="February";
break;
case "3":b.innerHTML="March";
break;
case "4":b.innerHTML="April";
break;
case "5":b.innerHTML="May";
break;
case "6":b.innerHTML="June";
break;
case "7":b.innerHTML="July";
break;
case "8":b.innerHTML="August";
break;
case "9":b.innerHTML="September";
break;
case "10":b.innerHTML="October";
break;
case "11":b.innerHTML="November";
break;
case "12":b.innerHTML="December";
}
}


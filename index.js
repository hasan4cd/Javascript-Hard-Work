// Chapter NO 1
// Question NO 1
alert("First Name = Hasan");
alert("Last Name = Raza");
alert("Email = hassanraza2ab@gmail.com");
alert("Phone Number = 03142971702");
alert("Password = tptp6");

// Question NO 2
alert("I'm Learning JavaScript!");

// Question NO 3
alert("I am working seriously in JavaScript.");

// Chapter NO 2
// Question NO 1
var magicBox = "one";

// Question NO 2
var fullName;
fullName = "Hasan Raza";

// Question NO 3
var teamName = "Pakistan";
alert(teamName);

// Question NO 4
var bestMan = "Faisal";

// Chapter NO 3
// Question NO 1
var caseQty;

// Question NO 2
caseQty = 144;

// Question NO 3
var num = "9";

// Question NO 4
var count;
count = 5 + 8;

// Question NO 5 Answer
var orderTotal = 110;

// Question NO 6
var number = 4;
number = 4 + 8;

// VARIABLE NAMES: LEGAL AND ILLEGAL
// Question NO 1
var favouriteColor = "Black", myCity = "Karachi", favouriteGame = "Carrom";

// Question NO 2
// 5 Legal Variable Names
var yourName = "Anus";
var price = 50;
var number76 = 15;
var _rating = 5;
var $answer = true;
// 5 Legal Variable Names
// var 1user = "ahsan";
// var first-color = "orange";
// var first games = "cricket";
// var my@age = 20;
// var quantity+ = 10;

// Question NO 3
document.writeln("<b>Rules for naming JS variables</b><br><br><br>");
document.writeln("Variable names can only contain, numbers, $ and underscore. For example $my_1stVariable<br>");
document.writeln("Variables must begin with a Letter, $ or underscore. For example $name, _name or name<br>");
document.writeln("Variable names are case sensitive<br>");
document.writeln("Variable names should not be JS keywords<br><br><br>");

// MATH EXPRESSIONS Assignment 5
// Question NO 1
var firstNum = 3;
var secondNum = 5;
var totalNum = firstNum + secondNum;
document.writeln("Result is " + totalNum + "<br>");

// Question NO 2
var subtractNum = secondNum - firstNum; 
document.writeln("Result is " + subtractNum + "<br>");
var multiplyNum = firstNum * secondNum; 
document.writeln("Result is " + multiplyNum + "<br>");
var divideNum = firstNum / secondNum; 
document.writeln("Result is " + divideNum + "<br>");
var modulusNum = secondNum % firstNum; 
document.writeln("Result is " + modulusNum + "<br><br>");

// Question NO 3
var thirdNum;
thirdNum = 9;
var fourthNum;
fourthNum = 5;
document.writeln("Initial Value: " + fourthNum + "<br>");
fourthNum += 1;
document.writeln("Value after increment is: " + fourthNum + "<br>");
fourthNum += 7;
document.writeln("Value after addition is: " + fourthNum + "<br>");
fourthNum -= 1;
document.writeln("Value after decrement is: " + fourthNum + "<br>");
fourthNum = 12 % 3;
document.writeln("The remainder is: " + fourthNum + "<br><br>");

// Question NO 4
var ticketPrice = 600;
var totalcost = ticketPrice * 5;
document.writeln("Total cost to buy 5 tickets to a movie is " + totalcost + "PKR<br><br>");

// Question NO 5
document.writeln("Table of 7<br>");
for (let t = 1; t <= 10; t++) {
    document.writeln("7x" + t + "=" + 7*t + "<br>");
}

// Question NO 6
var c = 25;
var f = (c*9/5)+32;
document.writeln("<br>"+ c + "<sup>o</sup>C is " + f + "<sup>o</sup>F<br>");
var fT = 70;
var cT = (fT-32)*5/9;
document.writeln(fT + "<sup>o</sup>F is " + cT + "<sup>o</sup>C<br><br>");

// Question NO 7
var priceOf1 = 650;
var priceOf2 = 100;
var quantityOf1 = 3;
var quantityOf2 = 7;
var shippingCharges = 100;
var totalOfAll = priceOf1 * quantityOf1 + priceOf2 * quantityOf2 + shippingCharges;
document.writeln("<h1>Shopping Cart</h1><br>");
document.writeln("Price of item 1 is " + priceOf1 + "<br>");
document.writeln("Quantity of item 1 is " + quantityOf1 + "<br>");
document.writeln("Price of item 2 is " + priceOf2 + "<br>");
document.writeln("Quantity of item 2 is " + quantityOf2 + "<br>");
document.writeln("Shipping charges " + shippingCharges + "<br><br>");
document.writeln("Total cost of your order is " + totalOfAll + "<br>");

// Question NO 8
var totalMarks = 980;
var marksObtained = 804;
var percentage = 804/980*100;
document.writeln("<h1>Marks Sheet</h1>");
document.writeln("Percentage: " + percentage + "<br>");

// Question NO 9
var usDollars = 10;
var saudiRiyals = 25;
document.writeln("<h1>Currency in PKR</h1>");
var solve = 104.80 * usDollars + 28 * saudiRiyals;
document.writeln("Total Currency in PKR: " + solve + "<br><br>");

// Question NO 10
var fifthNum = 7;
fifthNum = 7+5*10/2;
document.writeln(fifthNum);

// Question NO 11
var currentYear = 2025;
var birthYear = 2005;
var diffCalc = currentYear - birthYear;
document.writeln("<h1>Age Calculator</h1>");
document.writeln("Current Year: " + currentYear + "<br>");
document.writeln("Birth Year: " + birthYear + "<br>");
document.writeln("Your Age is: " + diffCalc + "<br>");

// Question NO 12
var radius = 20;
var circumCalc = 2*3.142*20;
var areaCalc = 3.142*20*20;
document.writeln("<h1>The Geometrizer</h1>");
document.writeln("Radius of a circle: " + radius + "<br>");
document.writeln("The circumference is: " + circumCalc + "<br>");
document.writeln("The area is: " + areaCalc + "<br>");

// Question NO 13
var favouriteSnack = "Chocolatto";
var currentAge = 20;
var maximumAge = 70;
var estimateAmount = 3;
var snackTotal = (maximumAge - currentAge) * estimateAmount;
document.writeln("<h1>The Lifetime Supply Calculator</h1>");
document.writeln("Favourite Snack: " + favouriteSnack + "<br>");
document.writeln("Current Age: " + currentAge + "<br>");
document.writeln("Maximum Age: " + maximumAge + "<br>");
document.writeln("Amount of snacks per day: " + estimateAmount + "<br>");
document.writeln("You will need " + snackTotal + " chocolatto to last you until the ripe old age of 70<br><br><br>");

// MATH EXPRESSIONS Assignment 5
// Question NO 1
var num = 10;
document.writeln("Result:<br>The value of a is: " + num + "<br>");
document.writeln("...........................................<br><br>");
document.writeln("The value of ++a is: " + ++num + "<br>");
document.writeln("Now the value of a is: " + num + "<br><br><br>");
document.writeln("The value of a++ is: " + num++ + "<br>");
document.writeln("Now the value of a is: " + num + "<br><br><br>");
document.writeln("The value of --a is: " + --num + "<br>");
document.writeln("Now the value of a is: " + num + "<br><br><br>");
document.writeln("The value of a-- is: " + num-- + "<br>");
document.writeln("Now the value of a is: " + num + "<br><br><br>");

// Question NO 2
var a = 2;
var b = 1;
document.writeln("a is " + --a + "<br>");
var c = --a - --b;
document.writeln("a & b " + c + "<br>");
var d = --a - --b + ++b;
document.writeln("a & b " + d + "<br>");
var e = --a - --b + ++b + b--;
document.writeln("a & b " + e + "<br><br><br>");

// Question NO 3
var askUser = prompt("Enter Your Name");

// Question NO 5
var asknum = prompt("Enter Any Number");
if (asknum <= 1000000) {
    for (let m = 1; m < 11; m++) {
        document.writeln(asknum + "x" + m + "=" + asknum*m + "<br>");
    }
}

// Question NO 6
var sub1 = "English";
var sub2 = "Math";
var sub3 = "Urdu";
var toTal = 100;
var spacebt = "&nbsp;".repeat(5);
var j = "&nbsp;".repeat(17);
var p = "&nbsp;".repeat(25);
var marks1 = +prompt("Enter subject marks");
var marks2 = +prompt("Enter subject marks"); 
var marks3 = +prompt("Enter subject marks");
var h = marks1;
var i = marks2;
var u = marks3;
var y = marks1+marks2+marks3;
var z = y/300*100;
document.writeln("<br><br><b>Subject Total Marks Obtained Marks Percentage</b><br>");
document.writeln(sub1 + " " + toTal + j + h + p + h + "%<br>");  
document.writeln(sub2 + spacebt + toTal + j + i + p + i + "%<br>");
document.writeln(sub3 + spacebt + toTal + j + u + p + u + "%<br>");
document.writeln(p + "<b>" + toTal*3 + "</b>" + j + "<b>" + y + "</b>" + j + "<b>" + z + "%</b><br>");
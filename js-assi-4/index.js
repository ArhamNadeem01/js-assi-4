// // Question.=.1. 
// for (let index = 1; index <= 10; index++) {
//     document.write(index, "<br><br>");    
// }

// Question.=.2.
var table = parseInt(prompt("Enter number"));
var range = parseInt(prompt("Enter range"));
for (let index = 1; index <= range; index++) {
    document.write(table, " x ", index, " =  ", table*index, "<br><br>");
}


// Question.=.5.
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (let i = 0; i < fruits.length; i++) {
   document.write("Element at index "+ i + " is " +fruits[i],"<br><br>");
}


// Question.=.6:
for (let index = 1; index <= 20; index++) {
    document.write(index + " ");
}
document.write("<br><br>");
for (let index = 20; index >= 1; index--) {
    document.write(index + " ");
}
document.write("<br><br>");
for (let index = 0; index <= 20; index++) {
    if (index % 2 == 0 ) {
        document.write(index + " ");
    }
}
document.write("<br><br>");
for (let index = 0; index <= 20; index++) {
    if (index % 2 == 1) {
        document.write(index + " ");
    }
}
document.write("<br><br>");
for (let index = 1; index <= 20; index++) {
    if (index % 2 == 0 ) {
        document.write(index + "k" + " ");
    }
}

// Question.=.7:
var user = prompt("Welcome to ABC Bakery. What do you want to order Sir/Ma'am?").toLocaleLowerCase();
var arr = ["cake", "apple pie", "cookie", "chips", "patties"];
var found = "no";
for (let index = 0; index < arr.length; index++) {
    if (user === arr[index]) {
        found = "yes";
        console.log(user, "is available at index", index, "in our bakery.");
    }
} 
if(found === "no"){
    console.log(user, "is not available", "in our bakery.");
}
document.write("<br><br>");
// Question.=.10:
var table5 = 5;
for (let i = 1; i <= 100; i++) {
    document.write(table5, " x ", i, " = ", table5*i, "<br><br>");
}




// Question.=.1:
var fullname;
document.write("Hello!"+" "+ fullname);


// Question.=.14:
var userinput = prompt("Welcome to ABC Bakery. What do you want to order Sir/Ma'am?").toLocaleLowerCase();
var arr1 = ["cake", "apple pie", "cookie", "chips", "patties"];
var find = "no";
for (let index = 0; index < arr.length; index++) {
    if (userinput === arr1[index]) {
        find = "yes";
        alert(user, "is available at index", index, "in our bakery.");
    }
} 
if(find === "no"){
    alert(user, "is not available", "in our bakery.");
}


// #########   CHAPTER 21 - 25    #############

// Question.=.1:
var fullname = prompt("Enter Your FullName");
document.write("Hello!"+" "+ fullname, "<br><br>");

// Question.=.2:
var phone = prompt("Enter Your Favourite Mobile Phone Model");
document.write("MY FAVOURITE PHONE IS: ", phone, "<br><br>");
document.write("Length of String: ", phone.length, "<br>");

// Question.=.3:
var arr = [pakistani];
for (let index = 0; index < arr.length; index++) {    
    if (arr == "n") {
        console.log(index);
        
    }
}

// Question.=.7:
var a = ["Hyderabad"];
a.splice(0,1, "Islamabad");
console.log(a);

// Question.=.10:
var b = "peanuts";
console.log(b.toLocaleUpperCase());

// Question.=.11:
var c = "javascript"; //Javascript
console.log(c[0].toLocaleUpperCase());


// Question.=.14:
var userinput = prompt("Welcome to ABC Bakery. What do you want to order Sir/Ma'am?").toLocaleLowerCase();
var arr1 = ["cake", "apple pie", "cookie", "chips", "patties"];
var find = "no";
for (let index = 0; index < arr1.length; index++) {
    if (userinput === arr1[index]) {
        find = "yes";
        document.write(userinput, " is available at index", index, "in our bakery.<br><br>");
    }
} 
if(find === "no"){
    document.write(userinput, " is not available", "in our bakery.<br><br>");
}
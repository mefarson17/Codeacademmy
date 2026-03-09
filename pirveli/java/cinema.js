let age = 20;
let isStudent = true;
let ticketType = '2D';
let promoCode = 'dsa';
let price;
//age check
if (age >= 18) {
    console.log("Adult Ticket");
} else if (age < 18) {
    console.log("Child Ticket");
} else {
    console.log("Please enter your age");
}

//ticket price
switch (ticketType) {
    case '2D' :
        price = 20;
        break
    case '3D' :
        price = 35;
        break
    default :
        price = null ;
        break        
}
//student discount
price = price !==null ? (isStudent ? price * 0.9  : price) : null;
if (age >= 18 && isStudent ===true)  {
    console.log("student discount 10%")
} else {
    console.log("no discount")
}
let finalPrice = price !==null ? (promoCode ? price * 0.8 : price) : null;

console.log(`final price would be: ${finalPrice !==null ? finalPrice.toFixed(2) : 'N/A'}`);
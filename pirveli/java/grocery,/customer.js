let customerName = 'Giorgi';
let membership = true;
let cartTotal = 11;
let couponCode = 'd';
let shippingType = 'express';

if (customerName) {
    console.log(`Customer: ${customerName}`);
} else {
    console.log("please enter Customer name");
}

if (membership=== true && cartTotal >= 100) {
    console.log("15% discount aplied");
}else if (membership=== true && cartTotal >=50) {
    console.log("10% discount applied");
}else {
    console.log("no discount");
}

console.log(couponCode ? "Coupon applied" : "No coupon");

console.log(shippingType=== 'standard' ? "standart shipping selected" :
    shippingType === 'express' ? "express shipping selected" :
    "unknown shipping type");

if (couponCode !==null && cartTotal >=100){
    console.log("free shipping")
}else{
    console.log("Shipping charges apply")
}


// function rectangleArea(width = 1, height = 1) {
//     return width * height/2  ;
// }
// console.log(`samkutxedis S= ${rectangleArea(17,20)}`);

// function squareArea(side) {
//     return rectangleArea (side, side);
// }
// console.log (squareArea(6))

// const cube= (side) => {
//     return  side * squareArea (side);
// }
// console.log (cube(5));

// const volume = (length=1 , width=1  , height=1 ) => length * rectangleArea(width , height) ;

// console.log(volume(3,5,4))
function kvadrati(side) {
    return side*side
}

function variacia(erti,ori,sami,otxi,xuti){
    let sashualo =erti/5 + ori /5 + sami/5 +otxi/5 +xuti/5 ;
    let toloba = kvadrati(erti - sashualo)/5 + kvadrati (ori - sashualo)/5 +kvadrati (sami - sashualo)/5 + kvadrati (otxi - sashualo)/5 + kvadrati (xuti - sashualo)/5;
    return toloba 
}
console.log(`dispersia = ${variacia(2.3,2.5,3.7,2.8,4.1)}`);
function gadaxra(bad) {
    return 
}

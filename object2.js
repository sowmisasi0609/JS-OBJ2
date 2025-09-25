const menu = [
    {id: 1, itemname: "Coffee", price: 25},
    {id:2, itemname: "biscuits", price: 60}
];

const {id, itemname, price} = menu[0];
console.log("itemname : "+itemname ,"Price : " +price);
const {id:id2, itemname:itemname2, price:price2} = menu[1];
console.log("itemname : "+itemname2 ,"Price : " +price2);

let newitem = {id:3, itemname: "samosa", price:40};
let addeditem = [...menu, newitem];
console.log("Updated menu : " , addeditem);

function CalculateBill(...items){
    let totalbill = items.reduce((sum, a) => sum + a , 0);
    return totalbill;
}
const totalbill = CalculateBill(addeditem[0].price, addeditem[1].price, addeditem[2].price);
console.log("Total bill : ", totalbill);

console.log(`
---------------Invoice----------------------------
item1 : ${addeditem[0].itemname}      -      Price: ${addeditem[0].price}
item2 : ${addeditem[1].itemname}    -      Price: ${addeditem[1].price}
item3 : ${addeditem[2].itemname}      -      Price: ${addeditem[2].price}
-----------------------------------------------------
Total Bill :                        ${totalbill}
---------------Thank you for shopping--------------
`);


const customer = {
    name : "sowmya",
    contact:{
    phone : 9999666776,
    }
};
console.log("customer email given ? : " , customer.contact?.email);


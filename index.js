function food(){

try {

    let name =prompt("ENTER YOUR NAME");
    if(!name )
    {
        alert ("Name not entered. Existing...");
        return;
    }

    let confirmorder =confirm(`Hello ${name} ! Do you want to order food ?`);
    if(!confirmorder)
    {
        alert("Goodbye! See you next time!");
        return;       
    }

    let menu =
    {
        1: {item:"pizza",price:150},
        2: {item:"burger",price:100},
        3: {item:"sandwich",price:80}
    };
let choice =prompt("menu:\n 1=pizza(Rs.150) \n 2=burger(Rs.100) \n 3=sandwich(Rs.80)");
let selectedfood=menu[choice];

if(!selectedfood)
{
    alert("Invalid choice!");
    return;
}

let quantity = Number(prompt(`enter quantity for ${selectedfood.item}:`));


if(isNaN(quantity) || quantity<1)
{
    alert("Invalid quantity!");
    return;
}

let totalbill = quantity*selectedfood.price;

let orderdetails= {
    customername: name,
    food: selectedfood.item,
    price: selectedfood.price,
    quantity: quantity,
    total: totalbill
};

let orderJson=JSON.stringify(orderdetails,null,3);
console.log(orderJson);

let bill = new Promise((resolve, reject) => {
    if(totalbill>0)
    {
        resolve(`you ordered ${quantity} ${selectedfood.item}. Total =Rs.${totalbill}`)
    }
    else{
        reject("Error in calculating bill!")
    }
})

bill
.then(message => alert(message))
.catch(error => alert(error));

} 

catch(error)
{
        alert("something went wrong:" + error.message);
}

}
food();

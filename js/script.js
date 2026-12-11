let username = "Nehali";
 alert("Welcome to Bitebox, " + "username");









 alert("Great! lets explore the bitebox menu");

 const menu = prompt(
    "1.Pizza \n 2.Burger \n 3.Pasta \n 4.Sandwich \n"
 );
 switch(menu){
    case "1":
        alert(" 1.Paneer Pizza \n 2.Farmhouse Pizza \n 3.Veggie Pizza");
        break;
        case "2":
        alert("1.Maxican Burger \n 2.Cheese Burger \n 3.Veg burger");
        break;
        case "3":
            alert("1.Panner Masala \n2.Veg Biryani \n 3.Franky");
            break;
            case "4":
                alert("1.Chicken Handi \n2.Mutton Biryani");
                break;
                default:
                    alert("Please choose a right menu");
 }
 
 
for(let i=0; i<3; i++){
    let FoodItem = prompt("Enter Food Item:");
    let quantity = prompt("Enter Quantity:");
    console.log(FoodItem + " -" + quantity);
}
    let operator=prompt("enter oprator");
const num1=prompt("enter first number");
const num2=prompt("enter second number");
switch(operator){
    case '-' : document.write("substraction is:",num1 - num2);
    break;
    case '+' : document.write("sum is:",num1 + num2); 
        break;
        case '%': document.write("modulus is=",num1 % num2);
        break;
        case '/': document.write("division is=",num1 / num2);
        break;
        case '*': document.write("product is:",num1 * num2);
        break;
        default: document.write("chose correct operator");
    
};
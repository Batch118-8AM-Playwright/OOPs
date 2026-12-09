
class colors
{

    yellow()   : void  //method
    {
        console.log("Hai I am YELLOW Color - Method")
    }

    R : string = "Rainbow";  //instance variable

    violet() : void   //method
    {
        console.log("Hai I am VIOLET Color - Method")
    }

}

let W = new colors()
console.log(W.R)  //we are accessing Instance variable using Object reference
W.violet()  //we are calling method using Object reference




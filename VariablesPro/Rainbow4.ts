
class colors
{
    yellow()   : void  //method
    {
        let G : string = "Ground"
        console.log("Hai I am YELLOW Color - Method")
        console.log("Yellow --->  "+G)
    }

    R : string = "Rainbow";  //instance variable

    violet() : void   //method
    {
        console.log("Hai I am VIOLET Color - Method")
        let G: string = "Green"   //local variable
        console.log("Violet---> " +G)
    }
}

let W = new colors()
console.log(W.R)  //we are accessing Instance variable using Object reference
console.log("---------------------------------------------------------")
W.violet()  //we are calling method using Object reference
console.log("---------------------------------------------------------")
W.yellow()






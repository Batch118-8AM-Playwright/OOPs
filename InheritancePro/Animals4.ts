class  uday       //parent class
{
    salary() : void
    {
        console.log("The Uday's Salary is 1200000")
    }
    k : string = "King"
}
class village extends   uday  //child class   extends parent class
{
    place() : void
    {
        console.log("Uday's Native place is Warangal")
    }

    q: string = "Queen"
}


let A = new uday();
console.log(A.q)
console.log(A.k)
console.log("--------------------------------------------------")
let B = new village();   //B is a child object reference
console.log(B.q)
console.log(B.k)

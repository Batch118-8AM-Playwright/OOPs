class  uday       //parent class
{
    salary() : void
    {
        console.log("The Uday's Salary is 1200000")
    }
}
class village extends   uday  //child class   extends parent class
{
    place() : void
    {
        console.log("Uday's Native place is Warangal")
    }
}

let B = new village();   //B is a child object reference

B.salary()
B.place()

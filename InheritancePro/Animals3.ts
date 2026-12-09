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
    data() : void
    {
        let T = new uday();
        T.salary();
        this.place();
    }
}

let B = new village();   //B is a child object reference

B.salary()
B.place()

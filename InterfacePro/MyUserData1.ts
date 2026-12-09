interface interface3
{
    m3() : void
}
interface interface2
{
    m2() : void;
}
interface interface1 
{

   m1() : void;
   
}


class ConcreteClass implements interface1 , interface2 , interface3
{
    m1() : void
    {
        console.log("Hai I am M1 Method Implemented in Concrete Class from Interface1")
    }

    m2() : void
    {
        console.log("Hai I am M2 Method Implemented in Concrete Class from Interface2")
    }

    m3() : void
    {
        console.log("Hai I am M3 Method Implemented in Concrete Class from Interface3")
    }


}

let C = new ConcreteClass();
C.m1();
C.m2();
C.m3();
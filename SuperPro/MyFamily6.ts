
class Parent 
{
  Info() : void
  {
    console.log("Hai I am Parent Method")
  }
}

class Child extends Parent
{
  Info() : void
  {
    super.Info()  //super.methodname() default calls the parent method
    console.log("Hai I am Child Method")
  }
   
}
let C = new Child();
C.Info()


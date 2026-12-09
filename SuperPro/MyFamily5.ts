
class Parent 
{
  parentInfo() : void
  {
    console.log("Hai I am Parent Method")
  }
}

class Child extends Parent
{
  childInfo() : void
  {
    console.log("Hai I am Child Method")
  }
   
}
let C = new Child();
C.parentInfo()
C.childInfo()


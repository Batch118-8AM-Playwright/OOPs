
class Parent 
{
    name : string = "Fayaz"
    parentInfo() : void
    {
        console.log("The Parent name is : " +this.name)
    }
}

class Child extends Parent
{
    name : string = "Phani"
    childInfo() : void
    {
        console.log("The Child name is : " +this.name)
    }
}

let C = new Child();
C.parentInfo()
C.childInfo();

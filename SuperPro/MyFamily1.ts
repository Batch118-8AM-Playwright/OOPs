
class Parent 
{
    pname : string = "Fayaz"
    parentInfo() : void
    {
        console.log("The Parent name is : " +this.pname)
    }
}

class Child extends Parent
{
    cname : string = "Phani"
    childInfo() : void
    {
        console.log("The Child name is : " +this.cname)
    }
}

let C = new Child();
C.parentInfo()
C.childInfo();

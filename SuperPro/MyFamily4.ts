
class Parent 
{
    name : string = "Fayaz"
    constructor()
    {
        console.log("The Parent name is : " +this.name)
    }
}

class Child extends Parent
{
    name : string = "Phani"

    constructor()
    {
        super();     //super() will default calls the parent constructor
        console.log("The Child name is : " +this.name)
    }
   
}
new Child();


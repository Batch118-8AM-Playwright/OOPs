

class cow
{
    mycolor() : void
    {
        console.log("Hai I am White in Color")
    }
}

class calf extends cow
{
    mycolor() : void
    {
        super.mycolor();
        console.log("Hai I am Brownish in Color")
    }
   
}

let C = new calf();
C.mycolor()
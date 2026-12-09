abstract class CarData     //discussion with friend at 6AM (where I yet to buy the car)
{   
    abstract color(): void;
    abstract fuel(): void;
    abstract model(): void;

    tyres() : void
    {
        console.log("My Car Should have 4 tyres")
    }
}

class MyCarBuyingData  extends  CarData   //discussion with friend at 6PM (after buying the car)
{

    color() : void
    {
        console.log("My Car Color is Red and Black")
    }

    fuel() : void
    {
        console.log("My Car fule type is PETROL")
    }

    model() : void
    {
        console.log("My Car Model is TOPEND")
    }
}

let C = new MyCarBuyingData();
C.model()
C.fuel()
C.tyres()
C.color()
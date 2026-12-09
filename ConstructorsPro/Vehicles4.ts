
class bus
{
     //method --> regno and color
     busColor(regno : number, color : string)
     {
        console.log("The Bus Registration Number is : " +regno)
        console.log("The Bus Color is : " +color)
     }

     //method --> regno and manuyear
     busManufactured(regno : number, year : number)
     {
        console.log("The Bus Registration Number is : " +regno)
        console.log("The Bus Made on  is : " +year)
     }

     //method --> regno and drivername
     busDriver(regno : number, name : string)
     {
        console.log("The Bus Registration Number is : " +regno)
        console.log("The Bus Driver name  is : " +name)
     }
}

const B = new bus()
B.busColor(1234, "Red")
B.busManufactured(1234, 2022)
B.busDriver(1234, "Raghu")









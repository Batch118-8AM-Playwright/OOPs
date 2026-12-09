
class bus
{
      regno : number;

     constructor(rno : number)   //1234
     {
         this.regno = rno     //1234 (rno)  has been stored into this.regno
     }
     //method --> regno and color
     busColor( color : string)
     {
        console.log("The Bus Registration Number is : " +this.regno)
        console.log("The Bus Color is : " +color)
     }

     //method --> regno and manuyear
     busManufactured(year : number)
     {
        console.log("The Bus Registration Number is : " +this.regno)
        console.log("The Bus Made on  is : " +year)
     }

     //method --> regno and drivername
     busDriver(name : string)
     {
        console.log("The Bus Registration Number is : " +this.regno)
        console.log("The Bus Driver name  is : " +name)
     }
}

let B = new bus(1234)
B.busColor("Red")
B.busManufactured(2022)
B.busDriver("Raghu")









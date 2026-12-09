class ATMInfo    //information present inside of ATM
{
    #userpin : number;   //should access within the current class (ATMInfo) only.
    #username : string;
    #useramount : number;


   setPin(upin : number)   //1234
   {
        this.#userpin = upin   //1234 will be stored into this.#userpin
   }

   getPin() : number
   {
        return this.#userpin
   }
    

}



let UserInfo = new ATMInfo();
UserInfo.setPin(1234)
console.log(UserInfo.getPin());
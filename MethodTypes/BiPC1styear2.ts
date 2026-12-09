
class  StudentsInfo
{
   static m1() : void
   {
        console.log("Hai I am M1 static method")
   }

    m2() : void
   {
        console.log("Hai I am M2 non-static method")
       this.m4();     
   }

    static m3() : void
   {
        console.log("Hai I am M3 static method")
        this.m1();
   }

    m4() : void
   {
        console.log("Hai I am M4 non-static method")
   }
}

let H = new StudentsInfo();

StudentsInfo.m3();
H.m2();



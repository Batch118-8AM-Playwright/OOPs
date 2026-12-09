
class  StudentsInfo
{
   
    stdcount : number = 67;    //instance variable
    static schoolAddress : string = "Near Post Office";  //static variable

    teacherInfo() : void      //non-static method
    {
        console.log("Non-Static : teacherInfo : Students Count is : " +this.stdcount)
        console.log("Non-Static : teacherInfo :School address  is : " +this.schoolAddress)
    }

    static principleData() : void
    {
        console.log("Static : principleData : Students Count is : " +this.stdcount)
        console.log("Static : principleData :School address  is : " +this.schoolAddress)
    }
}

let H = new StudentsInfo();
H.teacherInfo();
StudentsInfo.principleData();




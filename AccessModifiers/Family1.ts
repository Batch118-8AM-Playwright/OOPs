class father
{
    private fatherSalary : number = 1200000;
    salaryInfo()
    {
        console.log("Father class ---> The Father Salary is : " +this.fatherSalary)
    }
}

class son extends father
{
    childInfo()
    {
        console.log("Son class ---> The Father Salary is : " +this.fatherSalary)
    }
}

let B = new son();
B.childInfo();
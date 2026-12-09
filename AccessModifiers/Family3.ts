class father
{
    protected fatherSalary : number = 1200000;   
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


class friend
{
    friendInfo()
    {
        let K = new father();
        console.log("Friend class ---> The Father Salary is : " +K.fatherSalary)
    }
}

let T = new friend();
T.friendInfo();

let B = new son();
B.childInfo();
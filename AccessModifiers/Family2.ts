class father
{
    #fatherSalary : number = 1200000;   //exclusively private
    salaryInfo()
    {
        console.log("Father class ---> The Father Salary is : " +this.#fatherSalary)
    }
}

// class son extends father
// {
//     childInfo()
//     {
//         console.log("Son class ---> The Father Salary is : " +this.#fatherSalary)
//     }
// }


class friend
{
    friendInfo()
    {
        console.log("Friend class ---> The Father Salary is : " +this.#fatherSalary)
    }
}

let T = new friend();
T.friendInfo();
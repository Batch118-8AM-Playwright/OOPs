class laxmaiah
{
    lax() : void
    {
        console.log("Hi I am father of SnNTR")
    }
}
class SnNTR extends laxmaiah
{
    sntr() : void
    {
        console.log("Hai I am father of HariKrishna")
    }
}
class HariKrishna extends SnNTR
{
    hari() : void
    {
        console.log("Hai I am father of JnNTR")
    }
}
class JnNTR extends HariKrishna
{
    jntr() : void
    {
        console.log("Hai I am son of HariKrishna")
    }
}

let J = new JnNTR();
J.lax()

let S = new SnNTR();
S.sntr();



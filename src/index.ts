/*
enum Status{
    SUCCESS = 200,
    ERROR = 500
}

interface EmailResp{
    message:string;
    status:Status;
    success:boolean;

}

const sendEmail = (email:string , name?:string):EmailResp=>{
return {
    message:`Email sent to ${email}`,
    status:Status.SUCCESS,
    success:true
}
}
 
const res= sendEmail("ayush@gmail.com")
 console.log(res);
 

const calcSum = (a:number, b:number , operation:(x:number, y:number)=>number)=>{
    return operation(a, b);
}

*/



class BottleMaker {
    constructor(public name:string,public  size:number){
        this.name = name;
        this.size = size;
    }
}


const b1 = new BottleMaker("CocaCola", 500);

// we can access the class and change its property 

b1.name= "Pepsi";
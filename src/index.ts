interface EmailResp{
    message:string;
    status:number;
    success:boolean;

}

const sendEmail = (email:string):EmailResp=>{
return {
    message:`Email sent to ${email}`,
    status:200,
    success:true
}
}
 
const res= sendEmail("ayush@gmail.com")
 console.log(res);
 

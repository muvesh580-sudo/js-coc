const user = {
    userName :'Uvesh',
    userPassword:1234,
    signedIn:true,

    getUserDetails : function(){
        console.log("got user detailes for the database");
        console.log(`UserName:${this.userName}`);
        // console.log(this);
    }

}

// console.log(user.getUserDetails());
// console.log(user.userName);
// console.log(this);

function Users(userName,userPassword,isLoggedIn){
    this.userName=userName;
    this.userPassword=userPassword;
    this.isLoggedIn=isLoggedIn;

    Users.prototype.greeting=function(){
        console.log(`welcome ${this.userName}`);
        
    }
    return this
}

const userOne = new Users('Uvesh',123,true)
const userTwo =new Users('mainHoonDon',9877,false)
console.log(userOne);
console.log(userTwo);
userOne.greeting()
userTwo.greeting()




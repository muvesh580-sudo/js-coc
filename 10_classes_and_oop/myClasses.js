//ES6

class User {
    constructor(userName,email,password){
        this.userName=userName;
        this.email=email;
        this.password=password;
    }

    encryptPassword(){
        return `${this.password}@abcd`
    }

    changeUserName(){
        return `${this.userName.toUpperCase()}`
    }

}

const member = new User('Uvesh','Uvesh@fb.com','123')
console.log(member.changeUserName());
console.log(member.encryptPassword());


// WHAT IS HAPPENING BEHIND THE SCENE

function User(userName,email,password){
    this.userName=userName;
    this.email=email;
    this.password=password;
}

User.prototype.encryptPassword=function(){
    return `${this.password}@abcd`
}

User.prototype.changeUserName=function(){
    return `${this.userName.toUpperCase()}`
}

const newmember = new User("chai","chai@gmail.com","123")

console.log(newmember.changeUserName());
console.log(newmember.encryptPassword());


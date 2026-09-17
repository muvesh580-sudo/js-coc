class User {
    constructor(email,password){
        this.email=email;
        this.password=password;
    }
    get email(){
    return this._email.toUpperCase()
    }
    set email(value){
    this._email=value
    }
    get password(){
        return `${this._password}Uvesh`
    }
    set password(value){
        this._password=value
    }

}

const Uvesh = new User("Uvesh@gmail.com","abc1234")
console.log(Uvesh.email);
console.log(Uvesh.password);


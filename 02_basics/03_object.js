// singleton
// Object.create

// object literals

const mySym = Symbol("key1")


const JsUser = {
    name: "Uvesh",
    "full name": "Mohd Uvesh",
    [mySym]: "mykey1",
    age: 18,
    location: "Firozabad",
    email: "uvesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])
// console.log(JsUser[mySym])

JsUser.email = "uvesh@chatgpt.com"
// Object.freeze(JsUser)
JsUser.email = "uvesh@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());
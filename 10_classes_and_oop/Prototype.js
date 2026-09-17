let myHeros = ["thor","spiderMan"]

let herosPower={
    thor :'hammer',
    spiderMan:'sling',

    getSpidermanPower : function(){
        console.log(`SpiderMan power is ${this.spiderMan}`)
        
    }
}
// herosPower.getSpidermanPower()

Object.prototype.uvesh=function(){
    console.log(`Uvesh is present in all Object`);  
}

Array.prototype.heyUvesh=function(){
    console.log(`Uvesh is saying hello`);
}

// herosPower.uvesh();
// myHeros.uvesh();
// herosPower.heyUvesh();
// myHeros.heyUvesh();

// ###########################inheritance############################

const User ={
    name :'Uvesh',
    email:'Uvesh@google.com'
}

const Teacher ={
    makeVideos:true,
}

const TeachingSupport ={
    isAvail:false
}

const TASupport={
    makeAssignment:"JS Assignment",
    fullTime:true,
    __proto__:TeachingSupport
}

Teacher.__proto__=User


// Modern Syntex 
Object.setPrototypeOf(TeachingSupport,Teacher)


let anotherUserName ="LearningWithChaiAurCode        "

String.prototype.trueLength=function(){
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
    
}
anotherUserName.trueLength()
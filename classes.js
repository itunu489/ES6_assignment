class Person{
    constructor(name){
        this.name = name;
    }
    Greet(){
        console.log('hi my name is${this.name}')
    }
}
const ayo = new Person("ayo")
ayo.Greet()
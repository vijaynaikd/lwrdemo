public class Cat extends Animal {
    override public void makeSound(){
        System.debug('Meow');
    }
    
    override public void eat(){
        System.debug('Dring milk');
    }
}
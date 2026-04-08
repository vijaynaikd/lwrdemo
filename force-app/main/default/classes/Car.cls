public class Car {
    
    class SpeedException extends Exception{}
    
	public String model;
    public String brand;
    public String color;
    public Integer price;
    private Integer speed;
    public Boolean isOn = false;
    
    public Car(String model, String brand, String color, Integer price, Integer speed){
        this.model = model;
        this.brand = brand;
        this.color = color;
        this.price = price;
        this.speed = speed;
    }
    
    public Car(){
        
    }
    
    public void start(){
        isOn = true;
    }
    
    public void stop(){
        isOn = false;
    }
    
    public Boolean isCarOn(){
        return isOn;
    }
    
    public void accelerate(){
        System.debug('Accelerating by 5');
        speed = speed + 5;
    }
    
    public Integer getSpeed(){
        return speed;
    }
    
    public void setSpeed(Integer speed){
        if(speed < -100){
            throw new SpeedException('Speed can not be less than -100');
        }
        else if(speed > 300){
            throw new SpeedException('Speed can not be more than 300');
        }
        this.speed = speed;
    }
    
    public void breaking(){
        System.debug('Breaking by 2');
        speed = speed - 2;
    }
}
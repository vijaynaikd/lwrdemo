public class Rectangle {
	public Integer length;
    public Integer bredth;
    
    public Rectangle(Integer l, Integer b){
        this.length = l;
        this.bredth = b;
    }
    
    public Integer getArea(){
        return length * bredth;
    }
    
    public Integer getPerimeter(){
        return 2*(length + bredth);
    }
    
    public void incrementLength(Integer x){
        System.debug('Increment length by ' + x);
        length = length + x;
    }
    
    public void incrementBredth(Integer y){
        System.debug('Increment bredth by ' + y);
        bredth = bredth + y;
    }
}
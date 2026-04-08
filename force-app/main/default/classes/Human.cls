public class Human {
	public String firstName;
    public String lastName;
    public Date dob;
    public Integer wt;
    public Integer ht;
    
    public Human(String firstName, String lastName, Date dob, Integer wt, Integer ht){
        this.firstName = firstName;
        this.lastName = lastName;
        this.dob = dob;
        this.wt = wt;
        this.ht = ht;
    }
    
    public Integer getAge(){
        Integer age = System.today().year() - dob.year();
        return age;
    }
    
    public String getFullName(){
        return firstName + ' ' + lastName;
    }
    
    public Boolean isFit(){
        if(wt > ht*10){
            return false;
        }
        return true;
    }
    
    public void setWeight(Integer newWt){
        this.wt = newWt;
    }
}
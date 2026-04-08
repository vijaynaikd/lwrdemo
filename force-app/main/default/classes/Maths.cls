public class Maths {
    
    //1+2+3+4+5+6+7+8+9+10
    public Integer addFirstTenNumbers(){
        Integer sum = 0;
        
        for(Integer i=1; i <= 10; i++){
            sum = sum + i;
        }
        
        return sum;
    }
    
    //1 + 2 + 3+ 4 + ...... + n
    
    public Integer addFirstNNumbers(Integer n){
        Integer sum = 0;
        
        for(Integer i=1; i <= n; i++){
            sum = sum + i;
        }
        
        return sum;
    }
    
    public Boolean checkIfOdd(Integer n){ // 3 , 4
        //n%2
        if(Math.mod(n, 2) == 0){
            return false;
        }
        
        return true;
    }

   //lst = [1, 3, 5, 4, 8 ,9] -> 4
    
    public Integer countOddNumbers(List<Integer> lst){ 
        Integer count = 0;
        
        for(Integer num :lst){
            if(checkIfOdd(num) == true){
                count++;
            }
        }
        
        return count;
    }
    
    //n
    //1, 2 to n-1 , n
    public Boolean checkPrime(Integer n){
        if(n == 1){
            return false;
        }
        
        for(Integer i=2; i < n; i++){
            //n%i
            if(Math.mod(n, i) == 0){
                return false;
            }
        }
        
        return true;
    }
    
    public Integer countPrime(List<Integer> lst){
        Integer count = 0;
        
        for(Integer num : lst){
            if(checkPrime(num) == true){
                count++;
            }
        }
        
        return count;
    }
    
    //2^3 = 2*2*2*1 = 8
    //3^4 = 3*3*3*3*1 = 
    //5^6 = 5*5*5*5*5*5*1
    //a^b = a*a*a*....*a*1
    
    public Integer power(Integer a, Integer b){
        Integer result = 1;
        
        for(Integer j=1; j<= b; j++){
            result = result * a;
        }
        
        return result;
    }
}
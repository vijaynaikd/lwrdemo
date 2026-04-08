public with sharing class OrderController {

    @AuraEnabled
    public static Id createOrder(){

        Id userId = UserInfo.getUserId();

        // get cart items
        List<Cart_Item__c> cartItems = [
            SELECT Id,
                   Quantity__c,
                   Product__c
            FROM Cart_Item__c
            WHERE User__c = :userId
        ];

        if(cartItems.isEmpty()){
            throw new AuraHandledException('Cart is empty');
        }

        // create order
        Order__c order = new Order__c();
        insert order;

        // create order items
        List<Order_Item__c> orderItems = new List<Order_Item__c>();

        for(Cart_Item__c cart : cartItems){

            orderItems.add(
                new Order_Item__c(
                    Order__c = order.Id,
                    Product__c = cart.Product__c,
                    Quantity__c = cart.Quantity__c
                )
            );
        }

        insert orderItems;

        // delete cart
        delete cartItems;

        return order.Id;
    }

}
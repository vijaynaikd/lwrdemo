public with sharing class CartController {

    @AuraEnabled
    public static void addToCart(Id productId){

        Id userId = UserInfo.getUserId();

        List<Cart_Item__c> existing = [
            SELECT Id, Quantity__c
            FROM Cart_Item__c
            WHERE User__c = :userId
            AND Product__c = :productId
            LIMIT 1
        ];

        if(!existing.isEmpty()){
            Cart_Item__c item = existing[0];
            item.Quantity__c += 1;
            update item;
        } else {

            insert new Cart_Item__c(
                User__c = userId,
                Product__c = productId,
                Quantity__c = 1
            );
        }
    }

    @AuraEnabled(cacheable=true)
    public static List<Cart_Item__c> getCartItems(){

        return [
            SELECT Id,
                   Quantity__c,
                   Product__r.Id,
                   Product__r.Name,
                   Product__r.Price__c
            FROM Cart_Item__c
            WHERE User__c = :UserInfo.getUserId()
        ];
    }


    @AuraEnabled
    public static void updateQuantity(Id cartItemId, Integer qty){

        if(qty <= 0){
            delete [SELECT Id FROM Cart_Item__c WHERE Id=:cartItemId];
            return;
        }

        update new Cart_Item__c(
            Id = cartItemId,
            Quantity__c = qty
        );
    }

}
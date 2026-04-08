public with sharing class ProductController {

    @AuraEnabled(cacheable=true)
    public static List<Product__c> getProducts(){

        return [
            SELECT Id,Name,Price__c,Image_URL__c
            FROM Product__c
        ];
    }
}
public with sharing class AccountController {
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts(String searchKey) {
        if (String.isBlank(searchKey)) {
            return new List<Account>();
        }
        
        return [
            SELECT Id, Name, Type, Phone 
            FROM Account 
            WHERE Name LIKE :('%' + searchKey + '%') 
            LIMIT 20
        ];
    }

    @AuraEnabled
    public static Id createAccountRecord(Account acc) {
        insert acc;
        return acc.Id;
    }
}
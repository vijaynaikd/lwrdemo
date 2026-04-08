trigger AccountTrigger on Account (before insert, after insert, before delete, after update) {
    //Before Insert
    if(Trigger.isBefore && Trigger.isInsert){
        for(Account acc :Trigger.new){
            if(acc.Industry == null){
                acc.Industry = 'Banking';
            }
        }
    }
    
    //After Insert
    //150 DML statements in one trasaction - Governor Limit
    //Bulkification
    if(Trigger.isAfter && Trigger.isInsert){
        List<Contact> conList = new List<Contact>();
        for(Account acc :Trigger.new){
            Contact con = new Contact();
            con.FirstName = acc.Name;
            con.LastName = 'ABC';
            con.AccountId = acc.Id;
            con.Email = acc.Name + '@example.com';
            conList.add(con);
        }
        insert conList;
    }
    
    //Prevent deletion of Account if there is related contact
    if(Trigger.isBefore && Trigger.isDelete){
        for(Account acc :Trigger.old){
            List<Contact> contacts = [SELECT Id, AccountId, FirstName 
                                      FROM Contact 
                                      WHERE AccountId = :acc.Id];
            
            if(contacts.size() > 0){
                acc.addError('You cannot delete this account as there are one or more related contact');
            }
        }
    }
    
    //Every time Account Type is changed, record the history
    
    if(Trigger.isAfter && Trigger.isUpdate){
        for(Account acc :Trigger.new){ 
            Account oldAcc = Trigger.oldMap.get(acc.Id);// Map<Id, OldAccount>
            if(acc.Type != oldAcc.Type){
                
                Account_Type_History__c aHis = new Account_Type_History__c();
                aHis.Account__c = acc.Id;
                aHis.Old_Value__c = oldAcc.Type;
                aHis.New_Value__c = acc.Type;
                
                insert aHis;
            }
        }
    }
}
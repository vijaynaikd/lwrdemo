import { LightningElement, wire, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import createAccountRecord from '@salesforce/apex/AccountController.createAccountRecord';
import { extractErrorMessage } from 'c/errorUtility';

export default class DemoComponent extends LightningElement {
    account = {
        name: '',
        email: '',
        type: '',
        registrationDate: '',
        numberOfEmployees: null,
        rating: null,
        phoneNumber: ''
    };

    accountTypeOptions = [
        { label: 'Prospect', value: 'Prospect' },
        { label: 'Customer', value: 'Customer' },
        { label: 'Partner', value: 'Partner' }
    ];

    handleInputChange(event) {
        const field = event.target.name;
        this.account = {
            ...this.account,
            [field]: event.target.value
        };
    }

    handlePhoneChange(event) {
        this.account.phoneNumber = event.target.value;
    
        const phoneInput = this.refs.phoneInput;

        phoneInput.setCustomValidity('');
        phoneInput.reportValidity();
    }

    get today() {
        return new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    }

    handleSubmit() {
        debugger;
          const inputs = this.template.querySelectorAll('lightning-input, lightning-combobox');
          
          let allValid = true;
  
          inputs.forEach(input => {
              input.setCustomValidity('');
          });

          // Conditional: Phone Number required for Customer or Partner
        const phoneInput = this.refs.phoneInput;
        if (this.account.type === 'Customer' || this.account.type === 'Partner') {
            if (!this.account.phoneNumber) {
                phoneInput.setCustomValidity('Phone number is required for Customers and Partners');
                phoneInput.reportValidity();
                allValid = false;
            }
        }
        else{
            phoneInput.setCustomValidity('');
            phoneInput.reportValidity();
        }
  
          inputs.forEach(input => {
              if (!input.checkValidity()) {
                  input.reportValidity();
                  allValid = false;
              }
          });
          
          if (allValid) {
            const accountToInsert = {
                Name: this.account.name,
                Email__c: this.account.email, 
                Type: this.account.type,
                Registration_Date__c: this.account.registrationDate, 
                Phone: this.account.phoneNumber,
                No_of_Employees__c: this.account.numberOfEmployees
            };

            createAccountRecord({ acc: accountToInsert })
                .then(result => {
                    debugger;
                    this.dispatchEvent(
                        new ShowToastEvent({
                            title: 'Success',
                            message: `Account created successfully! Id: ${result}`,
                            variant: 'success'
                        })
                    );

                    // Reset form
                    this.account = {
                        name: '',
                        email: '',
                        type: '',
                        registrationDate: '',
                        numberOfEmployees: null,
                        rating: null,
                        phoneNumber: ''
                    };
                }).catch(error => {
                    debugger;
                    
                   const errorMessage = extractErrorMessage(error);

                   this.dispatchEvent(
                       new ShowToastEvent({
                           title: 'Error',
                           message: errorMessage,
                           variant: 'error'
                       })
                   );
               });
       }
       else{
         this.dispatchEvent(
               new ShowToastEvent({
                   title: 'Error',
                   message: 'Please make sure all data is valid!',
                   variant: 'error',
               })
           );
       }
   }
}
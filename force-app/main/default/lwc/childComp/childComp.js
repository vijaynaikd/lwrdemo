import { LightningElement, api } from 'lwc';


export default class ChildComp extends LightningElement {
    @api countChild = 0;
    errorMessage = '';

    _creditCardNumber = '';

    @api
    get creditCardNumber() {
        if (!this._creditCardNumber) return 'Invalid Card Number';
        const lastFourDigits = this._creditCardNumber.slice(-4);
        return `************${lastFourDigits}`;
    }
    
    set creditCardNumber(value) {
        // Check if input contains only numbers
        if (!/^\d{13,19}$/.test(value)) {
            this._creditCardNumber = '';
            this.errorMessage = 'Invalid credit card number. Must be 13-19 digits long and contain only numbers.';
        } else {
            this._creditCardNumber = value;
            this.errorMessage = '';
        }
    }
}
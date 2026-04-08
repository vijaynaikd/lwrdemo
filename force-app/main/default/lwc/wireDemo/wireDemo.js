import { LightningElement, track, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';

export default class WireDemo extends LightningElement {
    searchKey = '';
    @track accounts;

    handleSearchKeyChange(event) {
        this.searchKey = event.target.value;
    }

    @wire(getAccounts, { searchKey: '$searchKey' }) accounts;
}
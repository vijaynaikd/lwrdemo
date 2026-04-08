import { LightningElement, wire } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import NAME_CHANNEL from '@salesforce/messageChannel/NameMessageChannel__c';

export default class Publisher extends LightningElement {
    name = '';

    @wire(MessageContext)
    messageContext;

    handleChange(event) {
        this.name = event.target.value;
    }

    sendMessage() {
        debugger;
        const payload = {
            name: this.name
        };

        publish(this.messageContext, NAME_CHANNEL, payload);
    }
}
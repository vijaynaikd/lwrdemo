import { LightningElement, wire } from 'lwc';
import { subscribe, MessageContext } from 'lightning/messageService';
import NAME_CHANNEL from '@salesforce/messageChannel/NameMessageChannel__c';

export default class Subscriber extends LightningElement {
    receivedName = '';
    subscription = null;

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        this.subscribeToMessage();
    }

    subscribeToMessage() {
        debugger;
        if (!this.subscription) {
            this.subscription = subscribe(
                this.messageContext,
                NAME_CHANNEL,
                (message) => {
                    debugger;
                    this.receivedName = message.name;
                }
            );
        }
    }
}
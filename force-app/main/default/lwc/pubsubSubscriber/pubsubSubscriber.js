import { LightningElement, wire } from 'lwc';
import { registerListener, unregisterListener } from 'c/pubsub';
import { CurrentPageReference } from 'lightning/navigation';

export default class PubsubSubscriber extends LightningElement {
    @wire(CurrentPageReference) pageRef;   
    message = '';

    connectedCallback() {
        registerListener('sampleEvent', this.handleEvent, this);
    }

    disconnectedCallback() {
        unregisterListener('sampleEvent', this.handleEvent, this);
    }

    handleEvent(payload) {
        debugger;
        let temp = payload.data;
        this.message = '*******'+ temp.slice(-4);
    }
}
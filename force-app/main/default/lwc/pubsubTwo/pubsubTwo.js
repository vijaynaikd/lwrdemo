import { LightningElement, wire } from 'lwc';
import { registerListener, unregisterListener } from 'c/pubsub';
import { CurrentPageReference } from 'lightning/navigation';
//subscriber
export default class PubsubTwo extends LightningElement {
    @wire(CurrentPageReference) pageRef;    
    
    message = '';

    connectedCallback() {
        debugger;
        registerListener('sampleEvent', this.handleEvent, this);
    }

    handleEvent(payload) {
        debugger;
        this.message = payload.data;
    }
}
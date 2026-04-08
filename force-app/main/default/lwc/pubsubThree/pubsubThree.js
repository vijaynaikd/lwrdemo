import { LightningElement, wire } from 'lwc';
import { registerListener, unregisterListener } from 'c/pubsub';
import { CurrentPageReference } from 'lightning/navigation';

export default class PubsubThree extends LightningElement {
    @wire(CurrentPageReference) pageRef;   
    message = '';

    connectedCallback() {
        registerListener('sampleEvent', this.handleEvent, this);
    }

    disconnectedCallback() {
        unregisterListener('sampleEvent', this.handleEvent, this);
    }

    handleEvent(abc) {
        debugger;
        let temp = abc.data;
        this.message = '*******'+ temp.slice(-4);
    }
}
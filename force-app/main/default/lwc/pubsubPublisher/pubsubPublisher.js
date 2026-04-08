import { LightningElement, wire } from 'lwc';
import { CurrentPageReference } from 'lightning/navigation';
import { fireEvent } from 'c/pubsub';

export default class PubsubPublisher extends LightningElement {
    @wire(CurrentPageReference) pageRef;

    message = '';

    handleInputChange(event) {
        this.message = event.target.value;
    }

    publishMessage() {
        debugger;
        fireEvent(this.pageRef, 'sampleEvent', { data: this.message });
    }
}
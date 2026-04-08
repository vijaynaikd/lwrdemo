import { LightningElement } from 'lwc';

export default class ParentOne extends LightningElement {
    initialCounterValue = 0;
    counter = 0;

    handleInitialValueChange(event) {
        this.initialCounterValue = parseInt(event.target.value, 10);
    }

    increment() {
        debugger;
        const childComponent = this.template.querySelector('c-child-one');
        if (childComponent) {
            childComponent.increment();
        }
    }

    hanldeSetInitialValue(event){
        debugger;
        this.counter = event.detail.value;
    }

    handleIncrement() {
        debugger;
        // Increment the counter when the 'increment' event is received
        this.counter += 1;
    }
}
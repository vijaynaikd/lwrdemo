import { LightningElement, api } from 'lwc';

export default class ChildOne extends LightningElement {
    @api counter;
    initialCounterValue = 0;

    @api
    increment() {
        debugger;
        this.counter++;
    }

    handleInitialValueChange(event) {
        this.initialCounterValue = parseInt(event.target.value, 10);
    }

    setInitialValue() {
        debugger;
        this.dispatchEvent(new CustomEvent('setinitialvalue', {
            detail: { value: this.initialCounterValue }
        }));
    }

    handleClick() {
        debugger;
        // Dispatch a custom event named 'increment' without any additional data
        this.dispatchEvent(new CustomEvent('increment'));
    }
}
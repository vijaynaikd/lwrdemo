import { LightningElement } from 'lwc';

export default class ChildDemo extends LightningElement {
    fireEvent1() {
        debugger;
        this.dispatchEvent(new CustomEvent('event1', { 
            bubbles: false, 
            composed: false, 
            detail: { message: 'Hello from event1', value: 1 } 
        }));
    }
    
    fireEvent2() {
        debugger;
        this.dispatchEvent(new CustomEvent('event2', { 
            bubbles: true, 
            composed: false, 
            detail: { message: 'Hello from event2', value: 2 } 
        }));
    }
    
    fireEvent3() {
        debugger;
        this.dispatchEvent(new CustomEvent('event3', { 
            bubbles: false, 
            composed: true, 
            detail: { message: 'Hello from event3', value: 3 } 
        }));
    }
    
    fireEvent4() {
        debugger;
        this.dispatchEvent(new CustomEvent('event4', { 
            bubbles: true, 
            composed: true, 
            detail: { message: 'Hello from event4', value: 4 } 
        }));
    }
}
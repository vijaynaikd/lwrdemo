import { LightningElement } from 'lwc';

export default class LifeCycleDemoChild extends LightningElement {
    inputValue = '';
    isComponentRendered = false;
    constructor() {
        super();
        debugger;
        console.log('Child Constructor Triggered')
        console.log('Child Constructor Completed');
    }

    connectedCallback() {
        debugger;
        console.log('Child ConnectedCallback Triggered');
        console.log('Child ConnectedCallback Completed');
    }

    renderedCallback() {
        if(this.isComponentRendered){
            return;
        }
        debugger;
        console.log('Child RenderedCallback Triggered');
        console.log('Child RenderedCallback Completed');
        this.isComponentRendered = true;
    }

    disconnectedCallback() {
        debugger;
        console.log('Child DisconnectedCallback Triggered');
        console.log('Child DisconnectedCallback Completed');
    }

    handleInputChange(event) {
        this.inputValue = event.target.value;
        console.log(`Parent Input Value Changed: ${this.inputValue}`);
    }
}
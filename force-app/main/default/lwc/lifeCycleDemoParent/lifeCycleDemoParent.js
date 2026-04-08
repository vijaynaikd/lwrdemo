import { LightningElement } from 'lwc';

export default class LifeCycleDemoParent extends LightningElement {
    isChildVisible = true;

    handleCheckboxChange(event) {
        this.isChildVisible = event.target.checked;
        console.log(`Child Component Visibility: ${this.isChildVisible}`);
    }
    
    constructor() {
        super();
        debugger;
        console.log('Parent Constructor Triggered');
        console.log('Parent Constructor Completed');
    }

    connectedCallback() {
        debugger;
        console.log('Parent ConnectedCallback Triggered');
        console.log('Parent ConnectedCallback Completed');
    }

    renderedCallback() {
        debugger;
        console.log('Parent RenderedCallback Triggered');
        console.log('Parent RenderedCallback Completed');
    }

    disconnectedCallback() {
        debugger;
        console.log('Parent DisconnectedCallback Triggered');
        console.log('Parent DisconnectedCallback Completed');
    }
}
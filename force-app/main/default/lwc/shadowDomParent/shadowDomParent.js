import { LightningElement } from 'lwc';

export default class ShadowDomParent extends LightningElement {
    handleModifyChild(){
        debugger;
        const childComponent = this.template.querySelector('c-shadow-dom-child');

        if (childComponent) {
            // Try to modify an element inside the child
            const childParagraph = childComponent.querySelector('.child-text');

            if (childParagraph) {
                childParagraph.textContent = 'Modified by Parent!';
                childParagraph.style.color = 'red';
                childParagraph.style.fontSize = 'xx-large';
            } else {
                console.log('Shadow DOM is preventing direct access.');
            }
        }
    
    }
}
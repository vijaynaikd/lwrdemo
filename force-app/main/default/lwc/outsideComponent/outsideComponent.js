import { LightningElement } from 'lwc';

export default class OutsideComponent extends LightningElement {
    connectedCallback() {
        //LWC event listerners
        this.template.addEventListener('event1', (e) => {
            debugger;
            console.log('Outside Component received event1', e.detail)
        }); 
        this.template.addEventListener('event2', (e) => {
            debugger;
            console.log('Outside Component received event2', e.detail)
        });
        this.template.addEventListener('event3', (e) => {
            debugger;
            console.log('Outside Component received event2', e.detail)
        });
        this.template.addEventListener('event4', (e) => {
            debugger;
            console.log('Outside Component received event4', e.detail)
        });

        //Window event listerners
        window.addEventListener('event1', (e) => {
            debugger;
            console.log('Outside Component received event1 via window:', e.detail);
        });

        window.addEventListener('event2', (e) => {
            debugger;
            console.log('Outside Component received event2 via window:', e.detail);
        });

        window.addEventListener('event3', (e) => {
            debugger;
            console.log('Outside Component received event3 via window:', e.detail);
        });

        window.addEventListener('event4', (e) => {
            debugger;
            console.log('Outside Component received event4 via window:', e.detail);
        });
    }
}
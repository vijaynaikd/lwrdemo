import { LightningElement } from 'lwc';

export default class SidebarNav extends LightningElement {
    handleClick(){
        this.dispatchEvent(
            new CustomEvent('closemenu')
        );
    }
}
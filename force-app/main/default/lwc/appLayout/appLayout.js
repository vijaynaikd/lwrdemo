import { LightningElement } from 'lwc';

export default class AppLayout extends LightningElement {

    isOpen = false;

    get layoutClass(){
        return this.isOpen ? 'layout sidebar-open' : 'layout';
    }

    toggleMenu(){
        this.isOpen = !this.isOpen;
    }

    get sidebarClass(){
        return this.isOpen ? 'sidebar open' : 'sidebar';
    }
}
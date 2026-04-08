import { LightningElement } from 'lwc';

export default class Navbar extends LightningElement {
    expanded = true;

    toggle() {
        this.expanded = !this.expanded;
    }

    get sidebarClass() {
        return this.expanded ? 'sidebar expanded' : 'sidebar collapsed';
    }
    
    navigate(path) {
        const basePath = window.location.pathname.split('/')[1];
        window.location.href = `/${basePath}/${path}`;
    }

    goOverview() {
        this.navigate('');
    }

    goCourses() {
        this.navigate('course');
    }

    goProgress() {
        this.navigate('progress');
    }
}
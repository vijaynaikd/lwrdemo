import { LightningElement, api } from 'lwc';

export default class StudentCard extends LightningElement {
    @api name;
    @api course;
}
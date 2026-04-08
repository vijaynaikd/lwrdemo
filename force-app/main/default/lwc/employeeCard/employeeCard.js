import { LightningElement, api } from 'lwc';

export default class EmployeeCard extends LightningElement {
    @api name;
    @api role;
}
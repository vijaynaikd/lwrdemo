import { LightningElement, api } from 'lwc';

export default class CourseCard extends LightningElement {
    @api title;
    @api duration;
}
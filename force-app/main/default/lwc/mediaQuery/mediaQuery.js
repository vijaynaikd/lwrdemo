import { LightningElement } from 'lwc';
import studentImages1 from '@salesforce/resourceUrl/P1';
import studentImages2 from '@salesforce/resourceUrl/P2';
import studentImages3 from '@salesforce/resourceUrl/P3';

export default class MediaQuery extends LightningElement {
    students = [
        {
            id: 1,
            name: 'Rahul',
            course: 'Full Stack Developer',
            image: studentImages1
        },
        {
            id: 2,
            name: 'Anjali',
            course: 'Salesforce Developer',
            image: studentImages2
        },
        {
            id: 3,
            name: 'Kiran',
            course: 'MERN Stack',
            image: studentImages3
        }
    ];
}
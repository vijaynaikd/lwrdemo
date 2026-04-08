import { LightningElement } from 'lwc';

import studentComp from 'c/studentCard';
import employeeComp from 'c/employeeCard';
import courseComp from 'c/courseCard';

export default class DynamicComponent extends LightningElement {
    selectedComponent;

    // 👇 Declare all possible props
    name;
    course;
    role;
    title;
    duration;

    componentMap = {
        student: studentComp,
        employee: employeeComp,
        course: courseComp
    };

    options = [
        { label: 'Student', value: 'student' },
        { label: 'Employee', value: 'employee' },
        { label: 'Course', value: 'course' }
    ];

    connectedCallback() {
        this.loadComponent('student');
    }

    handleChange(event) {
        this.loadComponent(event.detail.value);
    }

    loadComponent(type) {
        this.selectedComponent = this.componentMap[type];

        // reset all values first
        this.name = null;
        this.course = null;
        this.role = null;
        this.title = null;
        this.duration = null;

        if (type === 'student') {
            this.name = 'Rahul';
            this.course = 'Full Stack';
        } else if (type === 'employee') {
            this.name = 'Anjali';
            this.role = 'Salesforce Developer';
        } else if (type === 'course') {
            this.title = 'MERN Stack';
            this.duration = '6 Months';
        }
    }
}
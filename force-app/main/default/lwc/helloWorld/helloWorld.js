import { LightningElement, track } from 'lwc';

export default class HelloWorld extends LightningElement {
    message = '';
    count = 0;
    @track tasks = ['Task 1', 'Task 2', 'Task 3'];
    creditCardInput = '';

    handleChange(event){
        this.message = event.target.value;
    }

    handleClick(){
        this.count++;
    }

    addTask(){
        debugger;
        this.tasks.push('Task ' + this.tasks.length);
    }

    handleInputChange(event) {
        this.creditCardInput = event.target.value;
    }
}
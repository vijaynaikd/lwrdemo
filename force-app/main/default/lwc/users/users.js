import { LightningElement } from 'lwc';

export default class Users extends LightningElement {
    users = [
        { id: '1', name: 'Vijay' },
        { id: '2', name: 'Rahul' },
        { id: '3', name: 'Anita' }
    ];

    navigateToUser(event) {
        debugger;

        const userId = event.currentTarget.dataset.id;

        // ✅ Extract base path dynamically
        const pathParts = window.location.pathname.split('/');
        const basePath = pathParts.length > 1 ? pathParts[1] : '';

        // ✅ Construct correct URL
        const url = basePath 
            ? `/${basePath}/userdetail?id=${userId}` 
            : `/userdetail?id=${userId}`;

        // ✅ Navigate
        window.location.href = url;
    }
}
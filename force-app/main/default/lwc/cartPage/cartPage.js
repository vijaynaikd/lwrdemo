import { LightningElement } from 'lwc';
import getCartItems from '@salesforce/apex/CartController.getCartItems';
import updateQuantity from '@salesforce/apex/CartController.updateQuantity';
import createOrder from '@salesforce/apex/OrderController.createOrder';

import chartjs from '@salesforce/resourceUrl/chartjs';
import { loadScript } from 'lightning/platformResourceLoader';

export default class CartPage extends LightningElement {

    cart = [];
    chart;
    chartLoaded = false;

    connectedCallback(){
        this.loadCart();
    }

    renderedCallback(){

        if(this.chartLoaded){
            return;
        }

        this.chartLoaded = true;

        loadScript(this, chartjs)
        .then(() => {
            this.renderChart();
        });
    }

    loadCart(){
        getCartItems()
        .then(result=>{
            this.cart = result.map(item => ({...item}));

            this.updateChart();
        })
        .catch(error=>{
            console.error(error);
        });
    }

    renderChart(){

        const canvas = this.template.querySelector('canvas');

        if(!canvas){
            return;
        }

        this.chart = new window.Chart(canvas, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Quantity',
                    data: [],
                    backgroundColor: '#0176d3'
                }]
            },
            options:{
                responsive:true,
                plugins:{
                    legend:{
                        display:false
                    }
                }
            }
        });

        this.updateChart();
    }

    updateChart(){

        if(!this.chart){
            return;
        }

        this.chart.data.labels =
            this.cart.map(i => i.Product__r.Name);

        this.chart.data.datasets[0].data =
            this.cart.map(i => i.Quantity__c);

        this.chart.update();
    }

    increase(event){

        const id = event.target.dataset.id;

        const updated = this.cart.map(item => {
            if(item.Id === id){
                return {
                    ...item,
                    Quantity__c: item.Quantity__c + 1
                };
            }
            return item;
        });

        this.cart = updated;
        this.updateChart();

        const item = this.cart.find(i => i.Id === id);

        updateQuantity({
            cartItemId:id,
            qty:item.Quantity__c
        });
    }

    decrease(event){

        const id = event.target.dataset.id;

        const updated = this.cart
        .map(item => {
            if(item.Id === id){
                return {
                    ...item,
                    Quantity__c: item.Quantity__c - 1
                };
            }
            return item;
        })
        .filter(item => item.Quantity__c > 0);

        this.cart = updated;
        this.updateChart();

        const item = this.cart.find(i => i.Id === id);

        updateQuantity({
            cartItemId:id,
            qty:item ? item.Quantity__c : 0
        });
    }

    placeOrder(){

        createOrder()
        .then(()=>{
            this.cart = [];
            this.updateChart();
        });
    }
}
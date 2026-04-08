import { LightningElement, api } from 'lwc';
import productImages from '@salesforce/resourceUrl/productImages';
import addToCart from '@salesforce/apex/CartController.addToCart';

export default class ProductCard extends LightningElement {

    @api product;

    showToast = false;

    get imageUrl(){
        return productImages + '/Images/' + this.product.Image_URL__c;
    }

    addToCart(){
        debugger;
        addToCart({ productId: this.product.Id })
        .then(()=>{
            this.showToast = true;

            setTimeout(()=>{
                this.showToast = false;
            },2000);
        })
        .catch(error=>{
            console.error(error);
        });

    }
}
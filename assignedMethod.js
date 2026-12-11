class Product {
    category = 'DEFAULT';

    constructor(title){
        this.title = title;
    }

    printInfo(){
        console.log(this.title, this.category);
    }
}
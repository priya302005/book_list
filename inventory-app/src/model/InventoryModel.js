class InventoryModel{
    constructor(){
        this.items=JSON.parse(localStorage.getItem('inventory'))||[];
    }
    save(){
        localStorage.setItem('inventory',JSON.stringify(this.items));
    }
    getall(){
        return this.items;
    }
    add(item){
        this.items.push(item);
    }
    update(id,newitem){
        this.items=this.items.map(i=>i.id===id ? {...id,...newitem} :i);
        this.save();

    }
    delete(id){
        this.items = this.items.filter(i=>i.id!==id);
        this.save();
    }
}
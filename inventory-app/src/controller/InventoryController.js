class InventoryController{
    constructor(model,view){
        this.model=model;
        this.view=view;
        this.init();
    }
    init(){
        this.view.render(this.model.getall());
    }
    addItem(item){
        const newItem={id:Date.now().toString(),...item};
        this.model.add(newItem);
        const allItems=this.model.getall();
        this.view.render(allItems);
        this.view.showAlert('Item added successfully');
    }
    updateItem(id,newItem){
        this.model.update(id,newData);
  const allItems=this.model.getall();
        this.view.render(allItems);
        this.view.showAlert('Item added successfully');    }
}
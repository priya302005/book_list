class InventoryView{
    render(items){
        const container=document.getElementById('inventory-list');
        container.innerHTML=items.map(
            i=><div class="card">
                <h3>${i.name}</h3>
                <p>Quantity:${i.quantity}|price:${i.price}</p>
                ${i.quantity<5 ? '<p class="alert"> LowStock</p>':''} 
                <button onclick="controller.editItem('${i.id}')">Edit</button>
                <button onclick="controller.deleteItem('${i.id}')">Delete</button>
            </div>
        ).join('');
    }
        showAlert(msg){
            alert(msg);
        }
    
}
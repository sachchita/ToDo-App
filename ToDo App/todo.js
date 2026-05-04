 let todoList = [
  {
    item:'Buy Milk',
    dueDate: '29/04/2026'
  },
  {
    item : 'Goto school',
    dueDate: '29/04/2026'
  }
 ];
  displayItems();
function addTodo(){
  let inputElement = document.querySelector('#todo-input');
  let dateElement = document.querySelector('#todo-date');
  let todoItem = inputElement.value;
  let todoDate = dateElement.value;

  todoList.push({item: todoItem, dueDate: todoDate});
  inputElement.value = '';
  dateElement.value = '';

  displayItems();
}
function displayItems(){
   let containerElements = document.querySelector('.todo-container');
   let newHtml = '';

   for(let i =0;i<todoList.length; i++){   
    let {item,dueDate} = todoList[i];
    newHtml +=`
 
    <span>${item}</span>
     <span>${dueDate}</span>
    <button class="btn-delete" onclick="todoList.splice(${i},1);
    displayItems();"
    >Delete</button>

    `;
   }
   containerElements.innerHTML = newHtml;
}
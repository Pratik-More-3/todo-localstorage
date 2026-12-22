const cl = console.log;
// Select HTML Elements
const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItemControl');
const todosContainer = document.getElementById('todosContainer');
const iscompletedControl = document.getElementById('iscompletedControl');
const addTodoBtn = document.getElementById('addTodoBtn');
const updateTodoBtn = document.getElementById('updateTodoBtn');
const addTaskTitle = document.getElementById('addTaskTitle');
let todosArr = [];
if (localStorage.getItem('todosArr')) {
    todosArr = JSON.parse(localStorage.getItem('todosArr'));
} else {
    todosArr = [
        { todoItem: 'Js', todoId: '123',  },
        { todoItem: 'Ts', todoId: '124'}
    ];
    localStorage.setItem('todosArr', JSON.stringify(todosArr));
}
// Create List
function createList(arr) {
    let result = '';
    arr.forEach(ele => {
        result += `
            <li class="list-group-item d-flex justify-content-between" id="${ele.todoId}">
                <strong>${ele.todoItem}</strong>
                <div>
                    <button class="btn btn-sm btn-outline-info" onclick="onEdit(this)">Edit</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="onDelete(this)">Remove</button>
                </div>
            </li>
        `;
    });
    todosContainer.innerHTML = result;
}
createList(todosArr);
// Add Todo
function onTodoAdd(eve) {
    eve.preventDefault();
    if (todoItemControl.value.trim() === '') {
        Swal.fire('Please enter a Todo');
        return;
    }
    let todoObj = {
        todoItem: todoItemControl.value,
        todoId: crypto.randomUUID()
    };
    todosArr.unshift(todoObj);
    localStorage.setItem('todosArr', JSON.stringify(todosArr));
    todoForm.reset();




    let li = document.createElement('li');
    li.classList.add('list-group-item', 'd-flex', 'justify-content-between');
    li.id = todoObj.todoId;
    li.innerHTML = `
        <strong>${todoObj.todoItem}</strong>
        <div>
            <button class="btn btn-sm btn-outline-info" onclick="onEdit(this)">Edit</button>
            <button class="btn btn-sm btn-outline-danger" onclick="onDelete(this)">Remove</button>
        </div>
    `;


    todosContainer.prepend(li);
    Swal.fire({
        title: 'New todo item created successfully!',
        timer: 3000
    });

    
}
// Delete Todo
function onDelete(ele) {
    let Remove_Id = ele.closest('li').id;
    Swal.fire({
        title: `Do you want to remove the todo with id ${Remove_Id}?`,
        showDenyButton: true,
        confirmButtonText: 'Confirm',
        denyButtonText: "Don't remove"
    }).then(result => {
        if (result.isConfirmed) {
            let removeIndex = todosArr.findIndex(t => t.todoId === Remove_Id);
            if (removeIndex === -1) return;
            todosArr.splice(removeIndex, 1);
            localStorage.setItem('todosArr', JSON.stringify(todosArr));
            ele.closest('li').remove();
            Swal.fire({
                title: 'Todo removed successfully!',
                icon: 'success',
                timer: 3000
            });
        }
    });
}
// Edit Todo
function onEdit(ele) {
    let Edit_Id = ele.closest('li').id;
    localStorage.setItem('Edit_Id', Edit_Id);
    let Edit_Obj = todosArr.find(t => t.todoId === Edit_Id);
    if (!Edit_Obj) return;
    todoItemControl.value = Edit_Obj.todoItem;
    addTodoBtn.classList.add('d-none');
    updateTodoBtn.classList.remove('d-none');
    addTaskTitle.innerText = 'Edit Item';
}
// Update Todo
function onTodoUpdate() {
    let Updated_Id = localStorage.getItem('Edit_Id');
    if (todoItemControl.value.trim() === '') {
        Swal.fire('Please enter a Todo');
        return;
    }
    let getIndex = todosArr.findIndex(t => t.todoId === Updated_Id);
    if (getIndex === -1) return;
    let Updated_Obj = {
        todoItem: todoItemControl.value,
        todoId: Updated_Id
    };
    todosArr[getIndex] = Updated_Obj;
    localStorage.setItem('todosArr', JSON.stringify(todosArr));
    todoForm.reset();
    updateTodoBtn.classList.add('d-none');
    addTodoBtn.classList.remove('d-none');
    addTaskTitle.innerText = 'Add a Task';
    let li = document.getElementById(Updated_Id);
    li.firstElementChild.innerText = Updated_Obj.todoItem;
    localStorage.removeItem('Edit_Id');
    Swal.fire({
        title: 'Todo updated successfully!',
        icon: 'success',
        timer: 3000
    });
}
// Event Listeners
todoForm.addEventListener('submit', onTodoAdd);
updateTodoBtn.addEventListener('click', onTodoUpdate);

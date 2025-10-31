// Array to store to-do items
var todos = [];
// fumction to add a new to do 
function addTodo(title) {
    var newTodo = {
        id: todos.length + 1,
        title: title,
        completed: false
    };
    todos.push(newTodo);
    console.log('✅ added : "${title}"');
}
// function to remove to do by ID
function removeTodo(id) {
    todos = todos.filter(function (todo) { return todo.id !== id; });
    console.log('❌ Removed todo with id ${id}');
}
// function to display all to dos
function displayTodos() {
    console.log('📝 To-Do List:');
    todos.forEach(function (todo) {
        console.log('${todo.id}. ${todo.titel} [${todo.completed ? "✔" :"✗"}]');
    });
}
//Test the functions 
addTodo('Learn Typersctipt');
addTodo('clean the house');
addTodo('read a book');
displayTodos();
removeTodo(2);
displayTodos();

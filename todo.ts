interface Todo{
    id : number;
    title : string;
    completed : boolean;
}

// Array to store to-do items
let todos: Todo[] = [];

// fumction to add a new to do 
function addTodo(title: string): void {
    const newTodo: Todo = {
        id : todos.length +1 , 
        title : title,
        completed : false
    };
    todos.push(newTodo);
    console.log('✅ added : "${title}"');
}

// function to remove to do by ID
function removeTodo(id:number): void {
    todos = todos.filter(todo => todo.id !== id);
    console.log('❌ Removed todo with id ${id}');
}

// function to display all to dos
function displayTodos(): void {
    console.log('📝 To-Do List:');
    todos.forEach(todo=> {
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
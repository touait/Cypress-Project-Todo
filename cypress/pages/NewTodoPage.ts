import TodoApi from "../api/TodoApi";

export default class NewTodoPage {
    

get newTodoInput(){
    return '[data-testid="new-todo"]' ;
}    
get newTodoSubmit(){
    return '[data-testid="submit-newTask"]' ;
} 
load(){
    cy.visit('/todo/new');
}
addTodo(task: string){
    cy.get(this.newTodoInput).type(task);
    cy.get(this.newTodoSubmit).click();
}

addTodoUsingAPI(user){
    return  new TodoApi().addTodo(user);
}


}
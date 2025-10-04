export default class TodoPage {

    private get WelcomeMessage(){
        return '[data-testid="welcome"]' ;
    }
    private get deleteButton(){
        return '[data-testid="delete"]' ;
    }
    private get NoTodosMessage(){
        return '[data-testid="no-todos"]';
    }
    private get todoItem(){
        return '[data-testid="todo-item"]' ;
    }


    load(){
      cy.visit('/todo');  
    }
    getWelcomeMessage(){
        return cy.get(this.WelcomeMessage);
    }
    deleteTodo(){
        return cy.get(this.deleteButton).click();
    }
    getNoTodosMessage(){
        return cy.get(this.NoTodosMessage);
    }
    getTodoItem (){
        return  cy.get(this.todoItem);
    }


}
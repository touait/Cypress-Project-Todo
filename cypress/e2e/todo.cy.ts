import User from "../models/User";
import NewTodoPage from "../pages/NewTodoPage";
import RegisterPage from "../pages/RegisterPage";
import TodoPage from "../pages/TodoPage";


describe("Todo Test cases", ()=>{
 let user : User
 let registerPage : RegisterPage
 let newTodoPage: NewTodoPage
 let todoPage : TodoPage

 beforeEach(()=>{
    user = new User()
    registerPage = new RegisterPage()
   registerPage.registerUsingAPI(user)   
   newTodoPage = new NewTodoPage()
    todoPage = new TodoPage();
 });

 it("should be able to add a todo", ()=>{
    
    //cypress keep kookies and make us to run the rest  of code
   newTodoPage.load();
   newTodoPage.addTodo("Learn Cypress");
   todoPage.getTodoItem().should('contain.text','Learn Cypress');
 });



 it("should be able to delete a todo", () => {
    newTodoPage.addTodoUsingAPI(user);  
    todoPage.load();
    todoPage.deleteTodo();
    todoPage.getNoTodosMessage().should('be.visible');


 });

});

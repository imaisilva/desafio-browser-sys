export default class Browser {
    constructor() {
        this.currentPage = "home";
        this.backStack = [];
        this.forwardStack = [];
    }
        getCurrentPage(){
            return this.currentPage;
        }

        access (url) {
            this.backStack.push(this.currentPage);
            this.currentPage = url;
            this.forwardStack = [];
        }

        back() {
            if(this.backStack.length === 0){
                throw new Error("Error: Back error"); 
            }
            this.forwardStack.push(this.currentPage);
            let prev = this.backStack[this.backStack.length - 1];
            this.currentPage = prev;
            this.backStack.length --;
        }

        forward() {
            if(this.forwardStack.length === 0){
                throw new Error("Error: Forward error");
            }
            this.backStack.push(this.currentPage);
            let next = this.forwardStack[this.forwardStack.length - 1];
            this.currentPage = next;
            this.forwardStack.length --;        
        }
};

function testNavigation (browser, commands) {
    for(let command of commands){
        if(command === "get-current"){
            console.log(browser.getCurrentPage());
        }
        else if(command.startsWith("access")){
            const [, url] = command.split(",");
            browser.access(url);
        }
        else if(command === "back") {
            try {
                browser.back();
            }
            catch (error) {
                console.log(error.message);
            }        
        }
        else if(command === "forward") {
            try {
                browser.forward();
            }
            catch (error) {
                console.log(error.message);
            } 
        }
    }
}

const browser = new Browser();
const commands = [
    "access,https://amazon.com", 
    "access,https://cnn.com", 
    "access,https://gmail.com", 
    "access,https://outlook.com", 
    "get-current", 
    "back", 
    "back", 
    "back", 
    "get-current", 
    "forward", 
    "forward", 
    "get-current", 
    "access,https://devsuperior.com.br", 
    "back", 
    "forward", 
    "get-current", 
    "forward" 
];

testNavigation(browser, commands);

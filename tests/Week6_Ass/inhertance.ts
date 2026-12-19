//Step 1: Implement the `WebComponent` Base Class
// Define a class `WebComponent` with:
//  - A constructor that initializes a `selector` property.
//  - A `click()` method that prints a console message simulating a click.
//  - A `focus()` method that prints a console message simulating focusing on the component.


class WebComponent {
    selector:string;
    constructor () {
        this.selector = 'ahdk'
    }

    click(){
        console.log("simulating a click");
    }

    focus(){
        console.log("simulating a focus");
    }

}

// Step 2: Implement the `Button` Derived Class
// Define a class `Button` that extends `WebComponent`.
// - Override the `click()` method to include an additional message specific to buttons/

class Button extends WebComponent {
    click(){
        console.log("Specific Button")
    }
}

// Step 3: Implement the `TextInput` Derived Class
// Define a class `TextInput` that extends `WebComponent` with:
//  - A property `value` initialized to an empty string.
//  - An `enterText(text: string)` method that sets `value` and prints a message simulating text entry.

class TextInput extends WebComponent{
    value:string = "";

    enterText(text:string):void {
        this.value = "Jai";
        console.log('Print the text "${this.value}" "${this.selector}"');
    }
}

// Step 4: Testing the Components
// Define a function testComponents to demonstrate the usage of the classes
// - Instantiate the `Button` and `TextInput` classes with example selectors.
//  - Use the instances to simulate clicking the button and entering text into the text input.

function testComponents():void{
   const loginButton = new Button("Button CSs");
   const TextMessage = new TextInput("adfjasdf");
    
   loginButton.click();
   TextMessage.enterText("Validating the message");
    

}

testComponents()
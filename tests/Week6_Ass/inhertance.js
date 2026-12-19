//Step 1: Implement the `WebComponent` Base Class
// Define a class `WebComponent` with:
//  - A constructor that initializes a `selector` property.
//  - A `click()` method that prints a console message simulating a click.
//  - A `focus()` method that prints a console message simulating focusing on the component.
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var WebComponent = /** @class */ (function () {
    function WebComponent() {
        this.selector = 'ahdk';
    }
    WebComponent.prototype.click = function () {
        console.log("simulating a click");
    };
    WebComponent.prototype.focus = function () {
        console.log("simulating a focus");
    };
    return WebComponent;
}());
// Step 2: Implement the `Button` Derived Class
// Define a class `Button` that extends `WebComponent`.
// - Override the `click()` method to include an additional message specific to buttons/
var Button = /** @class */ (function (_super) {
    __extends(Button, _super);
    function Button() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Button.prototype.click = function () {
        console.log("Specific Button");
    };
    return Button;
}(WebComponent));
// Step 3: Implement the `TextInput` Derived Class
// Define a class `TextInput` that extends `WebComponent` with:
//  - A property `value` initialized to an empty string.
//  - An `enterText(text: string)` method that sets `value` and prints a message simulating text entry.
var TextInput = /** @class */ (function (_super) {
    __extends(TextInput, _super);
    function TextInput() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.value = "";
        return _this;
    }
    TextInput.prototype.enterText = function (text) {
        this.value = "Jai";
        console.log('Print the text "${this.value}" "${this.selector}"');
    };
    return TextInput;
}(WebComponent));
// Step 4: Testing the Components
// Define a function testComponents to demonstrate the usage of the classes
// - Instantiate the `Button` and `TextInput` classes with example selectors.
//  - Use the instances to simulate clicking the button and entering text into the text input.
function testComponents() {
    var loginButton = new Button("Button CSs");
    var TextMessage = new TextInput("Validationg the message");
    loginButton.click;
    TextMessage.selector;
}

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
// ClassRoom Activity 1 :
// ---------------------
// Parent file
// Create class Browser
// Create 2 methods browserType(),browserVersion()
var Brower = /** @class */ (function () {
    function Brower() {
    }
    Brower.prototype.browserType = function () {
        console.log("Chrome");
    };
    Brower.prototype.browserVersion = function () {
        console.log("161.0.0.1");
    };
    return Brower;
}());
// 1st Child file
// Create class Chrome 
// Create 1 method launchBrowser
// Create object for Chrome
var chrome = /** @class */ (function (_super) {
    __extends(chrome, _super);
    function chrome() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    chrome.prototype.launchBrowser = function () {
        console.log("Browser Launched");
    };
    return chrome;
}(Brower));
var obj = new chrome();
obj.browserType();
obj.browserVersion();
obj.launchBrowser();
// 2nd Child file
// Create class Edge
// Create 1 method launchBrowser
// Create object for Edge
var Edge = /** @class */ (function (_super) {
    __extends(Edge, _super);
    function Edge() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Edge.prototype.launchBrowser = function () {
        console.log("Edge Browser Launched");
    };
    return Edge;
}(Brower));
var obj1 = new Edge();
obj1.browserType;
obj1.browserVersion;
obj1.launchBrowser;

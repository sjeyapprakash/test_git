// ClassRoom Activity 1 :
// ---------------------
// Parent file
// Create class Browser
// Create 2 methods browserType(),browserVersion()
class Brower {
    browserType(){
        console.log("Chrome")
    }
    browserVersion(){
        console.log("161.0.0.1")
    }
}
// 1st Child file
// Create class Chrome 
// Create 1 method launchBrowser
// Create object for Chrome
class chrome extends Brower {
    launchBrowser(){
        console.log("Browser Launched");
    }
}

const obj = new chrome ();
obj.browserType();
obj.browserVersion();
obj.launchBrowser();


// 2nd Child file
// Create class Edge
// Create 1 method launchBrowser
// Create object for Edge

class Edge extends Brower {
    launchBrowser(){
        console.log("Edge Browser Launched")
    }

}

const obj1 = new Edge();
obj1.browserType();
obj1.browserVersion();
obj1.launchBrowser();




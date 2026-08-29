the reason for type="module" is because of the imports are of the ES module type the browser doesnt parse it as a normal JS file so we include it to make the module constant so we load script.js as a constant

to export a function we put export keyword at the start of the function
to import a function we put import {funcName} from "srcPath";
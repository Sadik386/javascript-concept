console.log('This is a callback hell example');
console.log('Starting callback hell...');

setTimeout(() => {
    console.log('First callback executed');
}, 5000);

setTimeout(() => {
    console.log("I am inside settimeout");
}, 3000);

setTimeout(() => {
    console.log("I am inside settimeout 2");
}, 0);

console.log("The End");

const fn = () => {
    console.log('Callback function executed');
};
const useCallback = (arg, fn) => {
    console.log('Using callback with argument:', arg)
    fn();
}

useCallback('Hello', fn);

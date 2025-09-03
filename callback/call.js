console.log("Event handler script loaded");
console.log("Event handler script loaded");
const a = () => {
  console.log("Arrow function executed");
};
a();

const b = (c,a) => {
  console.log(c);
  a()
}
  b("Hello from b", a);
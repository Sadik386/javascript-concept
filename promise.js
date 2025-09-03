console.log('This is a promise example');
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const success = false; // Simulate success or failure
    if (success) {
      resolve('Promise resolved successfully!');
    } else {
      reject('Promise rejected!');
    }
  }, 2000);
});
myPromise
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.error("Error:", error   );
  })
  .finally(() => {
    console.log('Promise handling complete.');
  });
// async function getData() {
//     // Simulate getting data from a server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455)
//         }, 3500);
//     })
// }

// settle means resolve or reject
// resolve means promise has settled successfully
// reject means promise has not settled successfully

async function getData() {
    // Simulate getting data from a server
    // let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')

    let x = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                body: JSON.stringify({
                    title: 'foo',
                    body: 'bar',
                    userId: 5,
                }),
                headers: {
                    'Content-type': 'application/json; charset=UTF-8',
                },
            })
    let data = await x.json() 
    return data
}

async function main(){
    console.log("Loading modules")

    console.log("Do something else")

    console.log("Load data")

    let data = await getData()

    console.log(data)

    console.log("process data")

    console.log("task 2")

}

main()

//  console.log('This is an async example');
//  async function getData() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const success = true; // Simulate success or failure
//             if (success) {
//                 resolve('Data retrieved successfully!');
//             } else {
//                 reject('Failed to retrieve data!');
//             }
//         }, 2000);
//     });

    
// }
// async function main() {
//     console.log("Start main function")
//     console.log("Loading modules")

//     console.log("Do something else")

//     console.log("Load data")

//     let data =  await getData()

//     console.log(data)

//     console.log("process data")

//     console.log("task 2")
// }
// main()
//     getData().then((data) => {
//         console.log("Data:", data);
//     }) 

// let x = fetch('https://jsonplaceholder.typicode.com/posts')
//       .then(response => response.json())
//       .then(json => console.log(json))

//       console.log(x)




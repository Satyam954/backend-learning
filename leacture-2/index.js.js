console.log("hii")

// console.log(global)
// console.log(process.version); // node version
// console.log(process.pid);  // process id
// console.log(process.platform);  // for window --> winn 32 ,macOs -> darwin , Linus -> linux
// console.log(process.uptime());  //second since it start ,process start
// console.log(process.arch);

// setTimeout(() => {
//    console.log(process.uptime()) 
// }, 2000);

// console.log(process.argv)

// let num1 = Number(process.argv[2])
// let num2 = Number(process.argv[3])

// console.log(num1+num2);


2.30
let DB_USERNAME = process.env.DB_USERNAME
let DB_PASSWORD = process.env.DB_PASSWORD
//  DB_USERNAME=db DB_PASSWORD=pass node app.js 
console.log(DB_USERNAME);


console.log(DB_PASSWORD);


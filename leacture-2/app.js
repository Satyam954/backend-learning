
// these all are modules
const fs = require("node:fs");  //commonJS tarika to load moudle in a file

const fsP = require("node:fs/promises"); // only promised based  //mostly used
const path = require("node:path")

const os = require("node:os");
const { url } = require("node:inspector");

// console.log("1");

//syncronous
// fs.writeFileSync("hello.txt","Hello i am satyam Dubey")
// console.log("Data write ho gya");

// callback-based asyncronous
// fs.writeFile("hello.txt" ,"This is callback asyncronous method" ,(err)=>{
//     if (err) {
//         console.log("eror a gya")
//     } else{
//         console.log("kam  ho gya");
//     }
// })




// promises based asyncronous

async function writeFile(data = "this is a promised method") {
    try {
        await fsP.writeFile("hello.txt", data)
        console.log("Data ho gya write");
    } catch (error) {
        console.log(error);
    }
}

// writeFile(`satyam bhiayaa
//      ho gya
//      incersion`)
// console.log("2");


async function readFile(params) {
    try {
        const data = await fsP.readFile("hello.txt", "utf8")
        console.log(data);
    } catch (err) {
        console.log(err);
    }
}

// readFile()


let students = {
    name: "Dhruv",
    age: 19,
    gender: "male"
}


async function writeJson() {
    try {
        await fsP.writeFile("student.json", JSON.stringify(students, null, 2))
    } catch (error) {
        console.log(error.message);
    }
}

// writeJson()

async function readJson() {
    try {
        let data = await fsP.readFile("student.json", "utf8")
        console.log(JSON.parse(data));
    } catch (error) {
        console.log(error.message);
    }
}

// readJson()

async function append() {
    try {
        // await fsP.appendFile("student.json", JSON.stringify(students, null, 2))
        await fsP.appendFile("hello.txt", "hey bhaiya ji\n ")
    } catch (error) {
        console.log(error.message);
    }
}

// append()

async function deleteFile(path) {
    try {
        await fsP.unlink(path)
    } catch (error) {
        console.log(error.message);
    }
}

// deleteFile("student.json")

async function createFolder(params) {
    try {
        // await fsP.mkdir("satyam/images",{
        //     recursive:true
        // })
        await fsP.writeFile("satyam/images/img.png", "photo")
    } catch (error) {
        console.log(error.message)
    }
}

// createFolder()

async function readFolder(params) {
    try {
        // const data = await fsP.readdir("G:/PW development/Backend/leacture-2/satyam",{recursive:true})
        const data = await fsP.readdir(__dirname)
        // const data = await fsP.rename("satyam.json","user.json")  for renaame  file name
        console.log(data);
    } catch (error) {
        console.log(error.message);

    }
}


// readFolder()


// console.log(__dirname);
// console.log(__filename)


// hw rm,rmdir,copy



async function readUsers(params) {
    try {
        // let data = await fsP.readFile("data/user.json", "utf8")  
        let data = await fsP.readFile(path.join("data", "user.json"), "utf8") // for change in /\in systems we use this 
        console.log(data);
    } catch (err) {
        console.log(err.message);
    }
}

// readUsers()
// console.log(path.join("data", "user.json"));
// console.log(path.resolve("data", "user.json"));

// console.log(path.basename("satyam/images"));
// console.log(path.extname("satyam/images/img.png"));
// console.log(path.parse("satyam/images/img.png"));


// os module

// console.log(os.arch());
// console.log(os.availableParallelism())

// console.log(os.cpus().length)

// console.log(os.version())
// console.log(os.uptime());
// console.log(os.platform())
// console.log(os.totalmem())
// console.log(os.freemem())
// console.log(os.release())
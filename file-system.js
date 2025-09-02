// const fs = require("fs").promises;

// const getStats = async (path) => {
//   try {
//     // Pass in the file path
//     const stats = await fs.stat(path);
//     console.log(`isFile: ${stats.isFile()}`);
//     console.log(`isDirectory: ${stats.isDirectory()}`);
//     // console.log(stats);
//   } catch (error) {
//     console.error(error);
//   }
// };

// getStats("./test.txt");

const fs = require("fs").promises;

// Write your solution here

fs.writeFile("./test.txt", "hello world"); // Writing "hello world" to the file

const readFile = async (path) => {
  try {
    const contents = await fs.readFile(path, "utf8");
    console.log(contents);
  } catch (error) {
    console.error(error);
  }
};

readFile("./test.txt");

import { search } from "./lib/decisions.js";
const result=search(process.argv.slice(2).join(" ") || "export");
console.log(JSON.stringify(result,null,2));
if(!result.ok) process.exitCode=1;

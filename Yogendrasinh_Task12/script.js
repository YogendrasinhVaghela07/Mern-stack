import { interest as A } from "./utility.js";
let n=1,p=38000,r=0.1,t=3;
let Amount=A(n,p,r,t);
let ci=Amount-p;
console.log(ci);

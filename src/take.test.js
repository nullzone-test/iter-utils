const a=require("assert");function take(r,n){if(!Array.isArray(r))return[];return r.slice(0,n)}a.deepStrictEqual(take([1,2,3],2),[1,2]);a.deepStrictEqual(take(null,2),[]);console.log("passed");// op5

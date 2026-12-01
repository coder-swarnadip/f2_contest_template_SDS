/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log

  arr.map((e)=>{
    if(e.profession === "developer"){
      console.log(e)
    }
  })

}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach((e)=>{
    if(e.profession === "developer"){
      console.log(e)
    }
  })
}

function addData() {
  //Write your code here, just console.log
  arr.push({id:4, name:"susan", age:"20", profession:"intern"});
  console.log(arr);

}

function removeAdmin() {
  //Write your code here, just console.log
  let newArr= arr.filter((e)=>{
   return e.profession !== "admin"
  })
  console.log(newArr);
}

function concatenateArray() {
  let arr2 = [
    { id: 5, name: "sam", age: "22", profession: "developer" },
    { id: 6, name: "lisa", age: "21", profession: "designer" },
    { id: 7, name: "mike", age: "23", profession: "manager" },
  ];

  let res= arr.concat(arr2);

  console.log(res);
  //Write your code here, just console.log

}

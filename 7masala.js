Array.prototype.myJoin = function (sep = ",") {
  let str = ""
  for (let i = 0; i < this.length; i++) {
    let val = this[i] === undefined || this[i] === null ? "" : this[i]
    str += i === 0 ? val : sep + val
  }
  return str
}

let arr = ["olma", "banan", "uzum"]
console.log(arr.myJoin(" - "))

Array.prototype.myIndexOf = function (el, from = 0) {
  let start = from < 0 ? Math.max(this.length + from, 0) : from
  for (let i = start; i < this.length; i++) {
    if (this[i] === el) return i
  }
  return -1
}

let arr = ["a", "b", "c", "b"]
console.log(arr.myIndexOf("b"))
console.log(arr.myIndexOf("z"))

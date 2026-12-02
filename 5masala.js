Array.prototype.myIncludes = function (el, from = 0) {
  let start = from < 0 ? Math.max(this.length + from, 0) : from
  for (let i = start; i < this.length; i++) {
    if (this[i] === el || (Number.isNaN(this[i]) && Number.isNaN(el))) {
      return true
    }
  }
  return false
}

let arr = [10, 20, 30]
console.log(arr.myIncludes(20))
console.log(arr.myIncludes(50))

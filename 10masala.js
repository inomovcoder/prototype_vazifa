Array.prototype.mySlice = function (start = 0, end = this.length) {
  let res = []
  let len = this.length
  let s = start < 0 ? Math.max(len + start, 0) : Math.min(start, len)
  let e = end < 0 ? Math.max(len + end, 0) : Math.min(end, len)
  for (let i = s; i < e; i++) {
    res[res.length] = this[i]
  }
  return res
}

let arr = [10, 20, 30, 40, 50]
console.log(arr.mySlice(1, 4))
console.log(arr.mySlice(-2))

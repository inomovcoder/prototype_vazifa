Array.prototype.myFilter = function (cb) {
  let res = []
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) {
      res[res.length] = this[i]
    }
  }
  return res
}

let arr = [1, 2, 3, 4, 5, 6]
let even = arr.myFilter((el) => el % 2 === 0)
console.log(even)

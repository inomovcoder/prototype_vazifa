Array.prototype.myMap = function (cb) {
  let res = []
  for (let i = 0; i < this.length; i++) {
    res[res.length] = cb(this[i], i, this)
  }
  return res
}

let arr = [1, 2, 3, 4]
let doubled = arr.myMap((el) => el * 2)
console.log(doubled)

Array.prototype.myFind = function (cb) {
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) {
      return this[i]
    }
  }
  return undefined
}

let arr = [5, 12, 8, 130, 44]
let found = arr.myFind((el) => el > 10)
console.log(found)

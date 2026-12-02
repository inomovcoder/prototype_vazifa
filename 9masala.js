Array.prototype.myConcat = function (...items) {
  let res = []
  for (let i = 0; i < this.length; i++) {
    res[res.length] = this[i]
  }
  for (let i = 0; i < items.length; i++) {
    if (Array.isArray(items[i])) {
      for (let j = 0; j < items[i].length; j++) {
        res[res.length] = items[i][j]
      }
    } else {
      res[res.length] = items[i]
    }
  }
  return res
}

let arr = [1, 2]
console.log(arr.myConcat([3, 4], 5))

Array.prototype.myForEach = function (cb) {
  for (let i = 0; i < this.length; i++) {
    cb(this[i], i, this)
  }
}

let arr = [1, 2, 3]
arr.myForEach((el, i) => {
  console.log(i, el * 2)
})

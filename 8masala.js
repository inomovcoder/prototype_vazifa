Array.prototype.myReverse = function () {
  let left = 0
  let right = this.length - 1
  while (left < right) {
    let temp = this[left]
    this[left] = this[right]
    this[right] = temp
    left++
    right--
  }
  return this
}

let arr = [1, 2, 3, 4]
console.log(arr.myReverse())

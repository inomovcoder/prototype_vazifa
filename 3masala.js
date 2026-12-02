Array.prototype.myUnshift = function (...items) {
  let len = items.length
  for (let i = this.length - 1; i >= 0; i--) {
    this[i + len] = this[i]
  }
  for (let i = 0; i < len; i++) {
    this[i] = items[i]
  }
  return this.length
}

let arr = [3, 4, 5]
console.log(arr.myUnshift(1, 2))
console.log(arr)

function accum(s) {
  return s.split('').map((char,index) => {
    return index === 0 ? char.toUpperCase() : char.toUpperCase() + char.repeat(index).toLowerCase()
  }).join('-')
    return '';
}
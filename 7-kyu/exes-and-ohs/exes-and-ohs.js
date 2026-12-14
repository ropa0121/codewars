function XO(str) {
    let capsStr = str.toLowerCase().split('');
  return capsStr.filter((char) => char === 'x').length == capsStr.filter((char) => char === 'o').length ? true : false
}
function isIsogram(str){
  let capsStr = str.toUpperCase();
  return capsStr == [...new Set(capsStr)].join('');
}
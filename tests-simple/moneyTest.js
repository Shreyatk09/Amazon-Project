import {formatCurrency} from '../scripts/utils/money.js';

console.log('test suite: formatCurrency')
console.log('converts cents into dollars')
if (formatCurrency(2095) === '20.95'){//base cases
  console.log('passed');
}
else{
  console.log('failed');
}

console.log('works with 0')

if(formatCurrency(0)==='0.00'){
  console.log('passed');
}
else{
  console.log('failed');
}

console.log('rounds up to the nearest cent')
if (formatCurrency(2000.5)==='20.01'){//edge cases: as they are tricky
  console.log('passed');
}
else{
  console.log('failed');
}
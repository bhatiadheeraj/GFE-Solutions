// https://www.greatfrontend.com/questions/javascript/flatten?practice=practice&tab=coding

/**
 * @param {Array<*|Array>} value
 * @return {Array}
 */
export default function flatten(value) {
  const copy = value.slice();
  let result = [];

  while (copy.length) {
    // gives first item
    const item = copy.shift();
    // check if its array 
    if(Array.isArray(item)) {
      copy.unshift(...item);
    } else {
      result.push(item);
    }
  }

  return result;
}

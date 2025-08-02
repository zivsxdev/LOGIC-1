// 1. Debounce Function
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// 2. Throttle Function
function throttle(fn, limit) {
  let waiting = false;
  return function (...args) {
    if (!waiting) {
      fn.apply(this, args);
      waiting = true;
      setTimeout(() => (waiting = false), limit);
    }
  };
}

// 3. Deep Clone Object
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// 4. Check if Object is Empty
function isEmpty(obj) {
  return Object.keys(obj).length === 0 && obj.constructor === Object;
}

// 5. Group Array by Key
function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const group = item[key];
    (acc[group] = acc[group] || []).push(item);
    return acc;
  }, {});
}

// 6. Convert Query Params to Object
function parseQuery(query) {
  return Object.fromEntries(new URLSearchParams(query));
}

// 7. Generate Unique ID
function generateId() {
  return '_' + Math.random().toString(36).substr(2, 9);
}

// 8. Flatten Nested Arrays
function flatten(arr) {
  return arr.reduce(
    (flat, item) =>
      flat.concat(Array.isArray(item) ? flatten(item) : item),
    []
  );
}

// 9. Capitalize First Letter of Each Word
function capitalizeWords(str) {
  return str.replace(/\b\w/g, char => char.toUpperCase());
}

// 10. Compare Two Objects (Shallow)
function isEqual(obj1, obj2) {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
}

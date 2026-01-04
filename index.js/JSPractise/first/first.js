const MiniLodash = {};
let counter = 0;
let printValue = function () {
    console.log('Printing', counter++)
}

let typeValue = function (value) {
    console.log('Printing', value, counter++)
}

MiniLodash.debounce = function (func, delay) {

    let timer;
    return function (...args) {
        let context = this;
        clearTimeout(timer)
        timer = setTimeout(() => {
            // func();
            func.apply(context, args)
        }, delay);
    }
}

MiniLodash.throttle = function(fn, delay)
{
    let lastTime = 0;
    return function (...args) {
        let context = this;
        let now = Date.now();

        if(now-lastTime >= limit){
            lastTime = now
            fn.apply(context);
        }

    }
}

MiniLodash.deepCopy = function(obj, map = new WeakMap()) {
  if (obj === null || typeof obj !== "object") return obj;

  if (map.has(obj)) return map.get(obj);

  const clone = Array.isArray(obj) ? [] : {};
  map.set(obj, clone);

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key], map);
    }
  }

  return clone;
}

let debounce = MiniLodash.debounce(typeValue, 300);


let scroolFn = function () {
    console.log('Scroolling');
}

let throttle = MiniLodash.throttle(scroolFn, 300)


function memoize(fn) {
    const cache = new Map();

    return function (...args) {
        const key = JSON.stringify(args);
        if(cache.has(key)){

            console.log('From Caching');
            
            return cache.get(key)
        }

        const result = fn.apply(this, args);
        cache.set(key,result)
            console.log('From Calculation');

        return result;
    }
    
}

let multiplyTwoNumber= (a,b) =>{
    return a * b;
}

let fastMult = memoize(multiplyTwoNumber)
fastMult(8,9)



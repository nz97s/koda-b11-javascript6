// Build-in Function
// isNan(param)
// How its works are at first converting the value to a number if necessary then if the parameter given are aqual to number the output are false if not then the ouput are true
// Ex
console.log("Example of isNan() build-in function")
 const num = 97
 if (isNaN(num)) {
    console.log(num + " are not number")
 } else { console.log(num + " are number")}

// escape()
// How its workd are variable that given to this function will replace with hexadecimal escape sequences if there are exist certain characters into new string
// Ex
const words = "éééé"
console.log("Example of esacpe() build-in function")
console.log("Before escape funtion" + words)
console.log(escape(words))

// isFinite()
// How its works function determines whether a value is finite, by its return after checking if the parameter given to function are not Nan or Infinity
// Ex
console.log("Example isFinite() build-in function")
function div(x) {
  if (isFinite(1000 / x)) {
    return "Number is NOT Infinity.";
  }
  return "Number is Infinity!";
}
console.log(div(0));
console.log(div(1));

// unescape()
// How its works the function computes a new string in which hexadecimal escape sequences are replaced with the characters that they represent
// Ex
console.log(unescape("abc123"))
console.log(unescape("%E4%F6%FC"))
console.log(unescape("%u0107"))

// encodeURI()
// How its works the function encodes a URI by replacing each instance of certain characters by one, two, three, or four escape sequences representing the UTF-8 encoding of the character (will only be four escape sequences for characters composed of two surrogate characters)
// Ex 
const uri = "https://mozilla.org/?x=шеллы"
const encoded = encodeURI(uri)
console.log(encoded)

// Build-in Method

// Array

// fill()
// How its works the method of Array instances changes all elements within a range of indices in an array to a static value then it returns the modified array. And also the method have a parameter
// the frist parameter are for value to fill the array
// second parameter are for where the start from the index of array
// third parameter are for where the stop from the index of array
// Ex
const array = [1, 2, 3, 4]
console.log(array.fill(0, 2, 4))

// join()
// How its works the method of Array instances returns a new string that is the concatenation of all elements in this array, separated by commas or a specified separator string. If the array has only one item, that item's stringification is returned without using the separator.
// the method only have one parameter to give a seprator
// Ex
const elements = ["Fire", "Air", "Water"];
console.log(elements.join());
console.log(elements.join(""));
console.log(elements.join("-"));

// map()
// How its works the method of Array instances creates a new array populated with the results of calling a provided function on every element in the calling array.
// Ex
const numbers = [1, 4, 9];
const roots = numbers.map((num) => Math.sqrt(num));

// push()
// How its works the method of Array instances adds the specified elements to the end of an array and returns the new length of the array.
// Ex
const sports = ["soccer", "baseball","bowling"];
const total = sports.push("football", "swimming");
console.log(sports)

// slice()
// How its works the method of Array instances returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included) where start and end represent the index of items in that array. The original array will not be modified.
// Ex
const animals = ["lion", "bull", "dragon", "chick", "goose"];
console.log(animals.slice(2));

// sort()
// How its works the instances sorts the elements of an array and returns the reference to the same array, now sorted. The default sort order is ascending, built upon converting the elements into strings, then comparing their sequences of UTF-16 code unit values.
// Ex
const date = [6,9,1,4,7,27,31]
date.sort()
console.log(date)

// reverse()
// How its works the methode are perrty same as sort but the differance are the reverse are turn up side down
// Ex
const date2 = [6,9,1,4,7,27,31]
date2.reverse()
console.log(date2)

// shift()
// How its works the method of Array instances removes the first element from an array and returns that removed element and this method changes the length of the array
// Ex
const num1 = [3,4,7,1]
const shift = num1.shift()
console.log(num1)
console.log(shift)

// pop()
// How its works the method of Array instances removes the last element from an array and returns that element and this method changes the length of the array.
// Ex
const fruit = ["Apple","Durians","Orange","Lemon"]
console.log(fruit.pop())
console.log(fruit)

// copyWithin()\
// How its works the method of Array nstances shallow copies part of this array to another location in the same array and returns this array without modifying its length
// this method have 3 parameters
// The frist one are for target
// The second one are for where to start
// The third one are for where to end
const arr = ["a","b","c","d","e"]
console.log(arr.copyWithin(1,2,4))

// at() 10
// How its works this method are instances takes an integer value and returns the item at that index, allowing for positive and negative integers. Negative integers count back from the last item in the array.
const arr2 = ["a","b","c","d","e"]
console.log(arr2.at(4))

// key() 11
// How its works this method are returns a new array iterator object that contains the key for each in array
const arrayK = ["Hk16","SJ16","DE"]
const keyArray = [...arrayK.keys()]
console.log(keyArray)

// unshift() 12
// How its works this method are reverse then shift method.
// basiclly this method are give a new value in front index array
const unshift = [97,12,3,2]
console.log(unshift.unshift(10,3,1))

// forEach() 13
// How its works this methd are instances executes a provided function once for each array element.
const each = ["Cabbage","Tomatoes","Cucumber"]
each.forEach((item) => {console.log(item)})

// pop() 14
// This method are works like shift() but instead use the frist element of array this method use last element from array
const popL = [97,12,3,2]
console.log(popL.pop())

// with() 15
// This method works by give an the first parameter for index then second parameter use for value
const popW = [97,12,3,2]
console.log(popW.with(0,99))

// toString() 16
// This method works by change value each index on array into string
const string = [97,12,3,2]
console.log(string.toString())

// Object

// Object.assign() 17
// This method are works to copy all enumerable own properties form one or more source object to a target object
const target = { a: 3, b: 12 }
const source = { b: 21, c: 10 }
const returnedTarget = Object.assign(target, source)
console.log(target)

// Object.getOwnPropertyDescriptor() 18
// How its works by its returns an object describing the configuration of a specific property on a given object (that is, one directly present on an object and not in the object's prototype chain)
const obj = {
    name : "Qemal",
    age : 24
}
const descriptor = Object.getOwnPropertyDescriptor(obj, "name")
console.log(descriptor.value)

// Object.is() 19
// How its works are determines whether two values are the same value or like using logical operator ===
Object.is(3,3)
Object.is("Nice","N1")

// Object.key()
// How its works are its given object's own enumerable string-keyed property names.
const objKey = {
    name : "Qemal",
    age : 24
}
console.log(Object.keys(objKey))
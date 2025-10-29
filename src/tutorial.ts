console.log("typescript tutorail \n\n");

let awesomeUnion: string | number = 3626
console.log(`awesomeUnion`, awesomeUnion);

let awesomeAny: any = 'Jamaa Mnoma'
console.log(`awesomeAny`, awesomeAny);

let awesomeName: string = 'Abzedizo'
console.log(`awesomeName`, awesomeName);

let awesomeNumber: number = 26
console.log(`awesomeNumber`, awesomeNumber);

let awesomeBoolean: boolean = true
console.log(`awesomeBoolean`, awesomeBoolean);

let awesomeUndefined: undefined = undefined
console.log(`awesomeUndefined`, awesomeUndefined);

let awesomeNull: null = null
console.log(`awesomeNull`, awesomeNull);

let awesomeSymbol: symbol = Symbol()
console.log(`awesomeSymbol`, awesomeSymbol);

let awesomeBigInt: bigint = 1234567890123456789012345678901234567890n
console.log(`awesomeBigInt`, awesomeBigInt);

let awesomeObject: object = {}
console.log(`awesomeObject`, awesomeObject);

let awesomeArray: Array<number> = [1, 2, 3, 4, 5]
console.log(`awesomeArray`, awesomeArray);

let awesomeTuple: [number, string] = [1, 'Abzedizo']
console.log(`awesomeTuple`, awesomeTuple);

let awesomeEnum: { [key: string]: number } = {
    'one': 1,
    'two': 2,
    'three': 3
}
console.log(`awesomeEnum`, awesomeEnum);

let awesomeFunction: (x: number, y: number) => number = (x, y) => x + y
console.log(`awesomeFunction`, awesomeFunction);

let awesomePromise: Promise<number> = Promise.resolve(1)
console.log(`awesomePromise`, awesomePromise);

let awesomeSet: Set<number> = new Set([1, 2, 3, 4, 5])
console.log(`awesomeSet`, awesomeSet);

let awesomeMap: Map<string, number> = new Map([
    ['one', 1],
    ['two', 2],
    ['three', 3]
])
console.log(`awesomeMap`, awesomeMap);

let awesomeWeakSet: WeakSet<object> = new WeakSet([
  { value: 1 },
  { value: 2 },
  { value: 3 },
]);
console.log(`awesomeWeakSet`, awesomeWeakSet);

const key1 = { name: 'one' };
const key2 = { name: 'two' };
const key3 = { name: 'three' };
let awesomeWeakMap: WeakMap<object, number> = new WeakMap([
  [key1, 1],
  [key2, 2],
  [key3, 3],
]);

console.log(`awesomeWeakMap`, awesomeWeakMap);

let awesomeTemplateLiteral: string = `Hello ${awesomeName}`
console.log(`awesomeTemplateLiteral`, awesomeTemplateLiteral);

let awesomeBigIntLiteral: bigint = 1234567890123456789012345678901234567890n
console.log(`awesomeBigIntLiteral`, awesomeBigIntLiteral);

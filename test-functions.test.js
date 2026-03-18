const {sum, subtract, divide, multiply, myName, reverseString, ceasarCypher, analyzeArray} = require('./test-functions')


//Calculator
test('adds two numbers', () => {
    expect(sum(6, 2)).toBe(8)
})

test('subtracts two numbers', () => {
    expect(subtract(10, 2)).toBe(8)
})

test('divides two numbers', () => {
    expect(divide(16, 2)).toBe(8)
})

test('multiplies two numbers', () => {
    expect(multiply(4, 2)).toBe(8)
})

test('capitalizes the first letter of a string', () => {
    expect(myName('achaba')).toBe('Achaba')
})

test('reverse a string', () => {
    expect(reverseString('achaba')).toBe('abahca')
})

test('return ceasar cypher shifted character', () =>  {
    expect(ceasarCypher('a', 1)).toBe('b')
})

test('wraps from z to a', () => {
    expect(ceasarCypher('z', 1)).toBe('a')
})

test('Preserves test case', () => {
    expect(ceasarCypher('A', 1)).toBe('B')
})

test('correctly analyzes an array', () => {
    expect(analyzeArray([1, 2, 3, 4, 5, 6])).toEqual({
        average: 3.5,
        minimumNum: 1,
        maximumNum: 6,
        arrLength: 6
    })
})
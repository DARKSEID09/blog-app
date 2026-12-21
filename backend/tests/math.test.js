const add = require("./math");

test("adds 2 + 3 to equal 5", () => {
    expect(add(2, 3)).toBe(5);
});

test("adds 10 + 20 to equal 30", () => {
    expect(add(10, 20)).toBe(30);
});

test("adds -5 + 5 to equal 0", () => {
    expect(add(-5, 5)).toBe(0);
});
test("adds 5 + 5 to equal 20", () => {
    expect(add(5, 5)).toBe(10);
});
# JavaScript study summary: array methods, closures and the city search form

This covers everything from the start of the session: the concepts, the 8 array problems, and the search form built with `fetch` and `await`. Each mistake is marked **Mistake** and comes with a small example.

---

## 1. The concepts

| Topic | The idea in one line |
|---|---|
| Scope | A function can see variables from where it is written (outer), not from inside other functions |
| Closure | An inner function keeps its outer variables alive after the outer function has finished |
| `map` | New array of the same length, each item transformed |
| `filter` | New array with only the items that pass a test |
| `find` | The first matching item, or `undefined` |
| `reduce` | Collapses an array into one value, carrying an accumulator |
| Destructuring | Pulls values out into variables; `{ id: itemId }` renames while doing it |
| Spread | Copies or extends an array or object without changing the original |

Scope versus closure: scope decides who can see a variable, and closure decides how long the variable lasts.

```js
function outer() {
  let x = 1;
  function inner() { return x; }   // scope: inner can see x
  return inner();
}

function outer2() {
  let x = 1;
  return function inner() { return x; };
}
const f = outer2();   // outer2 has already finished
f();                  // 1: x survived, and that is the closure
```

---

## 2. The 8 array problems

Sample data used for all problems:

```js
const cart = [
  { id: 1, name: "Notebook",   price: 60,   qty: 3, category: "stationery",  inStock: true },
  { id: 2, name: "Pen",        price: 10,   qty: 5, category: "stationery",  inStock: true },
  { id: 3, name: "Headphones", price: 1500, qty: 1, category: "electronics", inStock: true },
  { id: 4, name: "Charger",    price: 400,  qty: 2, category: "electronics", inStock: false },
];
```

| # | Problem | Expected result | Status |
|---|---|---|---|
| 1 | `getTotal(cart)` | `2530` | Not submitted yet. The `getTotal` inside your `createCart` is the same logic. |
| 2 | `getLabels(cart)` | `["Notebook x3", "Pen x5", "Headphones x1", "Charger x2"]` | Not submitted yet |
| 3 | `getInStock(cart)` | Notebook, Pen and Headphones objects | Correct after one fix |
| 4 | `findById(cart, id)` | id `3` gives Headphones, id `99` gives `undefined` | Correct, with two style notes |
| 5 | `applyDiscount(cart, 10)` | Prices `54, 9, 1350, 360`; original unchanged | Needed the answer |
| 6 | `addItem(cart, item)` | New cart of length `5`; original still `4` | Correct first time |
| 7 | `totalByCategory(cart)` | `{ stationery: 230, electronics: 2300 }` | Needed several rounds, then the answer |
| 8 | `createCart()` | `add` and `getTotal`, items private | Correct on the third try |

### Problem 3: filter versus map

**Mistake:** you added `.map(({ name }) => name)`, which turned the objects into plain strings. `filter` keeps items, and `map` changes what is inside them. You also destructured `name` and never used it.

```js
const nums = [1, 2, 3, 4];
nums.filter(n => n > 2);                   // [3, 4]    keeps items
nums.filter(n => n > 2).map(n => n * 10);  // [30, 40]  changes them
```

Correct version:

```js
function getInStock(cart) {
  return cart.filter(({ inStock }) => inStock);
}
```

### Problem 4: `==` versus `===`

**Mistake (style):** `==` converts types before comparing, so prefer `===`. Also, `number` is a vague name for an id; `itemId` reads better.

```js
0 == "";    // true
0 === "";   // false
```

### Problem 5: missing property and accidental mutation

**Mistake 1:** `val.applyDiscountprice` does not exist. Reading a missing property gives `undefined` with no error, and the arithmetic turns it into `NaN`.

```js
const item = { price: 100 };
item.applyDiscountprice * 2;   // undefined * 2 -> NaN
```

**Mistake 2:** `val.price = ...` changed the original cart. Objects are shared, not copied, unless you copy them.

```js
const car = { color: "white" };
const alias = car;
alias.color = "red";
console.log(car.color);                 // "red": same object

const copy = { ...car, color: "blue" };
console.log(car.color);                 // still "red": a real copy
```

Correct version:

```js
function applyDiscount(cart, percent) {
  return cart.map((item) => ({
    ...item,
    price: item.price - (item.price * percent) / 100,
  }));
}
```

### Problem 6: addItem

Correct as written. Spread builds a new array and leaves the original alone.

```js
function addItem(cart, item) {
  return [...cart, item];
}
```

### Problem 7: totalByCategory with reduce

**Mistakes:**
- The `function` keyword was missing.
- `reduce` got the wrong arguments. It takes a callback, then one starting value.
- `c.find(category)` does not work on an object. Use `category in c`, or `c[category] ?? 0`.
- You counted items where the task wanted the total value (`price * qty`).
- You wrote `c.category` where you needed `c[category]`.
- You forgot `return c`, twice.

```js
const cars = [{ color: "red" }, { color: "white" }, { color: "red" }];
cars.reduce((acc, { color }) => {
  acc[color] = (acc[color] ?? 0) + 1;
  return acc;                    // without this, acc is undefined next round
}, {});                          // { red: 2, white: 1 }

const key = "color", obj = {};
obj.key = "red";    // a key literally named "key"
obj[key] = "red";   // a key named "color"
```

Correct version:

```js
function totalByCategory(cart) {
  return cart.reduce((c, { category, qty, price }) => {
    c[category] = (c[category] ?? 0) + qty * price;
    return c;
  }, {});
}
```

### Problem 8: createCart and closures

**Mistakes:** `add` built a new array with spread but never stored it, so the list never changed. There was also a typo, `itam`, and the method was called `addItem` while the test used `add`.

```js
let n = 0;
n + 1;        // computes 1 and throws it away; n is still 0
n = n + 1;    // stores it

function createCounter() {
  let count = 0;                       // private because of the closure
  return { increment() { count++; }, getCount() { return count; } };
}
```

Correct version:

```js
function createCart() {
  let items = [];
  function add(item) { items.push(item); }
  function getTotal() {
    return items.reduce((sum, { price, qty }) => sum + price * qty, 0);
  }
  return { add, getTotal };
}
```

Test: after adding Notebook and Pen, `getTotal()` is `230`, `myCart.items` is `undefined`, and a new `createCart()` starts at `0`.

---

## 3. The search form

### Mistake: calling the function instead of passing it

The parentheses ran `searchCity` immediately with an empty value, and the value was read once at page load.

```js
btn.addEventListener("click", sayHi());  // runs now, registers undefined
btn.addEventListener("click", sayHi);    // runs on click
```

### Mistake: `e` was undefined inside `searchCity`

The browser passes the event to your handler, but only a declared parameter can receive it.

```js
function onClick(e) { console.log(e.type); }   // "click"
```

The fix was to split the work:
- **The handler** calls `e.preventDefault()`, reads and trims `inputbox.value`, stops on blank input, and calls `searchCity(name)`.
- **`searchCity(name)`** receives a plain string and only talks to the API.

`trim()` matters because a string of spaces is truthy, so `if (!name)` would not catch it:

```js
const a = "   ";
console.log(!a);         // false
console.log(!a.trim());  // true
```

`inputbox.value` is always a string, even for `type="number"`.

### Mistake: logging the Response and expecting data

`fetch` gives you the status and headers first. The body arrives afterwards, so there are two waits:

```js
const response = await fetch(url);   // headers arrived
const data = await response.json();  // whole body arrived and was parsed
```

Also missing was `encodeURIComponent`, which makes special characters safe in a URL:

```js
encodeURIComponent("A&B");   // "A%26B"
```

### Two misunderstandings, corrected

- The server does not send a function. It sends bytes (status, headers, body). `.json()` comes from the `Response` object the browser builds.
- `.json()` does not fetch again. It waits for the rest of the body, and then the browser's JavaScript engine parses the text into an object.

Parsing means turning JSON text into real JavaScript values:

```js
const text = '{"results":[{"name":"London","latitude":51.5}]}';
text.results;                          // undefined: a string has no .results
const data = JSON.parse(text);         // what response.json() does for you
data.results[0].name;                  // "London"
```

---

## 4. Things you worked out along the way

### How to tell data from an error

| Situation | What `fetch` does | How to detect it |
|---|---|---|
| Network failure (offline, DNS) | The promise rejects | Your `catch` runs |
| Server error | Resolves normally | `response.ok` is `false`. For this API, errors return HTTP 400 with a JSON object like `{"error": true, "reason": "..."}`. |
| No match | Resolves with status 200 | No `results` key in the body, so check `!data.results`. You found this yourself with `]`, and it fits the docs, where empty fields are omitted. |

Skeleton:

```js
try {
  const response = await fetch(url);
  if (!response.ok) { /* server error */ return; }
  const data = await response.json();
  if (!data.results || data.results.length === 0) { /* not found */ return; }
  /* success */
} catch (error) {
  /* network problem, or the body was not valid JSON */
}
```

### Other points

- The red `GET ... net::ERR_NAME_NOT_RESOLVED` line is the browser's own log, so `try/catch` cannot remove it. Your `unable to reach server` line proved the `catch` worked.
- `.json()` is a method and not a property because reading and parsing the body takes time and returns a Promise. `response.status` and `response.ok` are properties because they are already known.
- Without `.json()` you only have the `Response` object. A common bug is `const data = await fetch(url)` followed by `data.results`, which gives `undefined`.
- `.text()` and `JSON.parse(...)` give the same object as `.json()`, but a body can only be read once, so use one or the other.
- To show the JSON on the page, use `<pre id="output">` with `output.textContent = JSON.stringify(data, null, 2)`. Use `textContent`, not `innerHTML`.
- The form's `submit` event also works, and it still needs `e.preventDefault()`, because the default action is to navigate away and reload.
- Without `preventDefault`, a form with no `action` navigates to the current address plus `?` and the form data. Depending on how you open the page, that can be a reload or a "page not found". Inputs without a `name` attribute are not included in the data.
- Opening the API URL in a tab shows the browser's JSON viewer, but your code never sees the data. To inspect JSON while developing, use DevTools, Network, Preview.
- Naming a variable `Response` shadows the built-in `Response` class. Use `response`.

---

## 5. Where you are now

Your `searchCity` handles errors, empty input and no-match. What is left:

- Add `encodeURIComponent` when building the URL.
- Rename `Response` to `response`.
- Log `error` in the `catch`.
- Show the name, country, latitude and longitude, not the whole object.
- Show the result on the page instead of the console.
- Finish problems 1 (`getTotal`) and 2 (`getLabels`).

Note: the geocoding API could not be reached from the workspace where this summary was prepared. The no-match behaviour comes from your own test and the documentation.

Sources: [Open-Meteo Geocoding API documentation](https://open-meteo.com/en/docs/geocoding-api)

# Short Response Questions

Answer the following questions in 2-4 sentences each. Be specific and use vocabulary from the lessons. Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

## Question 1: Loading JavaScript

Examine the HTML code below:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Button Clicker</title>
    <link rel="stylesheet" href="style.css" />
    <script src="index.js"></script>
  </head>
  <body>
    <h1>Button Clicker</h1>
    <button id="my-button">Click Me!</button>
  </body>
</html>
```

In the `index.js` file, they have the code:

```js
document.querySelector('#my-button').style.color = 'red';
```

But an error is thrown.

1. What is the error (be specific)?
2. Why does this error occur?
3. What can be done to fix it?

**Your Answer:** The error is `Uncaught TypeError: Cannot read properties of null (reading 'style')`. This occurs because the `index.js` file hasn't been linked to the HTML file. To fix it, the `index.js` needs to be linked using the `<script>` element at the end of the body. This ensures that all the elements have been loaded before running the script.

## Question 2: event.target vs event.currentTarget

Consider this HTML:

```html
<div id='button-container'>
  <button>Click Me</button>
</div>
```

And this JavaScript:

```js
const div = document.querySelector('#button-container');
div.addEventListener('click', (event) => {
  console.log(event.target);
  console.log(event.currentTarget);
});
```

When a user clicks the button, both `event.target` and `event.currentTarget` are logged. Explain what each property represents in this scenario and why they might be different.

**Your Answer:** `event.currentTarget` refers to the element that is _listening_ for the event (the body in this case).`event.target` refers to the element that was clicked (the div or the button). This is due to **event bubbling**, meaning that all ancestors of the element listening will trigger the event.

## Question 3: Creating Elements Dynamically

Look at the JavaScript code below that is attempting to create a product card dynamically and add it to the body.

```js
const product = {
  name: 'iPhone 17',
  price: 1099.99,
  img: './images/iphone17.png'
}

/* Desired structure: 
<div>
  <img src="./images/iphone17.png">
  <h3>iPhone 17</h3>
  <p>$1099.99</p>
</div>
*/

const productCard = document.createElement('div');
const productImage = document.createElement('img');
const productName = document.createElement('h3');
const productPrice = document.createElement('p');

productImage.src = product.img;
productName.textContent = product.name;
productPrice.textContent = `$${product.price}`;

document.body.append(productCard);
```

However, when the page loads and the code is executed, the user isn't able to see the image, product name or product price. What is the issue with this code?

**Your Answer:** The issue with the code is that the `productImage`, `productName`, and `productPrice` elements were not appended to the `productCard` parent element. As a result, _only_ the `productCard` was added to the `body`.

To solve this, the `productImage`, `productName`, and `productPrice` elements need to be appended to `productCard` before `productCard` gets appended to the `body`, making it its children elements. Lastly, we can append it to the body.

The code should look as follows:

```js
const productCard = document.createElement('div');
const productImage = document.createElement('img');
const productName = document.createElement('h3');
const productPrice = document.createElement('p');

productImage.src = product.img;
productName.textContent = product.name;
productPrice.textContent = `$${product.price}`;

// Append elements to productCard
productCard.append(productImage, productName, productPrice);

document.body.append(productCard);
```

## Question 4: Event Delegation and event.target.closest()

Consider this HTML:

```html
<ul id="todo-list">
  <li id="todo-1">
    <p class='description'>Walk the dog</p>
    <p class='is-complete'>✅</p>
  </li>
  <li id="todo-2">
    <p class='description'>Take out the trash</p>
    <p class='is-complete'>❌</p>
  </li>
  <li id="todo-3">
    <p class='description'>Wash the dishes</p>
    <p class='is-complete'>❌</p>
  </li>
</ul>
```

And this JavaScript:

```js
const todoList = document.querySelector('#todo-list');
todoList.addEventListener('click', (event) => {
  const clickedLi = event.target.closest('li');

  if (!clickedLi) return;

  clickedLi.querySelector('.is-complete').textContent = "✅";
});
```

1. What is the name for this approach to event handling? What is the alternative and why is this approach better?
2. Explain what the `event.target.closest('li')` method does and why it is essential to this approach.

**Your Answer:** The name of this approach is called **Event Delegation**. The alternative is to add an event listener to each child element, hence **Event Propagation**.

`event.target` could be the cliked element despite the event listener being on the `ul`. `closest()` solves this issue by looking for a matchig `li` element up the element tree, of `null` if it doesn't. Without it, we the cliked element could be anything within the element _listening_, including itself. This makes it so that we only target the specific element we need to modify.

## Question 5: NodeList

Do some independent learning and reading about the `querySelectorAll()` method. Then, answer these questions:

1. What is the difference between `querySelectorAll()` and `querySelector()`. Give an example of when you would use `querySelectorAll()`.
2. What is the difference between a `NodeList` and an array? Why is it important to know this difference?

**Your Answer:** `querySelector()` only returns the **first** element that matches a specified CSS selector. `querySelectorAll()` returns _all_ elements that match the specified CSS selector as a **NodeList**.

For instance, I would use `querySelectorAll()` if I want to select all list items with a class of `fruit-item` (`li.fruit-item`).

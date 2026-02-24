Answer to the Q.NO 1

getElementById() → Finds an element by its unique id. Returns a single element.

getElementsByClassName() → Finds elements by class name. Returns a live HTMLCollection.

querySelector() → Uses CSS selectors. Returns the first matching element.

querySelectorAll() → Uses CSS selectors. Returns all matching elements as a static NodeList.




Answer to the Q.NO 2

To create and insert a new element into the DOM:

Create element using document.createElement()

Add content or attributes

Insert it using append(), appendChild(), prepend(), etc.

Example:

const div = document.createElement("div");
div.textContent = "Hello";
document.body.appendChild(div);




Answer to the Q.NO 3

Event Bubbling is the process where an event starts from the target element and then propagates (moves) upward to its parent elements in the DOM hierarchy.





Answer to the Q.NO 4

Event Delegation is a technique where a parent element handles events for its child elements using event bubbling.
It is useful because it improves performance and works for dynamically added elements.





Answer to the Q.NO 5

preventDefault() → Stops the browser’s default action (e.g., stopping form submission).

stopPropagation() → Stops the event from bubbling up to parent elements.
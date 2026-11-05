# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
- Imperative UI means to explicitly instruct the browser how to modify elements through DOM code. 
- In React, declarative UI specifies what the interface should look like, and React takes care of the updates.

2. Why must a component name start with a capital letter?
- React relies on capitalized names to tell custom components apart from native HTML elements. For example, MyComponent is interpreted as a React component, whereas div is interpreted as an HTML element

3. What does a fragment <>...</> do, and why not just use a <div>?
    - A fragment wraps everything as a component must return one element.
    - <div> does not create unnecessary HTML structure.

4. Name one benefit of splitting the UI into small components.
- Small components make code easier to read, maintain, and reuse across different parts of the application.



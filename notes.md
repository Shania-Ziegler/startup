# CS 260 Notes

This file represents what I have learned about web programming.

- [My startup](https://startup.quantumsanctuary.click)
- [My simon](https://simon.quantumsanctuary.click)

I love web programming

## Helpful links

- [Course instruction](https://github.com/webprogramming260)
- [Canvas](https://byu.instructure.com)
- [MDN](https://developer.mozilla.org)


## AWS

You can have billing alerts set up within AWS.

Server IP: 54.163.151.162

Shell into the server:

    ssh -i ~/keys/cs260.pem ubuntu@54.163.151.162

The class AMI comes with Ubuntu, Node.js, NVM, Caddy, and PM2 already installed.
An elastic IP keeps the address the same even if the server restarts.

An A record maps a domain name to an IP address. A wildcard record (*) covers
every subdomain at once, so startup.quantumsanctuary.click and
simon.quantumsanctuary.click both resolve without separate records.

Use `dig @nameserver domain` to query a specific nameserver directly. That tells
you whether your zone is serving correctly, separate from whether the registry
has propagated yet.

Domain: quantumsanctuary.click

Caddy uses Let's Encrypt and the ACME protocol to request and renew certificates
automatically. Let's Encrypt verifies you own the domain by asking your server to
return a signed response at a temporary URL over HTTP, then issues the cert.

In the Caddyfile, removing `:80` and putting the domain name in its place makes
Caddy serve over 443 and redirect HTTP to HTTPS. Restart with:

    sudo service caddy restart

Caddy also acts as a reverse proxy. `reverse_proxy * localhost:4000` sends
requests for startup.quantumsanctuary.click to a service running internally on
port 4000, so the browser never sees that port.

Let's Encrypt is a non profit with the goal of creating trusted web certificates for free.

## HTML

Tim Berners-Lee invented document format HyperText Markup Language HTML while working at the CERN research laboratory.

Key invention: documents could be interconnected with hyperlinks to allow immediate access to related documents

HTML originally contained only 18 elements/tags the latest has 100+ 

Simple HTML document:
<html>
  <body>
    <p>Hello world!</p>
  </body>
</html>

Web programmers have altered the web page concept into a web application where a page now represents either a single page application (SPA) or a large group of hyperlinked pages that form a multi-page application (MPA).

HTML elements are represented with enclosing tags that may enclose other elements or text.

Paragraph element associated with tag(p)

Tags are delimited with the less than (<) and greater than (>) symbols. A closing tag will also have a forward slash (/) before its name.

The html element represents top level page structure.

head element contains metadata about the page and the page title.

body element represents the content structure.

main element represents the main content structure.

HTML is mainly about structure using render visual experience wouldn't change until you style with CSS

Every HTML element can have attributes.
Examples: id attribute gives a unique ID for a element to distinguish from other elements 
The class element attribute designates the element as being classified to a named group of elements

Attributes are written inside an element tag with a name followed by an optional value 
You can use ' or " to mark attribute values 

HTML has hyperlinks
A hyperlink in HTML is represented with an anchor (a) element that has an attribute containing the address of the hyperlink reference (href).

HTML defines a header (<!DOCTYPE html>)
Always include on top of file 

You can include comments in your HTML files by starting the comment with <!-- and ending it with -->

HTML uses several reserved characters for defining its file format.

If you want to use those characters in your content then you need to escape them using the entity syntax. 
For example character > Entity is &gt;

Some of the common HTML structural elements include body, header, footer, main, section, aside, p, table, ol/ul, div, and span. 
body.

The body has three children, a header, main, and footer. Each of the body children then contains other structural content.

The header contains a paragraph with a span, and a navigation containing multiple divisions of sub-content.

The main contains multiple sections that contain either an unordered list (ul) or a table. Main also contains an aside for content that does not fit the content flow of the sections.

Block and inline:
A block element is meant to be a distinct block in the flow of the content structure.
An inline element is meant to be inline with the content flow of a block element.

Meaning inline elements do not disrupt the flow of a block elements content

For example, the block element div (division) could have an inline element b in order to bring attention to a portion of its sub-text. Likewise a p (paragraph) element could have a span to mark the paragraph's sub-text as a person's name.

<div>He said <b>don't</b> cross the beams.</div>

<p>Authors such as <span>ee cummings</span> often used unconventional structure.</p>

Replacing navigation div elements with anchor elements that have hyperlinks

<body>
  <p>Body</p>
  <header>
    <p>Header - <span>Span</span></p>
    <nav>
      Navigation
      <div>Div</div>
      <div>Div</div>
    </nav>
  </header>

Transforms into
<body> 
  <p>Body</p> 
  <header> 
    <p>Header - <span>Span</span></p> 
    <nav> 
      Navigation 
      <a href="https://byu.edu">BYU</a> 
      <a href="https://familysearch.org">FamilySearch</a> 
    </nav> 
  </header>
</body>

Change the section ul element text to be "apples", "bananas", and "oranges".
<main>
    <section>
      <p>Section</p>
      <ul>
        <li>apples</li>
        <li>bananas</li>
        <li>oranges</li>

Adding image
<aside>
      <p>Aside</p>
      <img src="https://shorturl.at/FF8tS" width="300">
    </aside>
  </main>

Hyperlink footer
  <div>Footer - <span>Span</span></div> 
    <a href="https://github.com/Shania-Ziegler/startup">GitHub Repository</a>


The footer has a content division with a single span.

key Attributes of element 
<form>

action: Defines the URL of the server-side resource (e.g., an API endpoint) that will process the submitted data.
method: Specifies the HTTP method used to send the data.
GET: Appends form data to the URL in name/value pairs. Used for non-sensitive data like search queries.
POST: Sends data inside the body of the HTTP request. Used for sensitive information (like passwords) or when sending large amounts of data.


For data to be sent to the server, every input within form must have a <name> attribute.
Without the browser will not include that specific inputs data in the submission.

> [!NOTE]
> ## Input Element
>
> Inside a `<form>`, you can include `<input>` elements that represent many different types of user input.
>
> The type of input is set using the `type` attribute:
>
> ```html
> <input type="text">
> ```
>
> | `type` | Meaning |
> |---|---|
> | `text` | Single-line textual value |
> | `password` | Obscured password |
> | `email` | Email address |
> | `tel` | Telephone number |
> | `url` | URL address |
> | `number` | Numerical value |
> | `checkbox` | Inclusive selection — multiple options can be selected |
> | `radio` | Exclusive selection — only one option can be selected |
> | `range` | Range-limited number |
> | `date` | Year, month, and day |
> | `datetime-local` | Date and time |
> | `month` | Year and month |
> | `week` | Week of the year |
> | `color` | Color picker |
> | `file` | Select a local file |
> | `submit` | Button that triggers form submission |

In order to create an input you specify the desired type attribute along with any other attribute associated with that specific input.

> [!NOTE]
> ## Common Input Attributes
>
> Most `<input>` elements share some common attributes:
>
> | Attribute | Meaning |
> |---|---|
> | `name` | The name of the input. If used in a form, this name is submitted with the input value. |
> | `disabled` | Prevents the user from interacting with the input. |
> | `value` | Sets the initial value of the input. |
> | `required` | Means the input must have a value for the form to be valid. |


Common HTML structural elements organize a webpage into meaningful sections:

<html> — the root element that contains the whole HTML document.
<head> — contains information about the page, such as the title, metadata, and links to CSS.
<body> — contains everything that is visible on the webpage.
<header> — contains introductory content, such as a page title or logo.
<nav> — contains navigation links.
<main> — contains the primary content of the page.
<section> — groups related content together.
<article> — contains self-contained content, such as a blog post or news article.
<aside> — contains related or secondary content, such as a sidebar.
<footer> — contains information at the bottom of a page or section, such as copyright or contact information.

<menu> is the semantic version of <ul> for navigation. 

Semantic meaning explained so <div> is non-semantic meaning it's a generic box that tells you nothing. 

<nav>, <header>, <footer>, <aside> are semantic, because the name describes the content's role. 
This is great for developers, screen readers and search engines.

Some additional accessibility for html
- lang="en" on the html element so screen readers know the language
- <label for="..."> tied to each input's id, so clicking the label focuses the input
- alt text on images, describing what the image shows
- headings in order (h1, h2, h3) so the page has a readable outline


<dl> with <dt>/<dd> is for term-and-definition lists.

For sensitive data like passwords, you should use method="post" to ensure credentials aren't appended to the URL in the browser history.

Remember in CSS section 
In chamber.html, while the aria-live attribute is correctly used, the initial text could be more descriptive for users relying on assistive technology.

<p>Result: <span id="result" aria-live="polite">not run yet</span></p>
Ensure that when the "Run" button is clicked, the state transition (e.g., "Running experiment...") is updated within this span so screen reader users are immediately notified that the process has started

## React

Interesting things I have learned about React

The name React comes from its focus on making reactive web page components that automatically update based on user interactions or changes in the underlying data.


The core React library support two functional pieces:

JSX - A syntax that lets you write UI markup in JavaScript, making interactive interfaces easier to build and read.
State - Data managed by a component that, when changed, causes the relevant HTML to re-render.


Vite is a development and build tool used to quickly create and run modern web applications. In this class it is used with React.

Create a React project with:

npm create vite@latest demovite -- --template react
cd demovite
npm install
npm run dev

npm run dev starts the local Vite development server. Vite supports hot module replacement (HMR), so changes to files appear in the browser without manually rebuilding the whole application.

Important generated files:

index.html - starting HTML page containing the root element for React.

src/main.jsx - entry point that connects React to the HTML #root element and loads App.

src/App.jsx - main React component containing JSX and application behavior.

src/index.css and src/App.css - application styling.

package.json - lists dependencies and scripts such as npm run dev and npm run build.

package-lock.json - records exact dependency versions and normally should not be edited manually.

vite.config.js - contains Vite configuration.

Files containing JSX should normally use the .jsx extension instead of .js.

Example React state and event handling:

const [count, setCount] = useState(0)


<button onClick={() => setCount((count) => count + 10)}>
  Count is {count}
</button>

useState(0) creates a state value named count that initially equals 0. Calling setCount updates that state and causes React to render the component again.

JSX lets HTML-like syntax be written inside JavaScript:

Reactivity

React rerenders a component when its state or props change. The parent component owns the state and passes it down to children as props. It can also pass the update function down so a child can change the parent's state.

State updates are asynchronous. After calling updateColor('red') the new value is not there on the next line, only on the next render.

For the color picker assignment I added a text input with the same value and onChange as the color input, so both stay in sync.

    <input type='text' onChange={onChange} value={color} />

When the new state depends on the old state use the updater version so you don't get a stale value:

    setCount((prev) => prev + 1);

Destructuring is used a lot in React. Props come in as an object so { initialCount } pulls out just that prop, and useState returns an array so [count, setCount] names both.

Hooks
Hooks let function components use React features like state and lifecycle. Only call hooks at the top of the component, not inside loops or if statements, so they run in the same order every render.

useState - creates state and an update function.

useEffect - runs after the component renders.
No dependency array means it runs every render.
[count] means it runs the first time and whenever count changes.
[] means it only runs the first time.
If you return a function it gets called when the component goes away (cleanup), good for closing connections or clearing timers.

    React.useEffect(() => {
      console.log('connected');
      return () => console.log('disconnected');
    }, []);

useContext - shares data like theme, user, or language without passing props through every level. Passing props through components that don't need them is called prop drilling. Steps are createContext, wrap the components in a Provider with a value, then call useContext in the child that needs it. For only one or two levels regular props are simpler.

useMemo - caches the result of an expensive calculation and only reruns it when its dependencies change. With [] it only calculates once. Don't use it for simple stuff and don't put side effects in it, those go in useEffect.

<h1>Shania</h1>

For production, use:

npm run build

Vite then transpiles, bundles, and minifies the project and places the production-ready files inside the dist directory.

The basic flow of a Vite React application is:

index.html
    ↓
src/main.jsx
    ↓
App.jsx
    ↓
React renders the application into #root

Vite is part of the web development toolchain because it handles development serving, JSX transformation, bundling, and production builds.


## CSS 
Cascading Style Sheets (CSS) were first proposed in 1994 by Håko Wium Lie at CERN, in order to give HTML documents visual styling independent of the content's structure.
Before the introduction of CSS, HTML was going to hard code the visual appearance of the content with HTML elements.

Below simple example of CSS that defines the white spacing, color, and shadowing of paragraph text:
p {
  margin: 0;
  padding: 20px 0;
  color: #00539f;
  text-shadow: 3px 3px 1px black;
}

CSS selectors

- How to select elements that a CSS rule applies to

Commmon selectors:

The <body> element or use wildcard element name selector (*) to select all elements 

Changing color of second level headings - we provide a descendant combinator that is defined with aa space delimited list of values where each item in the list is a descendant of the previous items

So the selector would be all h2 elements that are descendants of section elements 

| Combinator | Meaning | Example | Description |
| :--- | :--- | :--- | :--- |
| Descendant | A list of descendants | `body section` | Any section that is a descendant of a body |
| Child | A list of direct children | `section > p` | Any p that is a direct child of a section |
| General sibling | A list of siblings | `div ~ p` | Any p that has a div sibling |
| Adjacent sibling | A list of adjacent sibling | `div + p` | Any p that has an adjacent div sibling |

A CSS class selector targets html elements that share a specific class attribute written by prefixing the class name with a period


ID selectors reference the ID of an element.

To use the ID selector you prefix the ID with the hash symbol (#)

CSS attribute selectors allow you to target HTML elements based on the presence, exact value, or partial value of their attributes. You use an attribute selector to select any element with a given attribute (a[href]).

<div class="container"> <p>Paragraph 1</p> <section> <p>Paragraph 2</p> </section> </div>

to apply a style only to Paragraph 1 while leaving Paragraph 2 unaffected you use .container > p the (>) is a child combinator. Because Paragraph 1 is a direct child of .container div this selector targets it. 

Paragraph 2 on the other hand is nested inside a <section> element this makes it a descendent but not a direct child. 

Pseudo selectors target a state or a part of an element rather than the element itself.

button:hover { background: black; }      /* while the mouse is over it */
input:focus { outline: 2px solid; }      /* while it is selected */
tr:last-child { border: none; }          /* position in a list */
input::placeholder { color: grey; }      /* part of an element */
li::before { content: "1"; }             /* generated content */

Specificity decides which rule wins when two rules target the same element.
Inline style beats ID beats class beats element. If two rules have the same
specificity, the one written last wins. That is the "cascading" part of CSS.

The box model: every element is a box made of content, padding, border, and
margin, in that order from the inside out. Setting box-sizing: border-box makes
width include the padding and border, which is why most stylesheets start with:

* { box-sizing: border-box; }

Units
px is fixed. rem is relative to the root font size. % is relative to the parent.
vw and vh are percentages of the viewport width and height. Relative units are
what make a layout respond to screen size.

Custom properties (CSS variables) hold values you reuse:

:root { --ink: #16160f; }
body { color: var(--ink); }

Change the variable once and everything using it updates.

Flexbox is one dimensional, for a row or a column.
  display: flex; justify-content (main axis); align-items (cross axis);
  flex-wrap: wrap makes items drop to the next line instead of overflowing.

Grid is two dimensional, for rows and columns at once.
  display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  The fr unit is a fraction of the leftover space. auto-fit plus minmax is a
  responsive grid with no media query needed.

Media queries apply rules only when a condition is met:

@media (max-width: 820px) {
  .layout { grid-template-columns: 1fr; }
}

Animation
transition smooths a change between two states.
@keyframes defines a named sequence that animation runs.

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-8px); }
}
.sprite { animation: float 5s ease-in-out infinite; }

transform is the less expensive way to move or scale something, because the browser does
not have to recalculate the layout.

Importing a font

@import url('https://fonts.googleapis.com/css2?family=Quicksand&display=swap');
body { font-family: 'Quicksand', sans-serif; }

Always end a font stack with a generic family in case the font fails to load.

Debugging
Open dev tools, Elements tab. Overridden rules show with a strikethrough, which
tells you a more specific rule won. The Computed tab shows the final values and
the box model measurements.

## Javascript

Officially known as ECMAScript, JavaScript is a weakly typed language based upon concepts found in C, Java, and Scheme.  

JavaScript is executed using an interpreter at runtime instead of compiling it into a machine specific binary at build time.
This has the advantage of making JavaScript very portable, but also allows for many errors, such as using an undefined variable

In 1995 Netscape (the maker of the popular browser Navigator) decided to add the ability to script web pages. The initial implementation was led by Brendan Eich and given the name JavaScript. JavaScript turned the previously static web into an interactive experience where a web page could dynamically change based upon a user's interaction.

Below is an example of a simple JavaScript program that combines variables and prints out the result from CS 260 Webprogramming MLS site:

const join = (...a) => {
  return a.reduce((accumulator, currentValue) => accumulator + currentValue);
};

console.log(join(1, 2));
console.log(join('hello', ' ', 'world', '!'));


There is three primary ways to include JavaScript in HTML: using a < script > block for internal code, the src attribute to link an external file, and inline event attribute handlers for direct interaction.

Linking an external .js file is excellent for keeping projects organized and your code reusable. Internal blocks and inline handlers are often used for quick scripts or specific event triggers, like the onclick attribute.

One of the simplest ways to debug JavaScript code is to insert console.log functions that output the state of the code as it executes.

Special bonus in website perfomance:
When Adding JavaScript to HTML via external files, professional developers use minification to optimize performance.

What it does: Removes whitespace, comments, and shortens variable names to reduce file size.
Why use it: Faster load times for users.
Naming Convention: Minified files usually end in .min.js (e.g., app.min.js).
Debugging: Use Source Maps to link the minified code back to your readable "source" code in browser DevTools.
Implementation Example:


<!-- Development: Use the readable version -->
<script src="js/main.js"></script>

<!-- Production: Use the minified version for speed -->
<script src="js/main.min.js"></script>

Note that while minification is great for professional websites, it creates unnecessary hurdles while you are still learning the basics of Adding JavaScript to HTML.

Console
The console object prints to the debugger console (browser dev tools or VS Code), not your operating system's terminal.

    console.log('hello %s', 'world');                  // hello world
    console.log('%c Big green', 'font-size:1.5em; color:green;');

%s fills in a string and %c adds CSS styling to the text.
console.time('label') and console.timeEnd('label') tell you how long the code in between took. Both need the same label.
console.count('a') counts how many times that line has run.

console.log is quick for checking a value, but for complex logic a debugger with breakpoints is better because you can pause, step through the code, and look at the call stack without changing your code.

Functions
Functions are first class objects, meaning they can be stored in a variable, passed as a parameter, or returned from another function.
There are no types on parameters. If a parameter isn't passed it is undefined. You can give a default value with =.

    function labeler(value, title = 'title') {
      console.log(`${title}=${value}`);
    }

A function without a return is usually there for a side effect like logging or changing an object.
Anonymous function is a function with no name, usually assigned to a variable or passed into another function.
Inner function is a function declared inside another one, which keeps helper code private.

Arrow functions
A shorter way to write a function: (a, b) => a + b
With no curly braces the value is returned automatically. With curly braces you need return.
To return an object wrap it in parentheses: () => ({ id: 1 })
Arrow functions don't have their own this, they use the this from where they were written. This makes them good for callbacks but bad for object methods and constructors.

A closure is a function plus the variables that were around when it was created, so it remembers them later.

    function makeClosure(init) {
      let value = init;
      return () => ++value;
    }

Debounce only runs a function after events stop for a set amount of time. It uses a closure to keep track of the timeout and resets it every time an event happens. When I counted them, scroll events happened way more than debounce events.

Arrays
Arrays can grow and shrink and hold mixed types. The index starts at 0 and a.length gives the size.
push and pop add and remove at the end and are fast. shift and unshift work at the start and are slow because everything has to be re-indexed.
map makes a new array, filter keeps items that pass a test, reduce combines everything into one value, find gets the first match, every checks if all items pass, and some checks if any pass. sort changes the original array.
Assigning an array to a new variable copies the reference, not the data.

testAll assignment:

    function testAll(input, tester) {
      return input.every(tester);
    }
    console.log(testAll(['apple', 'banana', 'kiwi'], (s) => s.length > 3)); // true

Objects and classes
Objects are name value pairs called properties. Use obj.a or obj['a'], and you can add properties anytime.
Object.keys, Object.values, and Object.entries return arrays of the keys, values, and key value pairs.
Inside an object's method, this refers to the object.
Classes have a constructor that runs when you use new. Putting # in front of a property makes it private. extends is for inheritance and super calls the parent. A child method with the same name as the parent's overrides it.
Adding a property to one object only changes that object, not the whole class.

Destructuring
Pulls values out of an array or object into variables.

    const [b, c, ...others] = [1, 2, 4, 5];  // b=1, c=2, others=[4,5]
    const { a, c } = obj;                     // by property name
    const { a: count } = obj;                 // rename
    const { b = 22 } = {};                    // default value

Useful for React props and state, pulling a few fields out of API data, and returning more than one value from a function.

setTimeout and setInterval
setTimeout runs a function once after a delay in milliseconds. setInterval runs it over and over.
Code keeps running after you call them, they don't pause anything.
Stop them with clearTimeout or clearInterval using the ID they return.

    const interval = setInterval(() => console.log('tick'), 1000);
    setTimeout(() => clearInterval(interval), 5000);

The delay is a minimum, the callback waits until the current code finishes.

JSON
JavaScript Object Notation, created by Douglas Crockford, is a format for storing and sending data. It is always UTF-8.
Types are string, number, boolean, array, object, and null.
Keys and strings need double quotes. No comments, no trailing commas, no functions or undefined.
JSON.stringify turns an object into a JSON string and JSON.parse turns it back. undefined and functions get dropped.
Dates are stored as ISO strings like "2023-10-27T10:30:00Z".

localStorage
Saves data in the browser that stays even after the page or browser is closed. Also good as a cache if the server is down.
setItem, getItem, removeItem, and clear.
Everything is stored as a string, so use JSON.stringify and JSON.parse for objects and arrays.

    localStorage.setItem('user', JSON.stringify(user));
    const user = JSON.parse(localStorage.getItem('user'));

You can see it in dev tools under Application > Local Storage.
About a 5MB limit. Never store passwords or tokens there because any script on the site can read it.
sessionStorage works the same way but clears when the tab closes.

## Node.js
In 2009 Ryan Dahl created Node.js as the first successful application for deploying JavaScript outside of a browser.

You can execute a line of JavaScript with Node.js from your console with the -e parameter.
One example: node -e "console.log(1+1)" which outputs 2

While you could write all of the JavaScript for everything you need, it is always helpful to use preexisting packages of JavaScript for implementing common tasks.

Another example
Location: ~/CS260/startup/npmtest
Entry Point: index.js (defined in package.json)
Command: node index.js
Purpose: Runs the JavaScript code through the Node engine and prints any results (like console.log) to the console.

There is also package.json.
 This file contains three main things Firstly Metadata about theproject such as its name and the default entry JavaScript file, 2 commands (scripts) that you can execute to do things like run, test, or distribute your code, and 3 packages that this project depends upon.

To update package.json you can install the package using npm install followed by the name of the package. 
Finding packages is as easy as going to the NPM website
Then using npm install <your-package name here> 

If you rexamine the contents of the package.json file you will see a reference to the newly installed package dependency. If you decide you no longer want a package dependency you can always remove it with the npm uninstall <package name here> console command.

Make sure you include node_modules in your .gitignore file as this will start getting big quickly.

When you clone your source code from GitHub to a new location, the first thing you should do is run npm install in the project directory. This will cause NPM to download all of the previously installed packages and recreate the node_modules directory.

The package-lock.json file tracks the version of the package that you installed. That way if you rebuild your node_modules directory you will have the version of the package you initially installed and not the latest available version, which might not be compatible with your code.

With NPM and a package of your choice installed, you can now use this package in a JavaScript file by referencing the package name as a parameter to the require function. This is then followed by a call to the object in the example they use joke so the objects joke getRandomDadJoke function to actually generate a joke. 

Node.js is part of the backend running on EC2 webservice in Ohio
You can start Node with the watch option. This causes Node to watch all your source code files and automatically reload itself if anything changes. Which is helpful for live reloading.

For example use: node --watch main.js

We will be using the web framework React.

However below are some other common ones

Vue combines HTML, CSS, and JavaScript into a single file. HTML is represented by a template element that can be aggregated into other templates.

Like Vue, Svelte combines HTML, CSS, and JavaScript into a single file. The difference here is that Svelte requires a transpiler to generate browser-ready code, instead of a runtime virtual DOM.

As for React
React combines JavaScript and HTML into its component format. CSS must be declared outside of the JSX file. The component itself leverages the functionality of JavaScript and can be represented as a function or class.

A toolchain is a collection of distinct software development tools that are linked together to perform a complex task, most commonly the transformation of source code into a functional application. Instead of a single monolithic program, a toolchain relies on a pipeline where the output of one utility becomes the input for the next


 A standard toolchain generally includes the following components:

Compiler: Translates high-level source code into assembly language or intermediate representation.
Assembler: Converts assembly code into machine-level object files (binary data).
Linker: Combines multiple object files and external libraries into a single executable or shared library.
Debugger: Allows developers to observe the execution of the program to identify and fix logic errors.
Build Automation (e.g., Make, Cargo): Orchestrates the execution of the various tools in the correct order.

Some common functional pieces in a web application tool chain include:

Code repository - Stores code in a shared, versioned location.
Linter - Removes, or warns of, non-idiomatic code usage.
Prettier - Formats code according to a shared standard.
Transpiler - Compiles code into a different format. For example, from JSX to JavaScript, TypeScript to JavaScript, or SCSS to CSS.
Polyfill - Generates backward compatible code for supporting old browser versions that do not support the latest standards.
Bundler - Packages code into bundles for delivery to the browser. This enables compatibility (for example with ES6 module support), or performance (with lazy loading).
Minifier - Removes whitespace and renames variables in order to make code smaller and more efficient to deploy.
Testing - Automated tests at multiple levels to ensure correctness.
Deployment - Automated packaging and delivery of code from the development environment to the production environment.


## HTML Service

A web server is a computing device hosting a web service that knows how to accept incoming internet connections and speak the HTTP application portal

Every web server allows for access to multiple services by referring to a different port number for each service
A service gateway, or sometimes called a reverse proxy us a simple web service that listens on common HTTPS port 443.

Serverless functionality is where the server is conceptually removed from the architecture and you just write code that represents single service endpoint. 

That endpoint is loaded through an gateway that maps a web request to the endpoint. The gateway automatically scales the hardware needed to host the serverless endpoint based on demand. This reduces what the web application developer needs to think about down to a single independent endpoint.
 
A web server receives an HTTP request and sends back a response: a file, generated data, or a status code like 404.

To make a web service request, we supply the URL of the web service to the fetch function that is built into the browser.

Our web service will provide the static frontend files along with functions to handle fetch requests for things like storing data persistently, providing security, running tasks, executing application logic that you don't want your user to be able to see, and communicating with other users. The functionality provided by your web service represents the backend of your application.

Functions provided by a web service are generally called endpoints or apis 

The Uniform Resource Locator (URL) represents the location of a web resource. 

The first line of the HTTP request contains the verb of the request, followed by the path, parameters, and anchor of the URL and then version of HTTP being used

Most common http verbs

GET	Get the requested resource. This can represent a request to get a single resource or a resource representing a list of resources.
POST	Create a new resource. The body of the request contains the resource. The response should include a unique ID of the newly created resource.
PUT	Update a resource. Either the URL path, HTTP header, or body must contain the unique ID of the resource being updated. The body of the request should contain the updated resource. The body of the response may contain the resulting updated resource.
DELETE	Delete a resource. Either the URL path or HTTP header must contain the unique ID of the resource to delete.
OPTIONS	Get metadata about a resource. Usually only HTTP headers are returned. The resource itself is not returned.


HTTP standard status codes

1xx - Informational.
2xx - Success.
3xx - Redirect to some other location, or that the previously cached resource is still valid.
4xx - Client errors. The request is invalid.
5xx - Server errors. The request cannot be satisfied due to an error on the server.

The format of the body of an HTTP request or response is defined by the Content-Type header.

HTTP itself is stateless meaning one HTTP request doesn't know anything about a previous or future request

Use 401 when the user isn't authenticated, and 403 when they're authenticated but not authorized.

Using public APIs allows developers to create mashups of applications that combine data from multiple sources to provide a unique and valuable user experience.

A web service is usually divided up into multiple service endpoints. Each endpoint provides a single functional purpose

Service end points are often called an Application Programming Interface API

GraphQL allows the client to define the specific shape of the response to prevent over-fetching, whereas REST typically returns fixed data structures from resource-specific endpoints

RPC is action-oriented, exposing server functions as individual endpoints (usually via POST) which tightly couples the client to the server's internal code. REST is resource-oriented, using unique, human-readable URLs and standard HTTP verbs (GET, POST, PUT, DELETE) to manage objects, making it highly compatible with native web caching infrastructure. GraphQL is data-oriented and uses a single endpoint where the client submits a custom query to fetch precisely the fields it needs in a single request, preventing over-fetching but shifting the processing burden and resource consumption to the server.

RegExp Methods
regex.test(string): Returns true or false.
regex.exec(string): Returns an array of information or null. Essential for looping through global matches

String Methods
str.match(regex): Returns an array of matches.
str.matchAll(regex): Returns an iterator of all matches, including capturing groups (requires g flag).
str.replace(regex, replacement): Replaces matches with a string or the result of a function.
str.search(regex): Returns the index of the first match, or -1.
str.split(regex): Breaks a string into an array using the regex as a delimiter.

Advanced Javascript Flags

g Global Finds all matches rather than stopping after the first
i Case sensetive Ignores case (e.g., /[a-z]/i matches "A").
m	Multiline	^ and $ match start/end of lines, not just start/end of string.
s	DotAll	Allows . to match newline characters (\n).
u	Unicode	Enables full Unicode support and handles surrogate pairs.
y	Sticky	Matches only from the index indicated by the lastIndex property.

When using the global (g) or sticky (y) flags with exec() or test(), the RegExp object maintains state in the lastIndex property

WARNING Reusing the same global regex instance on different strings without resetting lastIndex = 0 can give unexpected results


Assertions 
These are often called lookarounds they are zero-width tests that match a position in the text rather than actual characters. 
They are necessary when you need to match a pattern based on its context—what comes before or after it—without including that context in the match result.

There's a few groups:
Positive Lookahead: Matches a group after the main expression without including it in the result.
Example:
/\d+(?=%)/ matches "100" in "100%".

Negative Lookahead ((?!...)): Matches only if the main expression is not followed by the group.
Example:
/\d+(?!%)/ matches "100" in "100 dollars"
Positive Lookbehind ((?<=...)): Matches a group before the main expression.
Example:
/(?<=\$)\d+/ matches "100" in "$100".
Negative Lookbehind ((?<!...)): Matches only if the main expression is not preceded by the group.
Example:
/(?<!\$)\d+/ matches "100" in "€100".

Capturing Groups/Backreferences
Capturing Groups () Parantheses here create a group which can be accessed later
Named Capturing Groups - Assigns a name to a group for easier access via the groups property result

Non-capturing Groups (?:...): Groups characters for quantification or alternation but does not "remember" the match, improving performance.

Backreferences (\n) - Refers back to a previously captured group within the same regex

A variadic function is a function that accepts an indefinite number of arguments it's the description of a function  rest is like the tool/syntax used to achieve that behavior 

Rest gathers multiple arguments into arrays 

Spread does the opposite of rest. It take an object that is iterable (e.g. array or string) and expands, or spreads, it into a function's parameters. 
The spread operator creates a shallow copy of an object or array.

## 502 errors (deployment)

A 502 means Caddy got my request but the Node service behind it did not answer.
It is a backend problem, not an HTML/CSS one.

Caddy proxies each subdomain to a port on localhost. Simon is 3000, my startup is 4000.
If index.js listens on the wrong port, Caddy has nothing to talk to.

Debug order, after `ssh -i ~/keys/cs260.pem ubuntu@quantumsanctuary.click`:

1. `cd ~/services/startup` then `ls` to check the files actually arrived
2. `node index.js` and read the error directly
3. `pm2 describe startup` to see the script path, port args, and status
4. `pm2 logs startup` for the crash output

Causes I should check first:
- backend dependency installed into the root package.json instead of service/package.json,
  so node_modules on the server is missing express or cookie-parser
- file not named exactly `index.js` (lowercase)
- missing service/package.json entirely

The project has two separate applications with two package.json files: frontend at the
root, backend in service/. They install independently.

Fixing something by hand on the server only lasts until the next deploy. 

In the context of web security, what is Cross-Origin Resource Sharing (CORS)?


A mechanism that uses HTTP headers to allow a server to indicate any origins other than its own from which a browser should permit loading resources.

Authentication verifies who a user is, while authorization determines what that authenticated user is allowed to do or access.

An authentication token is a piece of data stored on the user's device (often inside a cookie) that proves the user has already successfully logged in, allowing the web service to identify them on subsequent requests without forcing them to re-enter their credentials every time.


Automated integration processes, called continuous integration (CI) processes, checkout the application code, lint it, build it, test it, stage it, test it more, and then finally, if everything checks out, deploy the application to the production environment, and notify the different departments in the company of the release.

The -k parameter provides the credential file necessary to access your production environment. The -h parameter is the domain name of your production environment. The -s parameter represents the name of the application you are deploying (either simon or startup).

1. ssh "-i" $key ubuntu@$hostname << ENDSSH
	• ssh: Initiates a secure remote connection.
	• "-i" $key: Specifies the identity file (private SSH key) stored in the $key variable for authentication.
	• ubuntu@$hostname: Logs in as the ubuntu user on the server address stored in $hostname.
	• << ENDSSH: Starts a "here document" (heredoc). Everything between this line and the closing ENDSSH is passed directly into the remote server's terminal as standard input, rather than executing on your local machine.
2. cd services/${service}
	• Changes the working directory on the remote server into the specific folder for the service named in the ${service} variable. (Note: Because ENDSSH is unquoted, ${service} is evaluated using the variable from your local environment before being sent to the server).
3. npm install
	• Reads the package.json file inside that directory and installs or updates any required Node.js dependencies.
4. pm2 restart ${service}
	• Uses PM2 (a Node.js process manager) to stop and restart the running application matching the ${service} name so your updated code and dependencies go live.
5. ENDSSH
	• Marks the end of the heredoc block, signaling to the remote server that there are no more commands to run and closing the SSH session.


## Storage services

Do not store uploaded files on my own server. The disk is only 8 GB, the server is
replaceable at any time so anything saved on it is lost, it is not backed up, and with
more than one server the upload and the download can land on different machines.
Use a storage service instead (S3, Google Cloud Storage). Never commit credentials.

## Uploading files

Frontend: `<input type="file">`, wrap the file in `FormData`, POST it.
Backend: the `multer` package reads it off the request.

Two things multer is doing that matter: `limits: { fileSize: 64000 }` caps the upload,
and the `filename` callback generates my own name instead of trusting the one the user
sent. Trusting the uploaded name lets someone write wherever they want on the server.

## Data services (MongoDB)

Mongo stores JSON documents in collections, no fixed schema, so fields can be added
without a migration. Atlas has a free shared cluster, no card needed.

Credentials go in `dbConfig.json` and that file goes in `.gitignore`. It is never
committed, so it has to be copied to the production server separately. A missing
dbConfig.json on the server is a common cause of a 502 on the Login/DB deliverable.

Set Atlas network access to allow connections from anywhere, or the AWS server cannot
reach it.

```js
const url = `mongodb+srv://${config.userName}:${config.password}@${config.hostname}`;
const client = new MongoClient(url);
const collection = client.db('sanctuary').collection('users');

await collection.insertOne(doc);
await collection.find(query).toArray();
await collection.updateMany(query, { $set: { field: value } });
await collection.deleteMany(query);
```

Ping the database on startup so a bad connection string fails immediately instead of
on the first request:

```js
await db.command({ ping: 1 });
```

## Frontend Testing

Testing frontend code is challenging because it requires a real browser environment to account for asynchronous execution, network flakiness, and unpredictable human behavior (like rapid clicking or switching tabs).

Key Takeaways
The Challenge: Unlike server-side code, UIs must handle varying viewport sizes, different browser engines, and "human factors" such as random refreshes or multiple open tabs.
Playwright: A modern automation framework by Microsoft. It is favored for being less "flaky" (unpredictable failures) and faster than older tools like Selenium.
Cross-Device Testing: Since you can't own every device, services like BrowserStack provide access to physical hardware (iPhones, Androids) in data centers to verify your UI.
Efficiency: Automated testing prevents the need for manual "re-testing" every time you make a small change.

The Playwright workflow begins by initializing the framework using npm init playwright@latest, which sets up your test directory and configuration files. Next, you customize the playwright.config.ts file to define your test environment, such as setting the baseURL to your local dev server and selecting browser drivers like Chromium. Once configured, you write test cases in files ending in .spec.ts, using async functions to navigate pages with page.goto() and assertions like expect() to verify that specific text or elements appear. Finally, you run your suite using npm test, which launches a headless browser to execute your scripts and reports whether your UI behaves as expected.

Key Workflow Commands
Initialization: npm init playwright@latest
Browser Install: npx playwright install --with-deps chromium
Execution: npm test

Using the VS Code Playwright extension is highly recommended during this workflow; it allows you to record new tests directly in the browser and debug failures with a single click, making the "test-fail-fix" cycle much faster.


## Backend Testing

Core Concepts of Backend Testing
API Validation: Checking that endpoints (like /api/auth) return the correct status codes (e.g., 200 OK, 409 Conflict) and data payloads.
Separation of Concerns: You must export your Express app without calling .listen() in the same file. This allows the testing framework to start the server environment on demand.
Assertions (Matchers): Using expect() to compare the "actual" result from the server against the "expected" result.
Test-Driven Development (TDD): A methodology where you write the test before the actual code. If the test passes, the feature is done.
Why It Matters
Efficiency: It is faster and more reliable than UI testing because it doesn't require a browser or DOM rendering.
Confidence: High coverage (the percentage of code lines executed during tests) ensures that changes to the codebase don't break existing functionality.

Architecture: Export your Express app from service.js and import it into index.js. This allows your test suite to start the service independently.
Supertest: Use the supertest package to mock HTTP requests (e.g., await request(app).get('/path')).
Matchers:
.toBe(val): Tests exact identity (primitives).
.toEqual(obj): Tests "deep equality" (objects and arrays)
It recursively checks every field of an object or array for deep value equality rather than checking if they are the exact same instance in memory..
Coverage: Use jest.config.json to ensure a high percentage (e.g., 80%) of your code is actually exercised by tests.
TDD: Write your tests before your code to define the expected behavior and ensure future changes don't break existing features.

## Websocket

Websocket was made in 2011 to overcome HTTP limitations of the client-server model. In standard HTTP, the server cannot talk to the client unless the client asks first.
Before WebSocket, developers used workarounds to simulate real-time updates:

Polling: The client frequently pings the server to ask, "Is there new data?"
Long Polling: Keeping a connection open for a long time waiting for a server event.

These methods were inefficient and resource-heavy.
So WebSocket solves this by being fully duplexed, this means that once the connection is "upgraded" from HTTP, both parties can send data at any time.

Websocket connections are only between two parties still however.

Sticky Sessions: Load balancers must ensure a client stays connected to the same server.
Synchronization: If User A is on Server 1 and User B is on Server 2, the servers need a back-end mechanism (like Redis) to pass messages between them.
To keep these connections from "rotting" or wasting memory on dead links, developers use heartbeats (ping/pong) to terminate inactive sockets.

WebSocket connections can be dropped by firewalls, proxies, or load balancers if they are idle for too long. To prevent this, implement a "heartbeat" (ping/pong) mechanism to ensure the connection remains active.

When a connection closes Websocket API provides a numeric code and a reason such as:
1000: Normal Closure.
1001: Going Away (e.g., server shutdown or browser tab closed).
1006: Abnormal Closure (connection lost without a close frame).
There's 15 codes in total in use 1004 is currently a placeholder it's not in use.

Always use wss:// (WebSocket Secure) in production. It uses TLS/SSL to encrypt the data stream. This protects data, Man-In-The-Middle attacks and ensures that transparent proxy servers do not interfere with or block the WebSocket traffic.

HTTP is a client-server architecture in which the client always initiates a request, and then the server responds, whereas WebSocket has a peer-to-peer architecture connection, which allows any party to send data at any time.
WebSockets are stateful. The server must keep track of every active connection in memory. This differs from RESTful APIs, which are stateless.  HTTP is also stateless.
HTTP has a Request-Response communication; it's a one-way, at-a-time flow, whereas WebSockets allow asynchronous two-way communication. 
WebSockets starts as a standard HTTP request. To establish a connection, the client sends an "Upgrade" header to the server. If the server supports the protocol, it responds with an HTTP 101 status code (Switching Protocols). Once  successful, the TCP connection remains open, and both parties can send data at any time.

The WebSocket doesn't get its own server or its own port. `peerProxy.js` grabs
the HTTP server object that `app.listen()` returns and listens for its
`upgrade` event. The `ws` package gets created with `{ noServer: true }` and
you hand it the upgrade yourself. So HTTP and WebSocket share one port. That's
why Caddy needed no extra config

Vite needs its own proxy rule for `/ws`, and this one can't be a plain string
like the `/api` rule is. It has to be an object with `ws: true`. Otherwise the
upgrade request gets proxied as normal HTTP, the connection never establishes,
and it looks like your server is broken when it isn't. This only matters in
development, since in production the service serves the frontend itself and
there's no proxy involved.

The client has to pick its protocol from the page instead of hardcoding it:
`window.location.protocol === 'https:' ? 'wss' : 'ws'`. If you hardcode `ws://`
it works fine on localhost and then breaks the moment you deploy, because a
page served over HTTPS isn't allowed to open an insecure socket.

The server keeps its connections in a plain array and loops over it to
broadcast. That array lives in one process's memory, which is the actual
reason a second server instance wouldn't know about the first one's clients.

For debugging: DevTools, Network tab, WS filter, click the connection, then
Messages. You see every frame going each direction as it happens. Much better
than adding console.logs.

## Security 

Some key concepts I want to note down

Attack Surface & Vector: The "surface" is all exposed parts an attacker can touch (ports, endpoints); the "vector" is the method they use to get in.
Input Sanitization: Never trust user input. "Clean" data to prevent Injection (SQL) and Cross-Site Scripting (XSS).
Defense in Depth (Layered Security): Don't rely on one safeguard. Use network security, encrypted storage, and physical security together.
Least Required Access: Only give users and services the bare minimum permissions needed to function.
Secure Session Management: Protect session IDs using HttpOnly (prevents JS access), Secure (HTTPS only), and SameSite (prevents CSRF) flags.
Rate Limiting: Protect resources from exhaustion (DoS) by capping requests per IP.

In Transit: All sensitive data must be encrypted using TLS (Transport Layer Security) with modern ciphers. Legacy protocols like SSL or early versions of TLS should be disabled.
At Rest: Data should be encrypted using strong symmetric encryption like AES-256. For passwords, one-way cryptographic hashes with "salting" and "peppering" are mandatory to prevent rainbow table attacks.

Common Cryptographic Pitfalls
Using Broken Algorithms: MD5 and SHA1 are no longer secure for digital signatures or password hashing because they are susceptible to collision attacks.
Hardcoded Secrets: Storing API keys or encryption keys in git repositories.
Lack of Salting: Hashing passwords without a unique salt allows attackers to use pre-computed tables to crack passwords instantly.
Insufficient Entropy: Using weak random number generators for generating keys or tokens.

Remediation Strategies
Classify Data: Identify which data is sensitive according to privacy laws (GDPR, CCPA) and apply controls based on classification.
Disable Legacy Protocols: Ensure web servers do not support older versions of TLS (1.0, 1.1) or weak cipher suites.
Automated Scanning: Use Static Application Security Testing (SAST) tools to find hardcoded keys and weak cryptographic functions in the codebase.
Key Rotation: Implement a lifecycle for cryptographic keys, ensuring they are rotated regularly and stored in a Secure Vault (e.g., AWS KMS, HashiCorp Vault).

Without a salt, identical passwords produce identical hashes, so attackers can crack many at once with precomputed tables. Passwords should use a slow, salted algorithm like bcrypt or Argon2.

## Technology Stack 

The collection of technologies that you use to create or deliver your web application is called a technology stack.



What our stack looks like: React for the web framework, talking to Caddy as the web server hosted on AWS, running web services with Node.js, and MongoDB as the database hosted on MongoDB Atlas.




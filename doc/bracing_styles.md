# Common Bracing and Indentation Styles

Code formatting and bracing styles are often a topic of friendly debate among developers.  
Here are some of the most popular styles, illustrated with a `while` loop example.

---

## 🔹 K&R (Kernighan & Ritchie style)

```c
while (x == y) {
    foo();
    bar();
}
```

Key Feature: The opening brace ({) is placed on the same line as the control statement (e.g., while, if, for).
Popularity: One of the most classic and popular styles, widely used in C and often seen in Java.

## 🔹 Allman style

```c
while (x == y)
{
    foo();
    bar();
}
```

Key Feature: The opening brace ({) always starts on a new line and is aligned vertically with the control statement.
Popularity: Very common among C# and some Java programmers.

## 🔹 Horstmann style

```c
while (x == y)
{   foo();
    bar();
}
```

Key Feature: The opening brace ({) is moved to the next line, sometimes with a small indentation, and the code inside is indented further.
Note: The specific indentation shown here is less common than other styles.

## 🔹 GNU style

```c
while (x == y)
  {
    foo();
    bar();
  }
```

Key Feature: Similar to Allman, but the opening and closing braces ({, }) are indented one level inside the control statement.
Popularity: Primarily used in GNU projects.

## 🔹 Haskell style

```c
while (x == y)
{   foo()
;   bar()
;
}
```

Key Feature: Tries to mimic the structure of functional languages (like Haskell) where expressions are often separated by a semicolon (;) on separate lines.

## 🔹 Lisp style

```c
while (x == y) 
{ foo();
  bar(); }
```

Key Feature: The entire block is written on a single line, similar to how expressions or lists are often written in Lisp.
Also known as "one-line bracing" or "compressed style."

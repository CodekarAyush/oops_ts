# 📘 TypeScript Notes

---

# 1. Setting Up a TypeScript Project

## Step 1: Initialize a Node.js Project

```bash
npm init -y
```

This command creates a `package.json` file with default configurations.

---

## Step 2: Install TypeScript

```bash
npm install -D typescript
```

- `-D` means **Development Dependency**.
- TypeScript is only required during development for compilation.

---

## Step 3: Generate TypeScript Configuration

```bash
npx tsc --init
```

This command creates a `tsconfig.json` file, which is the configuration file for the TypeScript compiler.

---

## Step 4: Install Development Dependencies

```bash
npm install -D concurrently nodemon @types/node
```

### Why these packages?

| Package | Purpose |
|----------|----------|
| TypeScript | Compiles TypeScript into JavaScript |
| Nodemon | Automatically restarts the Node.js server whenever the compiled JavaScript changes |
| Concurrently | Runs multiple scripts simultaneously |
| @types/node | Provides TypeScript type definitions for Node.js APIs |

---

# 2. Configure `tsconfig.json`

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist"
  }
}
```

### Explanation

- **rootDir** → Location of all TypeScript source files.
- **outDir** → Destination folder where compiled JavaScript files will be generated.

Project Structure:

```
project/
│
├── src/
│   └── index.ts
│
├── dist/
│   └── index.js
│
├── package.json
└── tsconfig.json
```

---

# 3. Package.json Scripts

```json
"scripts": {
  "build": "tsc",
  "watch": "tsc --watch",
  "serve": "nodemon dist/index.js",
  "dev": "concurrently \"npm run watch\" \"npm run serve\""
}
```

## What each script does

### Build

```bash
npm run build
```

Compiles all TypeScript files into JavaScript.

---

### Watch

```bash
npm run watch
```

Keeps watching the `src` folder and automatically recompiles whenever a file changes.

---

### Serve

```bash
npm run serve
```

Starts the Node.js application using the compiled JavaScript inside the `dist` folder.

Whenever `dist/index.js` changes, Nodemon automatically restarts the server.

---

### Development Mode

```bash
npm run dev
```

Runs both:

- TypeScript Compiler (`tsc --watch`)
- Nodemon Server

at the same time.

---

# 4. TypeScript Compilation Flow

```
TypeScript (.ts)
        │
        ▼
TypeScript Compiler (tsc)
        │
        ▼
JavaScript (.js)
        │
        ▼
Node.js Runtime
        │
        ▼
V8 JavaScript Engine
        │
        ▼
Machine Code
        │
        ▼
Program Output
```

---

# 5. What is TypeScript?

> **TypeScript is a statically typed superset of JavaScript that compiles into plain JavaScript.**

### Keywords Explained

### Statically Typed

Type checking happens **before the code runs** (during compilation).

---

### Superset

Every valid JavaScript program is also valid TypeScript.

TypeScript adds extra features on top of JavaScript.

---

### Compiles into JavaScript

Browsers and Node.js **cannot execute TypeScript directly**.

The TypeScript compiler (`tsc`) converts TypeScript into plain JavaScript.

---

# 6. Why TypeScript?

JavaScript is dynamically typed, which means many type-related bugs are only discovered at runtime.

TypeScript catches these errors during development, making applications:

- More reliable
- Easier to maintain
- Easier to refactor
- Better suited for large-scale projects

---

# 7. Development Flow

```
Write Code (src/index.ts)
        │
        ▼
Save File
        │
        ▼
tsc --watch
        │
        ▼
Compile to JavaScript
        │
        ▼
dist/index.js
        │
        ▼
Nodemon Detects Change
        │
        ▼
Server Restarts Automatically
        │
        ▼
Updated Output
```

---

# Key Takeaways

- TypeScript does **not** run directly.
- TypeScript is compiled into JavaScript.
- Node.js executes JavaScript, **not TypeScript**.
- `tsc --watch` continuously compiles your code.
- Nodemon automatically restarts the application whenever the compiled JavaScript changes.
- `npm run dev` provides a complete development environment by running the compiler and the server simultaneously.

## functions 

- void : a function do not return anything 
- never : a function will not end normally 
- ? : use to make a function parameter optional 


## oops 
- class excution makes the constructor executed first 
to create a variable in a class . u can use .... public var1 :name . its important to make it public for sometime. 

- but their is a problem we can change the value by accessing directly in a class and chage the value. which is a problem . 


## this keyword

- the variable (property) or functions (method) inside a class can only be access by using this keyword , this is having the refrence of current object 


## Access modifiers 
- there is a keyword 'private' we will make any variable private and can only be accessible inside the class . but typescript only gives u error , still it will change . 

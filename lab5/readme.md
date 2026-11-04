# Project setup

1. create two folder frontend and backend
2. go to frontend `cd frontend`
   - type `npm create vite@latest`
   - press `Y` if asked to install
   - enter `.` in project name
   - select 'react' as framework from arrow key
   - select JavaScript from variant by arrow key
   - select ESLint by arrow key
   - select Yes and press enter

3. setup tailwind in react project
   - install tailwind css using `npm install tailwindcss @tailwindcss/vite`
   - open vite.config.js as below image
     ![alt text](image.png)
   - remove all contents of index.css then write `@import "tailwindcss"` top of index.css

4. In react style can be added into html by className because class is a pre defined keyword in react.
5. when js function returns directly html contents, called components.
6. Rules of Components

- start with capital letters.
- it must return html.
- must be closed at the calling time.
- it can be used anywhere any times.
## React Component 
- ant web app is build by different components.
- it is special type of js function that must return html contents.
- it may call user defined html tags.
- it must be called inside angle <> 
- must be closed </>
- the first char must be capital letter

# React + Vite
1. cd lab5
2. cd frontend
3. npm create vite@latest
4. app.jsx delete prev content 
5. app.jsx (made function and exported it )
# rect components 
1. js function that must return html contents 
2. file name must be saved with .jsx
3. file name must start with capital letter eg .App , Book ,User , Product , Productlist 
4. component can be called as html tag 

5. 


# useState 
it is a function of react packages thet will manages page state 
state means update on page (html) of anything like button click , validation error , variable value change etc.
it returns teo things 
1. A variable 
2. A function 
`const[islogin , setlogin ] = useState (false);`
`const [count , setCount ] = useState (0)`
`const [products , setProducts ] = useState ([])`
`const [error,setError] =useState();`
`const[loading , setloading] = useState

# useEffect 
it is a function in react package that will automatically execute some codes after page load it also contains a dependency array that will tell how many times useeffect will execute if it is blamk then it execute only once 

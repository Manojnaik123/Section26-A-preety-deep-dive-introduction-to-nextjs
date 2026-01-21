# 429 Module introduction 
### This section is about full stact application 
### The application is still controlled with react which then seamlessly blends with the backend. 

# 430 Cerating a nextjs project 
### download the project in the recourses of the lec

# 431 Understanding file based routing and react server components. 

### the app folder is most imp folder in here. 
#### It is here where we will create the pages we want to show in the web app. 

#### In it we have a page.js file. 
#### The file name page.js simple tyell nextjs js that it should render a page. 
### the special thisng about this comp is that it is a seerver component. 
#### For example if we add a log statement in the comp we will seee that we will not see this log in browser, instead we will see it in the trminal where we ran app. 

# 432 Adding Another route via file system 
#### in react router we hused to define the route with its respective file. But this is not the case with the nextjs. Here app folder plays a direct role. 

### For example to have a about route we can simply create a about folder and add a page.js file inside it. this will automatically create the route. 

# 433 Navigating Between Pages 
### If we add a anchor tag to the '/' route to navigate to the about us page, after clicking the about us section we will see that we will be navigates to the about us page. 

### But this approach has a flaw. the pages gets reloded. The disadvantages is that we now do not have a single page application. 

### But nextjs provide us an opption to navigate between page without needing to reload the page. 
### this is by using link from nextjs 

```jsx
import Link from 'next/link';
export default function Home() {
  retu.....
           .
      <Link href="/about">about us </Link>
    </main>
  );
}
```

# 434 working with pages and layout 

### layout is the wrapper and the pages are the content. 
### we can also add layouts to other folder or routes but the layout will be applicable to pages with in the folder. 

# 435 Reserved Files names, custom components & how to organise a nextjs project. 
### there is also a globalcss file. this file is being imported by the layout.js file. and it will be availabe for every pages in the project. 

### Icon.png will be used as fallback image everywhere. 

### apart from these reserved files we can also create other components as we want. anywhere in the project. And we also name the pages and other components with jsx extension. 

![alt text](image.png)

### We can also move the components outside the app folder. 
### there is another feature unloced with the nextjs is that we can use '@' symbol to refer to the root project. 

![alt text](image-1.png)

# 436 Reserved FileNames 

```text 
/Reserved Filenames
As you already learned, there are some reserved filenames when working with NextJS.

Important: These filenames are only reserved when creating them inside of the app/ folder (or any subfolder). Outside of the app/ folder, these filenames are not treated in any special way.

Here's a list of reserved filenames in NextJS - you'll, of course, learn about the important ones throughout this section:

page.js => Create a new page (e.g., app/about/page.js creates a <your-domain>/about page)

layout.js => Create a new layout that wraps sibling and nested pages

not-found.js => Fallback page for "Not Found" errors (thrown by sibling or nested pages or layouts)

error.js => Fallback page for other errors (thrown by sibling pages or nested pages or layouts)

loading.js => Fallback page which is shown whilst sibling or nested pages (or layouts) are fetching data

route.js => Allows you to create an API route (i.e., a page which does NOT return JSX code but instead data, e.g., in the JSON format)

You also find a list with all supported filenames & detailed explanations in the official docs: https://nextjs.org/docs/app/api-reference/file-conventions
```

# 437 Confuguring Dynamic Routes & Using Route
### Now, we know how route works, before we dive into the main project we will look at another important feature. ie dynamic routes. 

### Imagine we have a blog route that shows all the blogs. if we want to create the blogview page then, we might think that we have to create new folder for each and every file. 

### However, we can create a dynamic route to the blog folder. 
### The dynamic route is a route ehich is defined only one and is capable of rendering different blogposts. with different data. 
#### this is how we will create a dynmic route. 
![alt text](image-2.png)

### we can access the params in the pafe of the slug folder, this way 
#### Here param is the default prop created by nextjs
```jsx
export default function BlogPostPage({params}){
    return (
        <main>
            <h1>Blog Post {params.slug}</h1>
        </main>
    )
}
```
#### With these changes we will that the routes will change as we expected. 

# 438 onwards to the main project:: the foodies app. 
### install the project attached to the resourcess. 
### this project is similar to previous ones but tutor has removed the pages we created previously. 
### in this project there are new images in the assets and the pubils also. 

# 439 Excersise: Your Task
### create three routes 
#### /meals
#### /meals/share
#### /community 

### Also
#### /meals/[slug]

# 440 Solution for prev lec 
### its simple as we learnt above. 

# 441 Revisiting the concept of layouts 
### React allows us to add nested layouts to our pages. this nested layout will only be specific to thir folder. it cannot wrap elements that are outside the folder. 

# 442 Adding a custom Component to a layout
### we can add the components whre ever we want. Tutor prefers to store these components in the seperate folder out side the app folder. This way, the components will be seperate from routes. 

### we will create a components folder in the main folder and add new file named main-header.js 
### here will will add below code 
```jsx
import Link from 'next/link';
import logoImg from '@/assets/logo.png';

export default function MainHeader() {
    return (
        <header>
            <Link href='/'>
                <img src={logoImg.src} ></img>
                Next level food
            </Link>
            <nav>
                <ul>
                    <li>
                        <Link href='/meals'>Browse Meals</Link>
                    </li>
                    <li>
                        <Link href='/community'>Foodies community</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
```
### After this, we will imoprt this comp in the main layout and add it above children. 
### this way, this main-header comp will be available through out the ppages. 
### Although the styling will not be the best. We will chaneg it in next lecture. 

```jsx
import './globals.css';

import MainHeader from '@/components/main-header';

export const met..

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div ...
               .
               .
            ></path>
          </svg>
        </div>
        <MainHeader />   // here
        {children}
      </body>
    </html>
  );
}

```

# 443 Styling Nextjs project: your options & Using CSS modules 
### While stying the nextjs project we have got different approaches as the react apps. 
### one option is global.css 
### Another option is tailwind 
### Instead, in this project we will focus on the Css modules- scoping specific styles styles for compe with special file names. 

### we will save the css files with .module.css and then import these css files and work on them. 
### So, add the css file attached to the lec beside the main-header.js comp. 
### after that import the module.css file.
```jsx
import classes from './main-header.module.css'
```
```jsx
<header className={classes.header}>
            <Link href='/' className={classes.logo}>
                <img src={logoImg.src} ></img>
                Next level food
            </Link>
            <nav className={classes.nav}>
                <ul>
                    <li>
                        <Link href='/meals'>Browse Meals</Link>
                    </li>
                    <li>
                        <Link href='/community'>Foodies community</Link>
                    </li>
                </ul>
            </nav>
        </header>
```

# 444 optimizing images with the nextJS Image
### Previously we used regular img tag for the navbar image, this is not bad but in nextjs we got better option. 
### in nextjs we have special element <image> it is better than img refer docs for more features. 
### This element makes the image loading and rendering effecient. It also makes sure we do not see content flickering and content shift in the ui. 

#### main-header.jsx
#### priority tag makes the img to load with priority. 
```jsx
import Image from 'next/image';

export default function MainHeader() {
    return (
        <header className={classes.header}>
            <Link href='/' className={classes.logo}>
                <Image src={logoImg} alt='image' priority></Image>  {/* we do have to add th src we can pass hte obj */}
                Next lev
```

# 445 Using More custom components. 
### We will start adding more components to our project. 
#### ge the div with header-background and put it in the new main-header-background.js file 
### we will also extract the css of this part from the global.css and it to new module.css
### also tweek the css file and add classes to the elements and import in the layout.js file and use it. 
### instead we can also add it in the min-heaer, this is what we will do this here. 
### further we will also make a header folder inside the components folder and move everything into it. tomake structuremanagebale. and make changes the import path. 
### with these changes we will see that the app running as expected. 

```jsx
import classes from './main-header.background.module.css';

export default function MainHeaderBackground() {
    return (
        <div className={classes['header-background']}> {/* className={classes.header-background} this is invalid so we used other approach */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop
                            offset="0%"
                            style={{ stopColor: '#59453c', stopOpacity: '1' }}
                        />
                        <stop
                            offset="100%"
                            style={{ stopColor: '#8f3a09', stopOpacity: '1' }}
                        />
                    </linearGradient>
                </defs>
                <path
                    fill="url(#gradient)"
                    d="M0,256L48,240C96,224,192,192,288,181.3C384,171,480,181,576,186.7C672,192,768,192,864,181.3C960,171,1056,149,1152,133.3C1248,117,1344,107,1392,101.3L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
                ></path>
            </svg>
        </div>
    )
}
```

```jsx
import Link from 'next/link';
import Image from 'next/image';
import logoImg from '@/assets/logo.png';

import classes from './main-header.module.css'
import MainHeaderBackground from './main-header.background';

export default function MainHeader() {
    return (
        <>
            <MainHeaderBackground />
            <header className={classes.header}>
                <Link href='/' className={classes.logo}>
                    <Image src={logoImg} alt='image' priority></Image>  {/* we do have to add th src we can pass hte obj */}
                    Next level food
                </Link>
                <nav className={classes.nav}>
                    <ul>
                        <li>
                            <Link href='/meals'>Browse Meals</Link>
                        </li>
                        <li>
                            <Link href='/community'>Foodies community</Link>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    )
}
```
```jsx
import './globals.css';

import MainHeader from '@/components/main-header/main-header';


export const metadata = {
  title: 'NextLevel Food',
  description: 'Delicious meals, shared by a food-loving community.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MainHeader />  
        {children}
```

# 446 Populating the starting page content
#### previously we have worked with the header no we will look at the main content. 
### We will make changes in the home page accordingly.
### we can find this file in the lec and also add the module.css for  and use its classes.

```jsx
import Link from 'next/link';
import classes from './page.module.css';

export default function Home() {
  return (
    <>
      <header .
      .
      .
        </section>
      </main>
    </>
  );
}
```

# 447 preparing an image slideshow. 
### to keep the home page lean we will create another component in the component folder. 
### this new component is attached to the lec imageslideshow and its css

### if we do these changes and import the comp in the home page we will runf into an error
### This err says that ##### You're importing a component that needs `useEffect`. This React Hook only works in a Client Component. To fix, mark the file (or its parent) with the `"use client"` directive.

### we will learn in lext lec about it. 

# 448 React Server Components and client components. 
### in most react apps which we are using vite we are using client comp out of the box. in these frame works rect js is pure client side project. 

### with next js this changes bcoz it is full stack. Code alo runs in teh backend. 
### No matter they are comp, element or standard components they are only rendered on teh server. 
## This is wy they are called # React server component. 

### All teh components are rendered on the backend and in the end pure html code in sent to the client. 

### This is a advantages- the browser has to download less js code. (client side has less code to download.)
### Hence improving the performance of the website. this will also help in seo. 

### however, we sometimes has a feature that should only run in the client side. 
### like- the imageslideshow which has the state useeffect and the timeout function. this timeout func should only run when we visit the page for the first time. 

### By default, in next js we have to explicity tell that we are using the client side. 
## We can do this via "use client" directive top of the component. This will allo us to use the client side features. 

#### image-slideshow.js
```jsx
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

import burgerImg from '@/assets/burger.jpg';
```

# 446 Using client component effeciently
### Now, work ont he community page. 
### Here it is simple that we want to populate it with the dummy data Simply add the code from files attached to the lecture. 

### After this changes we see that comunity page has dummy data. But, now we cannot see that wich page is active. Food cummunity link is not active. 

### if we make this below changes we will see that error related to server and client component. 
### we can resolve it using the 'use clinet'. 
```jsx
'use clinet';

import { usePathname } from 'next/navigation';

export default function MainHeader() {
    const path = usePathname();

    return (
        <>
                          .
                        <li>
                            <Link href='/meals' className={path.startsWith('/meals') ? classes.active : undefined}>Browse Meals</Link>
                        </li>
                        <li>
                            <Link href='/community' className={path.startsWith('/community') ? classes.active : undefined}>Foodies community</Link>
                        </li..
    )
}
```
### however, we need to use the 'use client' as far down the component tree as possible. 
### we need to convert only component to client that needs it. 
### the main-header.js contains lots of markup that dosent need client side rendering.
### So we will create a new file in the main-header folder called nav-link.
### with the below changes the whole page isnt the client but the navlinks are only client. 


#### Remember tutor has also made changes  in the css. he has removed the css of nav links and added to seperate navlink.css 

```jsx
import Link from 'next/link';
import Image from 'next/image';
import logoImg from '@/assets/logo.png';

import classes from './main-header.module.css'
import MainHeaderBackground from './main-header.background';

import NavLink from './nav-link';

export default function MainHeader() {
    return (
        <>
            <MainHeaderBackground />
            <header className={classes.header}>
                <Link href='/' className={classes.logo}>
                    <Image src={logoImg} alt='image' priority></Image>  {/* we do have to add th src we can pass hte obj */}
                    Next level food
                </Link>
                <nav className={classes.nav}>
                    <ul>
                        <li>
                            <NavLink href='/meals'> browse meals </NavLink>
                        </li>
                        <li>
                            <NavLink href='/community'> Foodies community </NavLink>
                        </li>
                    </ul>
                </nav>
            </header>
        </>
    )
}
```

```jsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import classes from './nav-link.module.css';

export default function NavLink({ href, children }) {
    const path = usePathname();
    return (
        <Link
            href={href}
            className={
                path.startsWith(href)
                    ? `${classes.active} ${classes.link}`
                    : classes.link}
        >
            {children}
        </Link>
    )
}
```

# 450 Outputing meals data & images with unown dimensions. 
### the Image element of nextjs in the meal-item here the images are added dynamically nextjs will not be resolve the width and height of the image at the build time. this is why we will use the fill prop. 
### fill tells the next js to simply fill the remaining space. 

### added the files attched to lec and made some changes. 
### in the main meals page will will use the element and set the meals value to [] emty meals as we do not have these meals. 

# 451 Setting up a SQLite Database 
#### add the initdb.js file in the root of the folder and run this .js file with node. With this, we will see a meals.db file in the folder. 

# 452 fetching data by leveraging nextjs & fullstack capabilities. 
### when it comes to loading data we have couple of option in the nextjs. 
### We can do this vanilla react way of using useeffect and calling fetch inside it.
### howeveer, the comp in next are server comp we can use useeffect by use client but we will not his way.
### unlike react, reaching out to the db in the  component is safe in nextjs, because the comp are server comp. 

### inoder to kepp things seperate we will not write the code to react out to db in the comp. Instead we will do this another files insode the new created lib folder. 

## Imp- we can use async in the server component. this is not the case with react comp. 

#### meals-root page. 
```jsx
/import Link from 'next/link';
import classes from './page.module.css';
import MealsGrid from '@/components/meals/meals-grid';
import {getmeals} from '../../lib/meals'; // new 

export default function MealsPage() {
    const meals = getmeals(); // new 
    
    return (
        <>
            <header className={classes.header}>
                <h1>Delicious meals, created {' '}
                    <span className={classes.highlight}>by you</span>
                </h1>
                <p>
                    Choose your secret recepie and cook it yourself. It is easy and fun!
                </p>
                <p className={classes.cta}>
                    <Link href='/meals/share'>
                        Share your fav recepie.
                    </Link>
                </p>
            </header>
            <main className={classes.main}>
                <MealsGrid meals={meals}></MealsGrid> // changes 
            </main>
        </>
    )
}
```
#### /lib/meals.js
```jsx
import sql from 'better-sqlite3';

const db = sql('meals.db');

// run is used if we are changing the data.
// all is used if we are fetching the data.
// we can use get for single row.  
// this dosent return a promise or such. 
export function getmeals(){
    return db.prepare('SELECT * FROM meals').all();
}
```

### With these changes we will see that meals are noe visible in the meals route. 
### here the data is beign fetched by the databases and image is being fetched from the public folder. 

# 453 Adding a loading page. 
### now, if we see if we reload it takes couple of seconds to show meals. 
### this is because the tutor has added delay in the meals.js's get function and made the function async. 

```jsx
export default async function MealsPage() {
    const meals = await getmeals(); // chages 
    
    return (
        <>
            <header className={classes.header}>
                <h1>Delicious meals, created {' '}
```

```jsx
import sql from 'better-sqlite3';

const db = sql('meals.db');

// run is used if we are changing the data.
// all is used if we are fetching the data.
// we can use get for single row.  
// this dosent return a promise or such. 
export async function getmeals(){
    await new Promise(resolve => setTimeout(resolve, 5000));
    return db.prepare('SELECT * FROM meals').all();
}
```
### now, if we see there is 5 sec delay to get melas page. 

### this is not the desired user exprience. This exp can be improved with adding a loading.js file next to file that fetches the data. 

### remember- loading.js is reserved file name. loading.js is shown as a fallback until the data is there. 

### we will also add the loading module css file next to the loading file. and import this css file in loading.js

### After these changes we will se that loading.js is rendered before tht action meals data page is fetched. this is better ux than before. 

# 453 Using Suspense & streamed responses for granular loading state management. 
### if we see teh loading page takes the entire page 
![alt text](image.png)

### However there is the title and description in meals page. 
![alt text](image-1.png)

### it would be great if we only show the header and its desc instantly and while loading component below it. 

### this pattern we can implement using nextjs 
### one way of doing it is copying the tiel and desc and pasting it in the loadin.js but this not ideal. 
### inaddition this loading js file will also be visible in nested pages. there we do not want to show this content. 
### instead of using loading.js there is another approach provided by nextjs. we will rename the loadin.js to loading-out.js so the next wont recognize it. 
### we will use suspense fron react it allows us to handle loading states and shows fallback text util the data is fetched. we just have to estup fallback text. 

```jsx
/import Link from 'next/link';
import classes from './page.module.css';
import MealsGrid from '@/components/meals/meals-grid';
import { getmeals } from '../../lib/meals';
import { Suspense } from 'react';  // new 

async function Meals() {  // new 
    const meals = await getmeals();
    return (
        <MealsGrid meals={meals}></MealsGrid>
    )
}

export default async function MealsPage() {
    return (
        <>
            <header className={classes.header}>
                <h1>Delicious meals, created {' '}
                    <span className={classes.highlight}>by you</span>
                </h1>
                <p>
                    Choose your secret recepie and cook it yourself. It is easy and fun!
                </p>
                <p className={classes.cta}>
                    <Link href='/meals/share'>
                        Share your fav recepie.
                    </Link>
                </p>
            </header>
            <main className={classes.main}> 
                <Suspense fallback={<p className={classes.loading}>loading data...</p>}> // new 
                    <Meals />
                </Suspense>
            </main>
        </>
    )
}
```

### with these changes we will see everything works fine
![alt text](image-2.png)

# 455 Handling Errors
### Beside loading, layout, and page we can also add error.js file. 


### to see error we have to simulate a error. 
### we will simple throw an error int he getmeals. 
```jsx
import sql from 'better-sqlite3';

const db = sql('meals.db');

export async function getmeals(){
    await new Promise(resolve => setTimeout(resolve, 5000));
    throw new Error('Loading meals failed');  // here
    return db.prepare('SELECT * FROM meals').all();
}
```

### if we get this error when  there is no error.js file we will get this below error 
![alt text](image-3.png)
### this look this way to help us develop easily in production it will look different. 

### if we add the error.js to the root we will see this poage applicable for every errors. 
### however for now we will add this in the meals folder level. 

### we can use props in erropage, error prop - it will contain more details about the error. The actual err is hidden by nextjs so anyone cant access sensitive data. 

```jsx
const Error = ({ error }) => {
    return (
        <main className="error"> {/* erro class from global.css */}
            <h1> An error occured!</h1>
            <p>Failed to fetch meal data, pls try again later</p> {/*we can also show the error msg {error.message}*/}
        </main>
    );
}

export default Error;
```

### if we run with this we will see error that says use cliennt. So, use it to show error page. 
### So, use 'use client' about the prev file. 
```jsx
'use client'
```

### we use client because nextjs ensure we will catch any errors that occurs even on teh clien side. 
### after all this we will change the error thrown int eh meals.js in lib

# 456 Handling 'Not Found' states
### By default nextjs offers this notfound page. 
### However, we can change this. 
![alt text](image-4.png)

### we can simply add this by adding the file 'not-found.js'
### we can add this any where it will applicable for its siblings file and nested files. 
### in this project we will go with the global level. 

```jsx
/const NotFound = () => {
    return (
        <main className="not-found">
            <h1>Not found</h1>
            <p>Unfirtunately, we could not find the resources/page. </p>
        </main>
    );
}

export default NotFound;
```
### with this we will see our custom comp in action. 

# 457 Loading and rendering meal details via dynamic routes & route parameters.

### we will start coding the page of the slug folder, we will import the css from the newly added css file from resources. After this, we will also add the get meal func in the meals file. 

### page of slug folder
```jsx
import { getMeal } from '@/lib/meals';
import classes from './page.module.css';
import Image from 'next/image';

export default async function MealDetailPage({ params }) {
    const meal = await getMeal(params.slug);
    console.log(meal);

    return (
        <>
            <header className={classes.header}>
                <div className={classes.image}>
                    <Image src={meal.image} alt={meal.title} fill />
                </div>
                <div className={classes.headerText}>
                    <h1>{meal.title}</h1>
                    <p className={classes.creator}>
                        by <a href={`mailto:${meal.creator_email}`}>Name</a>
                    </p>
                    <p className={classes.summary}>{meal.summary}</p>
                </div>

            </header>
            <main>
                <p
                    className={classes.instructions}
                    dangerouslySetInnerHTML={{
                        __html: meal.instructions, // i use '__' instead of '_' 
                    }}
                ></p>
            </main>
        </>
    )
}
```
### new function int he meals of lib. 
```jsx
export async function getMeal(slug){
    // we could do this but it opens for the sql injection. 
    // return db.prepare('SELECT * FROM meals WHERE slug =' + slug)
    // instead we do this. 
    return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
}
```
# 458 Throwing not found error for individual meals.
### if we enter invalid slug this is what we get. 
### instead we can add something different. 
![alt text](image-5.png)

#### Here the not found will automatically detect the nearby not-found page. 
```jsx
import { notFound } from 'next/navigation';

export default async function MealDetailPage({ params }) {
    const meal = await getMeal(params.slug);
    
    if(!meal){  // new 
        notFound();
    }
```

```jsx
const NotFound = () => {
    return (
        <>
            <main className="not-found">
                <h1>Meal not found</h1>
                <p> Unfortunately, we could not find the requested page or resources.</p>
            </main>
        </>
    );
}

export default NotFound;
```
# 459 Getting started with the 'Share Meal' Form 

### we will start by adding the page.js and page.module.css file inside the share folder that is inside the meals folder. 

### with these changes we will see this form after reaching to url http://localhost:3000/meals/share

# 460 getting started with a custom image picker input component.

### Here our idea is to add the image picker instead of the text 
```jsx
import classes from './page.module.css';

export default function ShareMealPage() {
  return (
    <>
      <header cl...
                  .
                  .
            ></textarea>
          </p>
          IMAGE PICKER
          <p className={classes.actions}>
```

### Hence this image picker is little complex we will add it in new file in the meals folder of component. 

### Remember- we cannot use event handler on server comp, instead we need to use 'use client' for this. 

### comp/meals/image-picker.js
```jsx
'use client';

import { useRef } from 'react';
import classes from './image-picker.module.css';

export default function ImagePicker({ label, name }) {

    // usig this we will indirectly click on the image picker instead using the buttone 
    // we will set the button type to button so, it wont submit any form. 
    const imageInput = useRef();
    
    function handleClick(){
        imageInput.current.click();
    }

    return <div className={classes.picker}>
        <label htmlFor={name}>{label}</label>
        <div className={classes.controls}>
            <input
                className={classes.input} // this will hide the image picker, we will use it but not show it because it dosent look nice. 
                type='file'
                id={name}
                accept='image/png, image/jpeg'
                name={name}
                ref={imageInput}
            />
            <button className={classes.button} type='button' onClick={handleClick}> 
                Pick an image 
            </button>
        </div>
    </div>
}
```

# 461 Adding image preview to the picker 
### To show the preview of the image, we need to handle the event and then store some state to update the ui to shoe the preview. 


```jsx
import ImagePicker from '@/components/meals/image-picker';

export default function ShareMealPage() {
  return (
    <>
            .
            .
            ></textarea>
          </p>
          <ImagePicker/>
          <p className={classes.actions}>
            <button type="submit">Share Meal</button>
          </p>
        </form>
      </main>
    </>
  );
}
```

```jsx
'use client';

import { useRef, useState } from 'react';
import classes from './image-picker.module.css';
import Image from 'next/image'

export default function ImagePicker({ label, name }) {

    const [pickedImage, setPickedImage] = useState();

    const imageInput = useRef();
    
    function handleClick(){
        imageInput.current.click();
    }

    function handleImageChange(event){
        const file = event.target.files[0];
        // if some reason user didnt select the file then 
        if(!file){
            setPickedImage(null); // this is to make sure the preview is reset 
            return;
        }

        const fileReader = new FileReader();
        fileReader.onload = () => {
            setPickedImage(fileReader.result);
        };
        fileReader.readAsDataURL(file);
    }

    return <div className={classes.picker}>
        <label htmlFor={name}>{label}</label>
        <div className={classes.controls}>
            <div className={classes.preview}>
                {!pickedImage && <p>No image picked yet.</p>}
                {pickedImage && (
                    <Image src={pickedImage}
                    alt='the image selected by the user.'
                    fill
                />)}
            </div>
         {/* we could allow user to select multiple file using the multiple prop */}
            <input
                className={classes.input} // this will hide the image picker, we will use it but not show it because it dosent look nice. 
                type='file'
                id={name}
                accept='image/png, image/jpeg'
                name={name}
                // multiple 
                ref={imageInput}
                onChange={handleImageChange}
                required
            />
            <button className={classes.button} type='button' onClick={handleClick}> 
                Pick an image 
            </button>
        </div>
    </div>
}
```

# 462 Improving the image picker component 

```text 
Improving the Image Picker Component
There are two improvements you could / should make to that "Image Picker" component:

1) Reset the previewed image if no image was selected:

Add set setPickedImage(null); to the if (!file) block:

if (!file) {
  setPickedImage(null);
  return;
}
2) Add the required prop to the (hidden) <input> element:
```
```jsx
<input
  className={classes.input}
  type="file"
  id={name}
  accept="image/png, image/jpeg"
  name={name}
  ref={imageInput}
  onChange={handleImageChange}
  required
/>
```
### This ensures that the <form> can't be submitted without an image being selected.

# 463 Introducing & Using Server Actions for handling form submissions 
### Now, we have got htis form, and image picker working as we wanted. Now, lets make the form submit. 
### we could do form submission as most react apps. And send that data to the back end. 
### But, here we are already in the backend. Here, nextjs provides a powerfull approach of submitting the form data. 

### here use server gurentees that the function will run in the server. 
### this is a function that only executes on the server. 
### by setting sthe action of the form to the sharefunction , when we submit the form nextjs will ensure the data is sent to the server and the func sharemeal will handle the data. 
```jsx 
  function shareMeal(formData){
    'use server';


  }

  return (
    <>
      <header className={classes.header}>
        <h1>
          Share your <span className={classes.highlight}>favorite meal</span>
        </h1>
        <p>Or any other meal you feel needs sharing!</p>
      </header>
      <main className={classes.main}>
        <form className={classes.form} action={shareMeal}>
```

### we might get error after submitting form related to form limit 1mb 
### make changesin the next.config.js 
```jsx
/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        serverActions: {
            bodySizeLimit: "5mb", // or "10mb"
        },
    },
}

module.exports = nextConfig
```

```jsx
import classes from './page.module.css';
import ImagePicker from '@/components/meals/image-picker';

export default function ShareMealPage() {

  async function shareMeal(formData) {
    'use server';

    const meal = {
      title: formData.get('title'),
      summary: formData.get('summary'),
      instructions: formData.get('instructions'),
      image: formData.get('image'),
      creator: formData.get('name'),
      creator_email: formData.get('email')
    }
    // next step is to store in the data base 
    console.log(meal);
    
  }

  return (
    <>
      <header className={classes.header}>
        <h1>
          Share your <span className={classes.highlight}>favorite meal</span>
        </h1>
        <p>Or any other meal you feel needs sharing!</p>
      </header>
      <main className={classes.main}>
        <form className={classes.form} action={shareMeal}>
          <div className={classes.row}>
            <p>
              <label htmlFor="name">Your name</label>
              <input type="text" id="name" name="name" required />
            </p>
            <p>
              <label htmlFor="email">Your email</label>
              <input type="email" id="email" name="email" required />
            </p>
          </div>
          <p>
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" required />
          </p>
          <p>
            <label htmlFor="summary">Short Summary</label>
            <input type="text" id="summary" name="summary" required />
          </p>
          <p>
            <label htmlFor="instructions">Instructions</label>
            <textarea
              id="instructions"
              name="instructions"
              rows="10"
              required
            ></textarea>
          </p>
          <ImagePicker label='Your image' name='image' />
          <p className={classes.actions}>
            <button type="submit">Share Meal</button>
          </p>
        </form>
      </main>
    </>
  );
}
```

### this is how we will handle form submission with server actions. 

# 464 storing server actions in seperate files. 
### the server action will only work if we are in the server component. 
### if we are in client comp the app will throw error. 

### we will get error in below case. 
```jsx
'use client';

import classes from './page.module.css';
import ImagePicker from '@/components/meals/image-picker';

export default function ShareMealPage() {

  async function shareMeal(formData) {
    'use server';

    const meal = ...
```

### for this reason we might want to store the server actions in seperate files.
### we will go back to the root lib folder and add actions.js in it. and then move the sharemeal func from page to this actions.js file. 

### actions.js
```jsx
'use server';

export async function shareMeal(formData) {
    'use server';

    const meal = {
      title: formData.get('title'),
      summary: formData.get('summary'),
      instructions: formData.get('instructions'),
      image: formData.get('image'),
      creator: formData.get('name'),
      creator_email: formData.get('email')
    }
    // next step is to store in the data base 
    console.log(meal);
  }
```

```jsx
'use client';

import { shareMeal } from '@/lib/actions';

export default function ShareMealPage() {

  return (
    <>
      <header className={classes.header}>
        <h1>
          Share your <span className={classes.highlight}>favorite meal</span>
        </h1>
        <p>Or any other meal you feel needs sharing!</p>
      </header>
      <main className={classes.main}>
        <form className={classes.form} action={shareMeal}>
          <div className={classes.....
```

### with these changes the form works fine. 

# 465 Creating a slug and sanitizing userinput for XSS protection
### now, lets work on storing that data 
### before creating the savemeal function int he meals.js we need to do some things. 
### Forexample we need to generate a slug, we do not get the slug in the db instead we will generate based on the title. 
### first we will install the slugify and xss 'npm i slugify xss', xss- protects aganist cross site scripting attacks. 
### now import these packages and make changes in code 
```jsx
import sql from 'better-sqlite3';
import slugify from 'slugify';
import xss from 'xss';

const db = sql('meals.db');

export a....

export function saveMeal(meal) {
    meal.slug = slugify(meal.title, { lower: true });
    meal.instructions = xss(meal.instructions); // this will remove any harmfull content.
}
```
### with this we are done with all data except image. 

# 466 Storing Uploaded images & storing data in the database. 
### Images are stored in the file system not in database. storing image in database is bad for performance. 
#### storing the images in the public folder also has its dis advantages we will discuss later in the course. 

```jsx
import sql from 'better-sqlite3';
import slugify from 'slugify';
import xss from 'xss';
import fs from 'node:fs';

const db = sql('meals.db');

export async function getmeals() {
    return db.prepare('SELECT * FROM meals').all();
}

export async function getMeal(slug) {
    return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
}

export async function saveMeal(meal) {
    meal.slug = slugify(meal.title, { lower: true });
    meal.instructions = xss(meal.instructions); // this will remove any harmfull content.
    const extention = meal.image.name.split('.').pop();
    const fileName = `${meal.slug}.${extention}`;
    const stream = fs.createWriteStream(`public/images/${fileName}`);
    const bufferedImage = await meal.image.arrayBuffer();
    stream.write(Buffer.from(bufferedImage), (error)=>{
        if(error){
            throw new Error('saving image failed');
        }
    });

    meal.image = `/images/${fileName}`;

    db.prepare(`
        INSERT INTO meals
        (title, summary, instructions, creator, creator_email, image, slug)
        VALUES (
        @title,
        @summary,
        @instructions,
        @creator,
        @creator_email,
        @image,
        @slug
        )
        `).run(meal);
}
```

```jsx
'use server';

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";

export async function shareMeal(formData) {
    'use server';

    const meal = {
      title: formData.get('title'),
      summary: formData.get('summary'),
      instructions: formData.get('instructions'),
      image: formData.get('image'),
      creator: formData.get('name'),
      creator_email: formData.get('email')
    }
    
    await saveMeal(meal);
    // redirexting 
    redirect('/meals');
  }
```

### with these changes we will see that we can save the data but the redirecting takes some time ew will see this later. 

# 467 Managing the form submission status with useformStatus
### Its time to further enhance the user exprience. as we seen above it takes some time to redirect to meals page. it would be nice if we update the button once we submit the form. 
### we can use the useFormStatus() hook for this. 
### hoever, if we wnt to use this hook the comp should be client. 
### make the entire comp client is not required. Instead we will crate a new client comp of the form. 

```jsx
'use client';
import { useFormStatus } from "react-dom";

const MealsFormSubmit = () => {
    const {pending} = useFormStatus();
    return ( 
        <button disabled={pending}>
            {pending ? 'Submitting...': 'Share Meal'}
        </button>
     );
}
 
export default MealsFormSubmit;
```

```jsx
import MealsFormSubmit from '@/components/meals/meals-form-submit';

export default function ShareMealPage() {
  return (
    <>
      <header ....
          </p>
          <ImagePicker label='Your image' name='image' />
          <p className={classes.actions}>
            <MealsFormSubmit/>
          </p>
        </...
}
```

### with these changes in place we will se better ux 

# 468 Adding server side input validation 
### at this time we do not have any server side validation except the required in the form input's.
### However, the cient side validation can be disabled fron dev tools, So , we must add server side validation. 
### this is how we can validate input in the server side. 
```jsx
'use server';

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";

function isInvalidText(text) {
  return !text || text.trim() === ''
}

export async function shareMeal(formData) {
  const meal = {
    title: formData.get('title'),
    summary: formData.get('summary'),
    instructions: formData.get('instructions'),
    image: formData.get('image'),
    creator: formData.get('name'),
    creator_email: formData.get('email')
  }

  if (isInvalidText(meal.title) ||
    isInvalidText(meal.summary) ||
    isInvalidText(meal.instructions) ||
    isInvalidText(meal.creator) ||
    isInvalidText(meal.creator_email)||
    !meal.creator_email.includes('@')||
    !meal.image || meal.image.size === 0
  ) {
    throw new Error('invalid inut'); // here
  }

  await saveMeal(meal);
  // redirexting 
  redirect('/meals');
}
```

# 469 Working with server Action responses & useFormState. 
### we will see how can we show the errors in more elegant way in the ui. 
### we can also return a response object from the server side data saving logic. 
### this way
```jsx
    !meal.creator_email.includes('@')||
    !meal.image || meal.image.size === 0
  ) {
    return {
      message: 'Invalid input'
    }
  }

  await saveMeal(meal);
  // redirexting 
  redirect('/meals');
}
```

### how to use this response? - with the hook useformstate. 

```jsx
'use server';

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";

function isInvalidText(text) {
  return !text || text.trim() === ''
}

export async function shareMeal(preState, formData) { // even if we do not care about the prevState we have to accept it
  const meal = {                                      // here, formData is second argument 
    title: formData.get('title'),
    summary: formData.get('summary'),
    instructions: formData.get('instructions'),
    image: formData.get('image'),
    creator: formData.get('name'),
    creator_email: formData.get('email')
  }

  if (isInvalidText(meal.title) ||
    isInvalidText(meal.summary) ||
    isInvalidText(meal.instructions) ||
    isInvalidText(meal.creator) ||
    isInvalidText(meal.creator_email)||
    !meal.creator_email.includes('@')||
    !meal.image || meal.image.size === 0
  ) {
    return {
      message: 'Invalid input'
    }
  }

  await saveMeal(meal);
  // redirexting 
  redirect('/meals');
}
```
### here useActionState if getting error because of the useformState. 

```jsx
'use client';

import classes from './page.module.css';
import ImagePicker from '@/components/meals/image-picker';

import { shareMeal } from '@/lib/actions';

import MealsFormSubmit from '@/components/meals/meals-form-submit';
import { useFormState } from 'react-dom';

export default function ShareMealPage() {
  const [state, formAction] = useFormState(shareMeal, {message: null});
  return (
    <>
      <header className={classes.header}>
        <h1>
          Share your <span className={classes.highlight}>favorite meal</span>
        </h1>
        <p>Or any other meal you feel needs sharing!</p>
      </header>
      <main className={classes.main}>
        <form className={classes.form} action={formAction}> {/* changes */}
          <div className={classes.row}>
            <p>....
            ......
          </p>
          <ImagePicker label='Your image' name='image' />
          {state.message && <p>{state.message}</p>}  {/* changes */}
          <p className={classes.actions}>
            <MealsFormSubmit/>
          </p>
        </form>
      </main>
    </>
  );
}
```

### with above changes we will see validations in ui. useformstate requires the comp to be clinet side, however we will not make another file for this as before, we stic to the same file. 

![alt text](image-6.png)

# 470 Building for production & understanding nextjs caching 
### sharing works now. Everthing work fin in the development. 
### run npm run build to get build for the production 
### after this npm start to start production server
### after this if we add new meal we will see that we add meal ut the meal do not shop up in the meals page. 
### there is another thing to notice 

```jsx

const db = sql('meals.db');

export async function getmeals() {
    await new Promise(resolve => setTimeout(resolve, 5000));  // here 
    return db.prepare('SELECT * FROM meals').all();
}

```

### although we have this dealy in here the meals page gets loaded quickly it dosent wait for 5 sec.
### why? becoz, nextjs performs pretty aggressive caching in production. nextjs will prerender all teh pages during the build processes. 
### the downside of this approach is that it never refreshes the mals page. 
### it just uses the pregenerated pages. 
### we can prove this behaviour by console.lo('text') in the page after npm start we dont see the log in the server.
### afer re building and npm start we will see that latest meals will be visible. 

# 471 Triggering Cache Revalidations.
### So, how can fix this problem of nextjs caching aggressively
### well we have to tell nextjs to throw away its cache or parts of its cache when ever we add a new meal.
### ther is a build in function for this. this function is called revalidatePath().
### it says nextjs revalidate cache that belongs to perticular the path. 

```jsx
  revalidatePath('/meals','layout') // this will revalidate the layout and all the children and sibling of the folder in which the layout is
  revalidatePath('/meals') // this will only revalidate the path only. 

  // to revalidate all the cache of the website we can simply do this 
  revalidatePath('/','layout')

```

### with the below changes we will see that the meal is added to the meals page after submitting data.
### however, the img is not visible we will take care of it later. 

### actions.js
```jsx
'use server';

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";
import { revalidatePath } from "next/cache";

function isInvalidText(text) {
  return !text || text.trim() === ''
}

export async function shareMeal(preState, formData) { 
   const meal = {                                      
    title: formData.get('....
    ....
      message: 'Invalid input'
    }
  }

  await saveMeal(meal);
  revalidatePath('/meals')  // here
  redirect('/meals');
}
```

# 472 Dont store files locally on the file system
### the img was missing bcoz we stored the img in public/images folder. 
### the problem is that this folder is available in the production but in development it is copieed to the .next folder created after the build. 

### nextjs suggest us to store these files using the third party services.
### in lec we will see how can we work with this image saving. 

# 473 bonus: Storing Uploaded image in cloud like aws s3

### site not loading od aws try again 

# 474 Adding static meta data 
### we are almost done with this project. 
### IN the root folder layout page there is a metadata const that is being exported. 
### it is not a random const nextjs is actively looking for this export const in all the pages inside this layout. 
### in this metadata objects we can set some metadata field. 
### this detail is mentioned in the https://nextjs.org/docs/app/api-reference/functions/generate-metadata
### this meta data is exposed to the search engine crawllers. 

### when we add a metadata to a layout, this meta data is applied to all the children and sibling pages. Unless, we seperately define the metadata to the file. 

### what if i want to set a specific meta data to required page? - We will learn how?

### for example, if we want to add mets data to the meals page. 
### we can go to the meals page and add meta data like below. 

```jsx
export const metadata = {
    title: 'all meals',
    description: 'Delicious meals, shared by a food-loving community',
}
```

### with this addition we will see that the meals page has its own meta data. 
![alt text](image-7.png)

# 475 Adding dynamic meta data. 

### for dynamic pages we cannot simply export the metadata constant, we should do,
### for slug page we will add dynamic meta data 
### this is how it is done-
```jsx
import { getMeal } from '@/lib/meals';

export async function generateMetadata({params}){
    const meal = await getMeal(params.slug);
    return {
        title: meal.title,
        description: meal.summary,
    }
}

export default async function MealDetailPage({ params }) {
    const meal = await getMeal(params.slug);
    ......
```

![alt text](image-8.png)

### now, if we visit the wrong url we will see that we will receive some error not the not found one. 
### to get not found we will add the if check inside this function 

```jsx
import { getMeal } from '@/lib/meals';
import classes from './page.module.css';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
    const { slug } = await params;  // added this bcoz got error. 

    const meal = await getMeal(slug);

    if (!meal) {  // here 
        notFound();
    }

    return {
        title: meal.title,
        description: meal.summary,
    }
}

export default async function MealDetailPage({ params }) {
    const { slug } = await params;

    const meal = await getMeal(slug);

    if (!meal) {  // here 
        notFound();
    }
```

# 476 Module introduction 
```text
Here’s a **shortened, crisp version**:

---

This section covered the fundamentals of **Next.js App Router**. You learned file-based routing using `page.js` and `layout.js`, special files for errors, loading states, and not-found pages, and how to create **dynamic routes**.

You explored **Server Components**, which run on the server by default, and how to use **Client Components** when client-side features are needed. You also learned to fetch data directly in Server Components and use **Server Actions** with forms, along with `useFormState` and `useFormStatus` to update the UI.

Finally, you learned about **Next.js caching**, the importance of `revalidatePath` in production, and how to add **static and dynamic metadata**.

---

If you want it **even shorter (2–3 lines)** or more **exam/notes-style**, tell me 👍

```
# 477 about the nextjs pages router

### Until now we learnt about the app router this the modern way. 
### thereis also a another way called pages router this is the older version. 
### thereis no mandatory to know this pages router. 

### so, i an not contunining this section. 
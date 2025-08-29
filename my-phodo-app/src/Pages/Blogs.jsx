
import React from 'react';

const Blogs = () => {
    return (
       <div className='bg-[#EFEFEF]'>
                   
                   <h1 className='text-xl font-bold text-center py-7'>Lets Explore Some basic concept that will make you a good developer</h1> 
                  
       
                  <div className='flex gap-7 flex-col'>
                  <div className='bg-white w-10/12 mx-auto p-8 rounded-3xl shadow-2xl'>
                       <h1 className='text-lg font-bold'>What is useState and how does it work in React?</h1>
                       <hr class="border-t-2 border-dotted border-gray-500 my-6" />
                       <p className='text-[#176AE5]'>Answer : </p>
                       <p>useState is a React Hook that lets you add state to functional components. Before hooks were introduced, state management was only available in class components. useState makes it possible to use state inside function components.</p>
                   </div>
                   <div className='bg-white w-10/12 mx-auto p-8 rounded-3xl shadow-2xl'>
                       <h1 className='text-lg font-bold'>What is the purpose of useEffect in React?</h1>
                       <hr class="border-t-2 border-dotted border-gray-500 my-6" />
                       <p className='text-[#176AE5]'>Answer : </p>
                       <p>The useEffect hook in React is used to handle side effects in functional components. Side effects include things like:
       
                               Fetching data from an API,
       
                               Updating the DOM directly,
       
                               Subscribing/unsubscribing to events,
       
                               Setting timers.</p>
                   </div>
       
                   <div className='bg-white w-10/12 mx-auto p-8 rounded-3xl shadow-2xl'>
                       <h1 className='text-lg font-bold'>What is a custom hook in React and when should you use one?</h1>
                       <hr class="border-t-2 border-dotted border-gray-500 my-6" />
                       <p className='text-[#176AE5]'>Answer : </p>
                       <p>It's just a JavaScript function that uses built-in hooks to encapsulate logic you might want to share across components.Use a custom hook when:
       
       You have logic that’s repeated across multiple components (e.g., fetching data, handling forms, managing local storage).
       
       You want to keep components clean and focus them on rendering UI.
       
       You want to improve reusability, maintainability, and testability..</p>
                   </div>
       
                   <div className='bg-white w-10/12 mx-auto p-8 rounded-3xl shadow-2xl'>
                       <h1 className='text-lg font-bold'>Difference between controlled and uncontrolled components? Which one is better?</h1>
                       <hr class="border-t-2 border-dotted border-gray-500 my-6" />
                       <p className='text-[#176AE5]'>Answer : </p>
                       <p>A controlled component is a form element like input, textarea, or select whose value is controlled by React state. React owns the form state.
       
       You get real-time control over input.
       
       Best for form validation, dynamic disabling, or conditional rendering.</p>
                   </div>
       
                   <div className='bg-white w-10/12 mx-auto p-8 rounded-3xl shadow-2xl mb-7'>
                       <h1 className='text-lg font-bold'>Tell us something about useFormStatus explore and explain</h1>
                       <hr class="border-t-2 border-dotted border-gray-500 my-6" />
                       <p className='text-[#176AE5]'>Answer : </p>
                       <p>useFormStatus() is a React hook that provides real-time information about the submission status of a form. It’s part of the new form handling model introduced in React 18+ and Next.js 13+ with the App Router and Server Actions.
       
       It allows developers to check if a form is submitting, and react accordingly — like showing spinners, disabling buttons, or updating UI smoothly..</p>
                   </div>
                  </div>
                   
               </div>
        
    );
};

export default Blogs;
import React from "react";
 const markDownComponent = {
    h1: ({ children }) => (
      <h1 className="text-2xl font-bold text-indigo-700 mt-6 mb-4 border-b pb-2">
        {children}
      </h1>

    ),
       h2: ({ children }) => (
      <h2 className="text-xl font-semibold text-indigo-600 mt-5 mb-3 ">

        {children}
      </h2>

    ),
   h3: ({ children }) => (
      <h3 className="text-lg font-semibold text-gray-800 mt-4 mb-2">
        {children}
      </h3>

    ),
    p: ({children} ) => (
      <p className="text-gray-700 leading-relaxed mb-3">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc ml-6 space-y-1 text-gray-700">
        {children}
      </ul>
    ),
    li : ({children }) => (
      <li className="marker:text-indigo-500">{children}</li>

    ),
  }
function FinalResult({ result }) {
  if(
    !result ||
    !result.data ||
    !result.data.subtopics ||
    !result.data.questions ||
    !result.data.questions.short ||
    !result.data.questions.long
  ){
    return null;
  }
  return (
    <div className="mt-6 p-3 space-y-10 bg-white">
      <div 
    
    </div>
  );
}
export default FinalResult;
"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";


const AddArticleForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const formSubmitHandler = (e: React.FormEvent) => {
    e.preventDefault();

    if (title === "") return toast.error("Title is required");
    if (description === "") return toast.error("Description is required");

    console.log({ title, description });
  };

  return (
   <form
  onSubmit={formSubmitHandler}
  className="flex flex-col gap-4 bg-white shadow-md rounded-lg p-6 w-full max-w-md mx-auto"
>
 
  <input
    className="border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
    type="text"
    placeholder="Enter Title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />

  
  <textarea
    className="border border-gray-300 rounded-md p-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
    placeholder="Enter Description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
  />

 
  <button
    type="submit"
    className="bg-blue-600 text-white font-medium p-3 rounded-md cursor-pointer hover:bg-blue-700 transition duration-200"
  >
    ➕ Add Article
  </button>
</form>

  );
};

export default AddArticleForm;

# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim. 

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content). 

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**

Asynchronous means it runs in the background in a way... think about it this way JavaScript is a thread, when we run asynchronous code like fetch another thread splits from main and runs parallel and hopefully at some point meets back up with main.


## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**

Well think about social media your feed is likely the result of a GET fetch request where we request information to be read, whereas when you post something on social media you request to give information or contribute to data somewhere on some remote server.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**

Vite allows us to live test and play around with it provides a development server for us to use while we code optimizing our code for ease in development as well as deployment. Some alternatives I've heard of include parcel roll-up and webpack.


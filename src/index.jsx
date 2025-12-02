import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App,{appAction, appLoader} from './App';
import { createBrowserRouter, redirect, RouterProvider, } from 'react-router-dom';
import Error from "./components/errors/errorelement.jsx";
import Login, {loginAction} from "./components/login/login.jsx";
import Topicmain,{topicLoader,newtopicAction} from './components/topics/topicmain.jsx';
import Overview,{overviewLoader,overviewAction} from "./components/topics/overview.jsx";
import Tasks, { taskAction, taskLoader } from "./components/tasks/taskbar.jsx";
import Notes, {cardsAction,cardsLoader} from "./components/notes/notesbar.jsx";
import axios from "axios";
import Welcome from './components/homepage/welcome.jsx';
import Spinner from './components/spinners/loadingspinner.jsx';


const router = createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    errorElement:<Error/>,
    loader:appLoader,
    action:appAction,
    children:[
      // {
      //   index:true,
      //   element:<Welcome/>,
      // },
     {
      path:"/topics",
      element:<Topicmain />,
      errorElement:<Error/>,
      loader:topicLoader,
      action:newtopicAction,
     },
     {
      path:"/login",
      element:<Login/>,
      action:loginAction,
    },
        {
          path:"topics/:topicid/overview",
          loader:overviewLoader,
          action:overviewAction,
          element:<Overview/>,
          errorElement:<Error/>
        },
        {
          path:"/topics/:topicid/tasks",
          element:<Tasks/>,
          errorElement:<Error/>,
          action:taskAction,
          loader:taskLoader
        },
        {
          path:"/topics/:topicid/notes",
          element:<Notes/>,
          errorElement:<Error/>,
          action:cardsAction,
          loader:cardsLoader,
        },
    ]
  }
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} fallbackElement={<Spinner/>}/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

 
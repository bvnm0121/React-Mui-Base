// client.tsx (simplified)
import React from 'react';
import { createRoot } from 'react-dom/client';
import AppLayout from '@layouts/App'; // app.tsx의 default export (레이아웃)
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Main from '@pages/Main';
import Login from '@pages/Auth/Login';
import SignUp from '@pages/Auth/SignUp';
import TemplatePage from '@pages/ThemplatePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Main /> },
      { path: '/login', element: <Login /> },
      { path: '/signup', element: <SignUp /> },
      { path: '/template', element: <TemplatePage /> },
    ]
  }
]);

const container = document.querySelector('#root') as HTMLElement;
createRoot(container).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

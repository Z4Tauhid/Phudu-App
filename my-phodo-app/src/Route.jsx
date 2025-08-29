import React from 'react';
import { BrowserRouter, createBrowserRouter } from 'react-router';
import Root from './Pages/Root';
import Home from './Pages/Home';
import Details from './Pages/Details';
import Bookings from './Pages/Bookings';
import Blogs from './Pages/Blogs';
import UniError from './Pages/UniError';
import DocError from './Pages/DocError';

export const router = createBrowserRouter(
    [
        {
           path: '/' ,
           errorElement: <UniError></UniError>,
           Component: Root,
           children: [
            {
                index: true,
                loader: ()=>fetch('../doctors.json'),
                Component: Home
            },
            {
                path: '/details/:id',
                errorElement: <DocError></DocError>,
                loader: ()=>fetch('../doctors.json'),
                Component: Details
            },

            {
                path: '/bookings',
                Component: Bookings
            },

            {
                path: '/blogs',
                Component: Blogs
            }


           ]
        }
    ]
)
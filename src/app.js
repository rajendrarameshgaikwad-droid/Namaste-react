import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import Header from './components/Header'
import Body from './components/Body'
import Error from './components/Error'
import AboutUs from './components/AboutUs'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import Contact from './components/Contact'
import Cart from './components/Cart'
import Restaurant from './components/Restaurant'
// import Grocery from './components/Grocery'
import { Provider } from 'react-redux'
import appStore from './utils/appStore'


const Grocery = lazy(() => import("./components/Grocery"))


const AppLayout = () => {
  return (
    <Provider store={appStore}>
      <div className='app'>
        <Header />
        <Outlet />
      </div>
    </Provider>
  )
}

const appRoutes = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Body />
      },
      {
        path: "/about",
        element: <AboutUs />
      },
      {
        path: "/contact",
        element: <Contact />
      },
      {
        path: "/grocery",
        element: <Suspense fallback={<h1>loading....</h1>}>
          <Grocery />
        </Suspense>
      },
      {
        path: "/cart",
        element: <Cart />
      },
      {
        path: '/resturant/:resID',
        element: <Restaurant />
      }
    ]
  },
])
// const heading = React.createElement("h1", { id: "heading" }, "Namaste React");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRoutes} />);

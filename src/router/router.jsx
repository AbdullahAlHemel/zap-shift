import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home/Home";
import RootLayout from "../Layout/RootLayout";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../Pages/Authentication/Login/Login";
import Register from "../Pages/Authentication/Register/Register";
import Coverage from "../Pages/Coverage/Coverage";
import PrivateRouter from "../routes/PrivateRouter";
import SendPercel from "../Pages/SendPercel/SendPercel";
import DashBoardLayout from "../Layout/DashBoardLayout";
import Payment from "../Pages/Dashboard/Payment/Payment";
import MyPercel from "../Pages/Dashboard/myPercel/MyPercel";
import PaymentHistory from "../Pages/Dashboard/PaymentHistory/PaymentHistory";
import TrackPercel from "../Pages/Dashboard/TrackPercel/TrackPercel";
import BeARider from "../Pages/Dashboard/BeARider/BeARider";
import PendingRiders from "../Pages/Dashboard/PendingRiders/PendingRiders";
import ActiveRouters from "../Pages/Dashboard/ActiveRouters/ActiveRouters";
import MakeAdmin from "../Pages/Dashboard/MakeAdmin/MakeAdmin";
import Forbidden from "../Pages/Forbidden/Forbidden";
import AdminRoute from "../routes/AdminRoute";
import AssignRider from "../Pages/Dashboard/AssignRider/AssignRider";
import RiderRoute from "../routes/RiderRoute";
import PendingDeliveries from "../Pages/Dashboard/PendingDeliveries/PendingDeliveries";
import CompletedDeliveries from "../Pages/Dashboard/CompletedDeliveries/CompletedDeliveries";
import MyEarnings from "../Pages/Dashboard/MyEarnings/MyEarnings";
import DashboardHome from "../Pages/Dashboard/DashboardHome/DashboardHome";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path:'/coverage',
        Component: Coverage
      },
      {
        path:'/forbidden',
        Component: Forbidden
      },
      {
        path:'/beARider',
        element: <PrivateRouter><BeARider></BeARider></PrivateRouter>,
        loader: () => fetch('./serviceCenter.json')
      },
      {
        path:'/sendPercel',
        element: <PrivateRouter><SendPercel></SendPercel></PrivateRouter>,
        loader: () => fetch('./serviceCenter.json')
      }
    ]
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: 'login',
        Component: Login,
      },
      {
        path: 'register',
        Component: Register,
      }
    ]
  },
  {
     path:'/dashboard',
     element: <PrivateRouter><DashBoardLayout></DashBoardLayout></PrivateRouter>,
     children: [
       {
        index: true,
        Component: DashboardHome
       },
       {
        path: 'myParcels',
        Component: MyPercel
       },
       {
        path: 'payment/:parcelId',
        Component: Payment
       },
       {
        path: 'paymentHistory',
        Component: PaymentHistory
       },
       {
        path: 'track',
        Component: TrackPercel
       },
       // rider only routes
       {
        path: 'pending-deliveries',
        element:<RiderRoute><PendingDeliveries/></RiderRoute> 
       },
       {
        path: 'completed-deliveries',
        element:<RiderRoute><CompletedDeliveries/></RiderRoute> 
       },
       {
        path: 'my-earnings',
        element:<RiderRoute><MyEarnings/></RiderRoute> 
       },
       // admin only routes
       {
        path: 'assign-rider',
        element: <AdminRoute><AssignRider/></AdminRoute>
       },
       {
        path: 'pending-riders',
        element: <AdminRoute><PendingRiders/></AdminRoute>
       },
       {
        path: 'active-riders',
        element: <AdminRoute><ActiveRouters/></AdminRoute>
       },
       {
        path: 'makeAdmin',
        element: <AdminRoute><MakeAdmin></MakeAdmin></AdminRoute>
      }
     ]
  }
])
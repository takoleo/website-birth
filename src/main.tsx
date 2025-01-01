import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider} from "react-router-dom";
import {router} from "./RoutesProject/Root.tsx";


createRoot(document.getElementById('root')!).render(
  <StrictMode >
      <RouterProvider router={router} />
<span className=""></span>
  </StrictMode>,
)

import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Page from "./components/Page"
import Calculator from "./pages/Calculator"
import "./index.css"

const router = createBrowserRouter([
    {
        path: "/",
        element: <Page />,
    },
    {
        path: "/calc",
        element: <Calculator />,
    },
])

const rootElement = document.getElementById("root")
if (!rootElement) throw new Error("Root element not found")

createRoot(rootElement).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
)

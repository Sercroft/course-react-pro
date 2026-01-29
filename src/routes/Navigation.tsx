import { Suspense } from "react";
import { BrowserRouter } from "react-router-dom"
import { Routes, Route, NavLink, Navigate } from "react-router-dom"
import logo from "../logo.svg"
import { routes } from "./routes";

const Navigation = () => {
    return (
        <Suspense fallback={<span>Loading...</span>}>
            <BrowserRouter>
                <div className="main-layout">
                    <nav>
                        <img src={logo} alt="React Logo" />

                        <ul>
                            {routes.map(({ to, name }) => (
                                <li key={to}>
                                    <NavLink to={to} className={({ isActive }) => isActive ? 'nav-active' : ''}>{name}</NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <Routes>
                        <Route path="/*" element={<Navigate to={routes[0].to} replace />} />

                        {routes.map(({ path, Component }) => (
                            <Route key={path} path={path} element={<Component />} />
                        ))}
                    </Routes>

                </div>
            </BrowserRouter>
        </Suspense>
    )
}

export default Navigation

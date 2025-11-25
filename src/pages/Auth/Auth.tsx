import { Outlet, useNavigate } from "react-router-dom"
import styles from './Auth.module.css'
import { useEffect } from "react"

const Auth = () => {

    const navigate = useNavigate()
    useEffect(() => {
        if (localStorage.getItem("token"))
            navigate("/dashboard/products")
    }, [])

    return (
        <div className={`d-flex justify-content-center align-items-center ${styles.auth}`}>
            <Outlet />
        </div>
    )
}

export default Auth

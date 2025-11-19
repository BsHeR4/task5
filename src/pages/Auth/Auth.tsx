import { Outlet } from "react-router-dom"
import styles from './Auth.module.css'

const Auth = () => {
    return (
        <div className={`d-flex justify-content-center align-items-center ${styles.auth}`}>
            <Outlet />
        </div>
    )
}

export default Auth

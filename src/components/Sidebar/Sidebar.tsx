import { Container, Image } from 'react-bootstrap'
import styles from './Sidebar.module.css'
import NavItem from '../NavItem/NavItem'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Sidebar = ({ defaultImage }: { defaultImage: string }) => {

    const userInfo = JSON.parse(localStorage.getItem("focal-x-user") || '{}')

    const [imageSrc, setImageSrc] = useState(userInfo.avatar)

    const navigator = useNavigate()

    const logout = () => {
        axios.post("https://dashboard-i552.onrender.com/api/logout", null, {
            headers: {
                "Accept": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        }
        ).then(res => {
            localStorage.removeItem('token')
            localStorage.removeItem('focal-x-user')
            navigator("/")
            console.log(res)
        }).catch(res => {
            console.log(res)
        })
    }
    const handleError = () => {
        setImageSrc(defaultImage);
    };

    return (
        <div className={`d-flex flex-column justify-content-between ${styles.sidebar}`}>
            <Container className='p-0'>
                <Container className={`d-flex justify-content-center ${styles.logo}`}>
                    <img src="/assets/imgs/Logo.png" alt="" />
                </Container>
                <Container className={`pt-5 d-flex flex-column align-items-center ${styles.profile}`}>
                    <Image onError={handleError} src={imageSrc} roundedCircle />
                    <p className={`fw-bold mb-0`}>{userInfo.name}</p>
                </Container>
                <Container className={`d-flex flex-column ${styles.sidebarLinks}`}>

                    <NavItem
                        title='Products'
                        img='/assets/imgs/productsIcon.svg'
                        link='products'
                    />
                    <NavItem
                        title='Favorites'
                        img='/assets/imgs/bookmarkIcon.svg'
                        link='favorites'
                    />
                    <NavItem
                        title='order list'
                        img='/assets/imgs/bookmarkIcon.svg'
                        link='order-list'
                    />

                </Container>
            </Container>

            <NavItem
                title='Logout'
                img='/assets/imgs/logout.svg'
                link='/'
                reversed={true}
                onClick={logout}
            />
        </div>
    )
}

export default Sidebar

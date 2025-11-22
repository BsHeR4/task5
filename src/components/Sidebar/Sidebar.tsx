import { Container, Image } from 'react-bootstrap'
import styles from './Sidebar.module.css'
import IconButton from '../IconButton/IconButton'
import axios from 'axios'

const Sidebar = () => {

    const logout = () => {
        axios.post("https://dashboard-i552.onrender.com/api/logout", null, {
            headers: {
                "Accept": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        }
        ).then(res => {
            localStorage.removeItem('token')
            console.log(res)
        }).catch(res => {
            console.log(res)
        })
    }

    return (
        <div className={`d-flex flex-column justify-content-between ${styles.sidebar}`}>
            <Container className='p-0'>
                <Container className={`d-flex justify-content-center ${styles.logo}`}>
                    <img src="/assets/imgs/Logo.png" alt="" />
                </Container>
                <Container className={`pt-5 d-flex flex-column align-items-center ${styles.profile}`}>
                    <Image src="/assets/imgs/avatar.png" roundedCircle />
                    <p className={`fw-bold mb-0`}>Mohammed Alkordy</p>
                </Container>
                <Container className={`d-flex flex-column ${styles.sidebarLinks}`}>

                    <IconButton
                        title='Products'
                        img='/assets/imgs/productsIcon.svg'
                        link='products'
                    />
                    <IconButton
                        title='Favorites'
                        img='/assets/imgs/bookmarkIcon.svg'
                        link='favorites'
                    />
                    <IconButton
                        title='order list'
                        img='/assets/imgs/bookmarkIcon.svg'
                        link='order-list'
                    />

                </Container>
            </Container>

            <IconButton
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

import { Container } from 'react-bootstrap'
import styles from './IconButton.module.css'
import { NavLink } from 'react-router-dom'
import type { IconButtonInterface } from '../../interfaces'

const IconButton = ({ link, img, title, reversed = false, onClick }: IconButtonInterface) => {
    return (
        <NavLink onClick={onClick} className={({ isActive }) => isActive ? `${styles.active} ${styles.iconButton}` : `${styles.iconButton}`} to={link}>
            <Container className={`d-flex justify-content-between align-items-center p-0 ${reversed && `flex-row-reverse justify-content-center`}`}>
                <img src={img} alt={title + "_img"} />
                <p className='m-0'>{title}</p>
            </Container>
        </NavLink>
    )
}

export default IconButton

import { Container, Image } from "react-bootstrap"
import styles from './AuthCard.module.css'
import type React from "react"

const AuthCard = ({ img, title, description, children }: { img: string, title: string, description: string, children: React.ReactNode }) => {
    return (
        <Container className={`d-flex flex-column justify-content-center text-center ${styles.form}`}>
            <Image src={img} alt="focal-logo" className="mx-auto" />
            <h1 className="fw-semibold">{title}</h1>
            <p>{description}</p>
            <Container className="text-start">
                {children}
            </Container>
        </Container>

    )
}

export default AuthCard

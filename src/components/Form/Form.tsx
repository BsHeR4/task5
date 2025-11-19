import { Form as BootstrapForm, Button, Container, Image } from "react-bootstrap"
import styles from './Form.module.css'
import type { FormPropsInterface } from "../../interfaces"

const Form = ({ img, title, description, submitText, children, inputs }: FormPropsInterface) => {
    return (
        <BootstrapForm className={styles.form}>
            <Container className="d-flex flex-column justify-content-center text-center">
                <Image src={img} alt="focal-logo" className="mx-auto" />
                <h1 className="fw-semibold">{title}</h1>
                <p>{description}</p>
            </Container>

            {
                inputs.map((input, index) => {
                    return <>
                        <BootstrapForm.Group key={index} className={styles.inputGroup} controlId={`formBasic${input.name}`}>    
                            <BootstrapForm.Label>{input.label}</BootstrapForm.Label>
                            <BootstrapForm.Control name={input.name} type={input.type} placeholder={input.placeholder} />
                        </BootstrapForm.Group>
                    </>
                })
            }
            <Button className={`w-100 ${styles.button}`} variant="primary" type="submit">
                {submitText}
            </Button>
            {children}
        </BootstrapForm>
    )
}

export default Form

import { Form as BootstrapForm, Button, Col, Container, Image, Row } from "react-bootstrap"
import styles from './Form.module.css'
import type { FormPropsInterface, InputInterface } from "../../interfaces"
import UploadBox from "../UploadBox/UploadBox"
import type { ChangeEvent, FormEvent } from "react"

const Form = <T,>({ img, title, description, submitText, children, inputs, dataHandle }: FormPropsInterface<T>) => {
    let data: T

    const renderInput = (input: InputInterface, index: number) => {
        switch (input.type) {

            case 'file':
                return (
                    <UploadBox
                        key={index}
                        label={input.label}
                        name={input.name}
                        onFileSelect={(file) => { data = { ...data, [input.name]: file } }}
                    />
                )

            default:
                return (
                    <BootstrapForm.Group className={styles.inputGroup} controlId={`formBasic${input.name}`}>
                        <BootstrapForm.Label className={styles.label}>{input.label ?? ""}</BootstrapForm.Label>
                        <BootstrapForm.Control
                            key={index}
                            name={input.name}
                            type={input.type}
                            placeholder={input.placeholder}
                            onChange={(event: ChangeEvent<HTMLInputElement>) => { data = { ...data, [input.name]: event.target.value } }}
                        />
                    </BootstrapForm.Group>
                )
        }
    }

    const sendData = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        dataHandle(data)
    }

    return (
        <BootstrapForm className={`${styles.form}`} onSubmit={(event) => sendData(event)}>
            <Container className="d-flex flex-column justify-content-center text-center">
                <Image src={img} alt="focal-logo" className="mx-auto" />
                <h1 className="fw-semibold">{title}</h1>
                <p>{description}</p>
            </Container>

            {
                inputs.map((input, index) => (
                    (
                        <Row key={index}>
                            {
                                input.fields.map((field, index) => (
                                    <Col key={index} xs={12} md={field.width ?? 12}>
                                        {renderInput(field, index)}
                                    </Col>
                                ))
                            }

                        </Row>
                    )

                ))
            }

            <Button className={`w-100 ${styles.button}`} variant="primary" type="submit">
                {submitText}
            </Button>
            {children}
        </BootstrapForm>
    )
}

export default Form

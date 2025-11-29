import { Button, Col, Container, Form, Row } from "react-bootstrap"
import UploadBox from "../UploadBox/UploadBox"
import styles from './ItemForm.module.css'
import type { InputInterface, ItemFormInterface, ItemInterface } from "../../interfaces"
import type { ChangeEvent, FormEvent } from "react"

const ItemForm = <T,>({ leftInputs, RightInputs, submitTitle, dataHandle }: ItemFormInterface<T>) => {
    let data: T
    const renderInput = (input: InputInterface, index: number) => {
        switch (input.type) {

            case 'file':
                return (
                    <>
                        <Form.Label className={styles.label}>{input.label ?? ""}</Form.Label>
                        <UploadBox
                            key={index}
                            name={input.name}
                            onFileSelect={(file) => { data = { ...data, [input.name]: file } }}
                            className={`${styles.uploadFull}`}
                            value={input.value}
                        />
                    </>
                )

            default:
                return (
                    <Form.Group className={styles.inputGroup} controlId={`formBasic${input.name}`}>
                        <Form.Label className={styles.label}>{input.label ?? ""}</Form.Label>
                        <Form.Control
                            className="py-3"
                            key={index}
                            name={input.name}
                            type={input.type}
                            defaultValue={input.value}
                            placeholder={input.placeholder}
                            onChange={(event: ChangeEvent<HTMLInputElement>) => { data = { ...data, [input.name]: event.target.value } }}
                        />
                    </Form.Group>
                )
        }
    }

    const sendData = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        console.log(data)
        dataHandle(data)
    }
    return (
        <Form onSubmit={(event) => sendData(event)}>
            <Container fluid className="m-0 p-0">
                <Row className="m-0 align-items-stretch justify-content-between" >

                    <Col lg={5} md={6} className="m-0 p-0 gap-5 d-flex flex-column justify-content-between" style={{ gap: "20px" }}>

                        {
                            leftInputs.map((input, index) => {
                                return renderInput(input, index)
                            })
                        }
                    </Col>
                    <Col lg={6} md={5} className="m-0 p-0">
                        {
                            RightInputs.map((input, index) => {
                                return renderInput(input, index)
                            })
                        }
                    </Col>
                    <Col className="d-flex justify-content-center">
                        <Button className={`${styles.button}`} variant="primary" type="submit">
                            {submitTitle}
                        </Button>
                    </Col>
                </Row>
            </Container>
        </Form>
    )
}

export default ItemForm

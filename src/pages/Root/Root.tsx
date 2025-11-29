import { Outlet, useNavigate } from "react-router-dom"
import Sidebar from "../../components/Sidebar/Sidebar"
import { Col, Container, Row } from "react-bootstrap"
import styles from './Root.module.css'
import { useEffect } from "react"

const Root = () => {

  const navigator = useNavigate()

  useEffect(() => {
    if (!localStorage.getItem("token"))
      navigator("/")
  }, [])

  return (
    <Container fluid className={styles.container}>
      <Row>
        <Col sm={3} lg={4} xl={3} md={5}>
          <Sidebar defaultImage="/assets/imgs/defaultUserImage.png" />
        </Col>
        <Col>
          <Outlet />
        </Col>
      </Row>
    </Container>
  )
}

export default Root

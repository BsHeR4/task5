import { Button, Col, Container, Form, Row } from "react-bootstrap"
import styles from './ListProducts.module.css'
import ItemCard from "../../components/ItemCard/ItemCard"
import { Link, useLoaderData } from "react-router-dom"
import type { ItemCardInterface } from "../../interfaces"

const ListProducts = () => {
  const items: Array<ItemCardInterface> = useLoaderData()
  return (
    <div className={styles.listProducts}>
      <Form>
        <Form.Group className="mb-3 w-75" controlId="exampleForm.ControlInput1">
          <Form.Control type="text" placeholder="Search product by name" />
        </Form.Group>
      </Form>
      <Container className={"d-flex justify-content-end p-0"}>
        <Link to={'/dashboard/add-item'}><Button className={styles.button}>ADD NEW PRODUCT</Button></Link>
      </Container>
      <Container className="p-0 pt-4">
        <Row>
          {
            items.map((item) => {
              return <Col key={item.id} lg={3} >
                <ItemCard
                  id={item.id}
                  image_url={item.image_url}
                  name={item.name}
                  defaultImage="/assets/imgs/deafultImageItem.png"
                />
              </Col>
            })
          }

        </Row>
      </Container>
    </div>
  )
}

export default ListProducts

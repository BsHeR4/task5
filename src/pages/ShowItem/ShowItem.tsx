import { Link, useParams } from "react-router-dom"
import IconButton from "../../components/IconButton/IconButton"
import { useEffect, useState } from "react"
import axios from "axios"
import type { ItemInterface } from "../../interfaces"
import { Col, Container, Image, Row } from "react-bootstrap"
import styles from './ShowItem.module.css'

const ShowItem = ({ defaultImage }: { defaultImage: string }) => {

  const params = useParams()

  const [data, setData] = useState<ItemInterface>({
    id: "string",
    name: "string",
    price: "string",
    image_url: "string",
    created_at: "string",
    updated_at: "string"
  })

  const [imageSrc, setImageSrc] = useState(data.image_url);

  const handleError = () => {
    setImageSrc(defaultImage);
  };

  useEffect(() => {
    axios.get(`https://dashboard-i552.onrender.com/api/items/${params.id}`,
      {
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
      }
    )
      .then((re) => {
        const createdAt = new Date(re.data.created_at)
        const updatedAt = new Date(re.data.updated_at)
        setData(re.data = {
          ...re.data,
          created_at: createdAt.toLocaleDateString("en-AU"),
          updated_at: updatedAt.toLocaleDateString("en-AU"),
        })
        setImageSrc(re.data.image_url)
      })
      .catch((re) => { console.log(re) })

  }, [])

  return (
    <div className="pt-4">
      <Link to={"/dashboard/products"}>
        <IconButton img_url="/assets/imgs/LeftArrow.svg">
        </IconButton>
      </Link>

      <Container className={`pt-5 ${styles.item}`}>
        <Row>
          <Col className="p-0">
            <h2>
              {data.name}
            </h2>
          </Col>
        </Row>
        <Row className="justify-content-center">
          <Col className="d-flex justify-content-center p-0 pt-5">
            <Image className={styles.img} src={imageSrc} onError={handleError} />
          </Col>
        </Row>
        <Row className="pt-5">
          <Col>
            <h3>Price: <span>{data.price}$</span></h3>
          </Col>
          <Col>
            <h3>Added At: <span>{data.created_at}</span></h3>
          </Col>
        </Row>
        <Row className="pt-5  text-center">
          <Col>
            <h3>Updated At: <span>{data.updated_at}</span></h3>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default ShowItem

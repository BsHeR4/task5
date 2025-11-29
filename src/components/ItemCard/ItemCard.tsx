import { Button, Container } from "react-bootstrap"
import styles from './ItemCard.module.css'
import type { ItemCardInterface } from "../../interfaces"
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Modal from "../Modal/Modal";

const ItemCard = ({ id, name, image_url, defaultImage }: ItemCardInterface) => {

    const navigator = useNavigate()

    const [imageSrc, setImageSrc] = useState(image_url)
    
    const [showModal, setShowModal] = useState(false)

    const handleError = () => {
        setImageSrc(defaultImage);
    };

    const editItem = (id: string) => {
        navigator(`/dashboard/edit-item/${id}`)
    }

    const deleteItem = (id: string) => {
        axios.delete(`https://dashboard-i552.onrender.com/api/items/${id}`,
            {
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            }
        ).then((re) => {
            navigator('/dashboard/products')
        })
            .catch((re) => { console.log(re) })
    }

    return (
        <>
            <Container className={`d-flex justify-content-center align-items-center text-center m-0 ${styles.itemCard}`}>
                <Link to={`/dashboard/show-item/${id}`}>
                    <img
                        src={imageSrc}
                        onError={handleError}
                        alt={`${name}Image`} />
                    <div className={`flex-column justify-content-center align-items-center gap-4 p-4 ${styles.info}`}>
                        <p>{name}</p>
                        <Container className={`d-flex justify-content-between gap-2 p-0`}>
                            <Button className={`w-50 ${styles.editButton}`} onClick={(e) => {
                                e.preventDefault()
                                editItem(id)
                            }}>Edit</Button>
                            <Button className={`w-50 ${styles.deleteButton}`} onClick={(e) => {
                                e.preventDefault()
                                setShowModal(true)
                            }}>delete</Button>
                        </Container>
                    </div>
                </Link >
            </Container >
            <Modal
                show={showModal}
                onHide={() => { setShowModal(false) }}
                action={() => { deleteItem(id) }}
                title="Are you sure you want to delete the product?"
            >
            </Modal>
        </>


    )
}

export default ItemCard

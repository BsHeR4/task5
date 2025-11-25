import { Link, useParams } from "react-router-dom"
import IconButton from "../../components/IconButton/IconButton"
import { useEffect, useState } from "react"
import ItemForm from "../../components/ItemForm/ItemForm"
import axios from "axios"
import { type AddItemInterface, type InputInterface, type ItemInterface } from "../../interfaces"

const EditItem = () => {

    const params = useParams()

    const [data, setData] = useState<ItemInterface>()

    const [newdata, setNewData] = useState({
        name: "",
        price: "",
    })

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
                setData(re.data)
            })
            .catch((re) => { console.log(re) })

    }, [])

    useEffect(() => {
        if (newdata.name != "")
            axios.post(`https://dashboard-i552.onrender.com/api/items/${params.id}`,
                { ...newdata, _method: "PUT" }, {
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "multipart/form-data",
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            }
            )
                .then((re) => {
                    console.log(re)
                })
                .catch((re) => { console.log(re) })

    }, [newdata])

    const leftInputs: Array<InputInterface> = [

        {
            type: "text",
            placeholder: "Enter the product name",
            name: "name",
            label: "Name",
            value: data?.name
        },
        {
            type: "number",
            placeholder: "Enter the product price",
            name: "price",
            label: "Price",
            value: data?.price
        },
    ]


    const RightInputs: Array<InputInterface> = [
        {
            type: "file",
            name: "image",
            label: "Image",
            value: data?.image_url
        },
    ]

    const dataHandle = (data: AddItemInterface) => {
        if (data.name) {
            setNewData(data)
        }
        else {
            setNewData({
                name: data.name,
                price: data.price,
            })
        }
    }

    return (
        <div className="pt-4">

            <Link to={"/dashboard/products"}>
                <IconButton img_url="/assets/imgs/LeftArrow.svg">
                </IconButton>
            </Link>
            <h2 className="py-5 m-0">Edit ITEM</h2>
            <ItemForm<AddItemInterface>
                RightInputs={RightInputs}
                leftInputs={leftInputs}
                submitTitle="Save"
                dataHandle={dataHandle}
            />
        </div >
    )
}

export default EditItem





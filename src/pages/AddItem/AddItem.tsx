import { Link, useNavigate } from "react-router-dom"
import IconButton from "../../components/IconButton/IconButton"
import type { AddItemInterface, InputInterface } from "../../interfaces"
import { useEffect, useState } from "react"
import ItemForm from "../../components/ItemForm/ItemForm"
import axios from "axios"

const AddItem = () => {

  const navigator = useNavigate()


  const [data, setData] = useState({
    name: "",
    price: "",
    image: {}
  })

  useEffect(() => {
    if (data.name != "")
      axios.post('https://dashboard-i552.onrender.com/api/items',
        data, {
        headers: {
          "Accept": "application/json",
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
      }
      )
        .then((re) => {
          console.log(re)
          navigator('/dashboard/products')
        })
        .catch((re) => { console.log(re) })
  }, [data])

  const leftInputs: Array<InputInterface> = [

    {
      type: "text",
      placeholder: "Enter the product name",
      name: "name",
      label: "Name",
    },
    {
      type: "number",
      placeholder: "Enter the product price",
      name: "price",
      label: "Price",
    },
  ]


  const RightInputs: Array<InputInterface> = [
    {
      type: "file",
      name: "image",
      label: "Image",

    },
  ]

  return (
    <div className="pt-4">

      <Link to={"/dashboard/products"}>
        <IconButton img_url="/assets/imgs/LeftArrow.svg">
        </IconButton>
      </Link>
      <h2 className="py-5 m-0">ADD NEW ITEM</h2>
      <ItemForm<AddItemInterface>
        RightInputs={RightInputs}
        leftInputs={leftInputs}
        submitTitle="Save"
        dataHandle={setData}
      />
    </div >
  )
}

export default AddItem





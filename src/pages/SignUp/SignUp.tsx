import { data, NavLink, useNavigate } from "react-router-dom"
import Form from "../../components/Form/Form"
import type { InputInterface, InputRow, SignUpInterface } from "../../interfaces"
import styles from './SignUp.module.css'
import { useEffect, useState } from "react"
import axios from "axios"
import AuthCard from "../../components/AuthCard/AuthCard"
import { Spinner } from "react-bootstrap"

const SignUp = () => {

  const navigate = useNavigate();

  const [loader, setLoader] = useState(false)

  const [data, setData] = useState({
    first_name: "",
    last_name: "",
    user_name: "",
    email: "",
    password: "",
    password_confirmation: "",
    file: {}
  })

  useEffect(() => {
    if (data.email != "") {
      setLoader(true)
      axios.post('https://dashboard-i552.onrender.com/api/register',
        { ...data, user_name: data.first_name + "_" + data.last_name }, {
        headers: { "Content-Type": "multipart/form-data" }
      }
      )
        .then((re) => {
          localStorage.setItem("token", re.data.data.token)
          localStorage.setItem("focal-x-user", JSON.stringify({
            name: `${re.data.data.user.first_name} ${re.data.data.user.last_name}`,
            avatar: re.data.data.user.profile_image_url
          }));
          navigate("/dashboard/products")
        })
        .catch((re) => { console.log(re) })
        .finally(() => { setLoader(false) })
    }
  }, [data])


  const inputs: Array<InputRow> = [
    {
      fields: [
        {
          type: "text",
          placeholder: "First Name",
          name: "first_name",
          label: "Name",
          width: 6
        },
        {
          type: "text",
          placeholder: "Last Name",
          name: "last_name",
          width: 6
        },
      ],
    },
    {
      fields: [
        {
          type: "email",
          placeholder: "Enter your email",
          name: "email",
          label: "Email"
        },
      ]
    },
    {
      fields: [
        {
          type: "password",
          placeholder: "Enter password",
          name: "password",
          label: "Password",
          width: 6
        },
        {
          type: "password",
          placeholder: "Re-enter your password",
          name: "password_confirmation",
          width: 6
        }
      ]

    },
    {
      fields: [
        {
          type: "file",
          name: "profile_image",
          label: "Profile Image"
        }
      ]
    },
  ]


  if (loader)
    return (
      <div className="d-flex justify-content-center align-items-center py-5">
        <Spinner animation="border" variant="light" />
      </div>
    )

  return (
    <div>
      <AuthCard
        img="assets/imgs/Logo.png"
        title="Sign up"
        description="Fill in the following fields to create an account."
      >
        <Form<SignUpInterface>
          inputs={inputs}
          submitText="SIGN UP"
          dataHandle={setData}
        >
          <p className={`text-center ${styles.paragraph}`}>Do you have an account? <NavLink to={'/'}>Sign in</NavLink></p>
        </Form>
      </AuthCard>

    </div>
  )
}

export default SignUp

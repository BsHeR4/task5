import { NavLink, useNavigate } from "react-router-dom"
import styles from './SignIn.module.css'
import type { InputInterface, InputRow, SignInInterface } from "../../interfaces"
import { useEffect, useState } from "react"
import axios from "axios"
import AuthCard from "../../components/AuthCard/AuthCard"
import Form from "../../components/Form/Form"

const SignIn = () => {

  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: ""
  })

  useEffect(() => {
    if (data.email != "") {
      axios.post('https://dashboard-i552.onrender.com/api/login', data
      )
        .then((re) => {
          console.log(re.data)
          localStorage.setItem("token", re.data.token)
          localStorage.setItem("focal-x-user", JSON.stringify({
            name: `${re.data.user.first_name} ${re.data.user.last_name}`,
            avatar: re.data.user.profile_image_url
          }));
          navigate("/dashboard/products")
        })
        .catch((re) => { console.log(re) })
    }
  }, [data])

  const inputs: Array<InputRow> = [
    {
      fields: [
        {
          type: "email",
          placeholder: "Enter your email",
          name: "email",
          label: "Email"
        }
      ]
    },
    {
      fields: [
        {
          type: "password",
          placeholder: "Enter your password",
          name: "password",
          label: "Password"
        }
      ]
    },
  ]

  return (
    <div>
      <AuthCard
        img="assets/imgs/Logo.png"
        title="SIGN IN"
        description="Enter your credentials to access your account"
      >
        <Form<SignInInterface>
          inputs={inputs}
          submitText="SIGN IN"
          dataHandle={setData}
        >
          <p className={`text-center ${styles.paragraph}`}>Don't have an account? <NavLink to={'signup'}>Create one</NavLink></p>

        </Form>
      </AuthCard>
    </div>
  )
}

export default SignIn

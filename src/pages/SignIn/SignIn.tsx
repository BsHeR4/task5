import { NavLink } from "react-router-dom"
import Form from "./../../components/Form/Form"
import styles from './SignIn.module.css'
import type { InputInterface } from "../../interfaces"

const SignIn = () => {
  const inputs: Array<InputInterface> = [
    {
      type: "email",
      placeholder: "Enter your email",
      name: "email",
      label: "Email"
    },
    {
      type: "password",
      placeholder: "Enter your password",
      name: "password",
      label: "Password"
    },
  ]

  return (
    <div>
      <Form
        img="assets/imgs/Logo.png"
        title="SIGN IN"
        description="Enter your credentials to access your account"
        inputs={inputs}
        submitText="SIGN IN"
      >
        <p className={`text-center ${styles.paragraph}`}>Don't have an account? <NavLink to={'signup'}>Create one</NavLink></p>

      </Form>
    </div>
  )
}

export default SignIn

export interface InputInterface {
    type: string
    placeholder?: string
    name: string
    label?: string
    width?: 6 | 12
}


export interface FormPropsInterface<T> {
    img: string
    title: string
    description: string
    submitText: string
    children?: React.ReactNode
    inputs: Array<InputRow>
    dataHandle: (data: T) => void
}

export interface SignInInterface {
    email: string
    password: string
}

export interface SignUpInterface {
    first_name: string
    last_name: string
    user_name: string
    email: string
    password: string
    password_confirmation: string
    file: File
}

export interface InputRow {
    fields: InputInterface[]
}

export interface UploadBoxProps {
    label?: string
    name: string
    onFileSelect: (file: File | null) => void
}

export interface IconButtonInterface {
    link: string
    img: string
    title: string
    reversed?: boolean
    onClick?: () => void
}

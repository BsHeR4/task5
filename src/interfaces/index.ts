export interface InputInterface {
    type: string
    placeholder?: string
    name: string
    label?: string
    value?: string
    width?: number
    group?: "left" | "right" | "full";
    tall?: boolean;
}


export interface FormPropsInterface<T> {
    submitText: string
    children?: React.ReactNode
    inputs: Array<InputRow>
    dataHandle: (data: T) => void
    className?: string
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
    name: string
    onFileSelect: (file: File | null) => void
    className?: string
    value?: string
}

export interface IconButtonInterface {
    link: string
    img: string
    title: string
    reversed?: boolean
    onClick?: () => void
}

export interface ItemCardInterface extends ItemInterface {

    defaultImage: string
}

export interface ItemInterface {
    id: string
    name: string
    price?: string
    image_url: string
    created_at?: string
    updated_at?: string
}

export interface AddItemInterface {
    name: string
    price: string
    image: File
}

export interface ItemFormInterface<T> {
    leftInputs: Array<InputInterface>
    RightInputs: Array<InputInterface>
    submitTitle: string
    dataHandle: (data: T) => void
}
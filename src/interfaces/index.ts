export interface InputInterface {
    type: string
    placeholder: string
    name: string
    label: string
    width?: 'full' | 'half'
}


export interface FormPropsInterface {
    img: string
    title: string
    description: string
    submitText: string
    children?: React.ReactNode
    inputs: Array<InputInterface>
}
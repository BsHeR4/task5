import styles from './IconButton.module.css'

const IconButton = ({ img_url }: { img_url: string }) => {
    return (
        <div className={`border border-1 rounded-circle d-flex justify-content-center align-items-center ${styles.iconButton}`}>
            <img src={img_url} alt="IconButtonImage" />
        </div>
    )
}

export default IconButton

import { Modal as BootstrapModal, Button } from 'react-bootstrap';
import styles from './Modal.module.css'

const Modal = ({ title, show, onHide, action }: { title: string, show: boolean, onHide: () => void, action: () => void }) => {
    return (
        <BootstrapModal
            show={show}
            onHide={onHide}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            backdropClassName={styles.backdrop}
            contentClassName={styles.content}
            centered
        >
            <BootstrapModal.Body className='text-center px-5 pb-3 pt-0'>
                <h4>{title}</h4>
            </BootstrapModal.Body>
            <BootstrapModal.Footer className='justify-content-between px-5 pb-0 border border-0'>
                <Button className={styles.button} onClick={() => {
                    onHide()
                    action()
                }}>Yes</Button>
                <Button className={styles.button} onClick={onHide}>No</Button>
            </BootstrapModal.Footer>
        </BootstrapModal>
    )
}

export default Modal

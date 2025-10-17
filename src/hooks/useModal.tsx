import { useCallback, useState, type FC, type ReactNode } from "react";
import { Modal } from "../components/ui/Modal";

export const useModal = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [modalContent, setModalContent] = useState<ReactNode>(null);

    const openModal = useCallback((content: ReactNode) => {
        setModalContent(content);
        setIsOpen(true);
    }, []);

    const closeModal = useCallback(() => {
        setIsOpen(false);
        setModalContent(null);
    }, []);

    const ModalComponent: FC = useCallback(() => {
        if (!isOpen || !modalContent) return null;

        return (
            <Modal isOpen={isOpen} closeModal={closeModal}>
                {modalContent}
            </Modal>
        );
    }, [isOpen, modalContent, closeModal]);

    return { openModal, closeModal, Modal: ModalComponent };
};
